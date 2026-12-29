/* ============================================================
   Chinese with Dora — booking backend (zero dependencies)
   ------------------------------------------------------------
   Serves ./site statically AND exposes the booking API.

   Modes:
     - Email: BREVO_API_KEY set      -> real mail via Brevo HTTPS API (works on Railway free tier,
                                        no custom domain needed, verify one Gmail sender)
              GMAIL_APP_PASSWORD set -> real mail via Gmail SMTP (needs SMTP egress / Pro plan)
              RESEND_API_KEY set     -> real mail via Resend API
              otherwise              -> dev outbox (data/outbox/*.json + console)
     - Payment: MANUAL VERIFICATION. Students pay via PayPal / Alipay+
                (Antom) / Wise tag following on-page instructions, then
                click "I've paid". Dora verifies the payment notification
                in her inbox and makes the FINAL confirm / reschedule
                decision in her private workbench (teaching-assistant)
                via the teacher API below. No payment gateway webhook.

   Google Calendar (read-only busy sync): set GOOGLE_CALENDAR_ICS_URL
   to Dora's private iCal address from Google Calendar settings, or
   save it via the Chinese teacher page calendar.html (admin token).
   server.js fetches + caches the feed and exposes busy intervals at
   GET /api/availability so the student calendar hides real busy slots.
   Students can still add confirmed lessons to THEIR calendar via
   .ics / Google Calendar link (generated client-side).
   ============================================================ */
const http = require('http');
const https = require('https');
const net = require('net');
const tls = require('tls');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { URL } = require('url');
const { busyIntervals } = require('./lib/ical');

/* ---------- config ---------- */
function loadEnv() {
  const p = path.join(__dirname, '.env');
  if (fs.existsSync(p)) {
    for (const line of fs.readFileSync(p, 'utf8').split('\n')) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
}
loadEnv();

const PORT = process.env.PORT || 3000;
// 兼容两种布局：booking-site 用 ./site 子目录；chinese-game-studio 静态文件直接在根目录
const SITE_DIR = fs.existsSync(path.join(__dirname, 'site')) ? path.join(__dirname, 'site') : __dirname;
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const OUTBOX_DIR = path.join(DATA_DIR, 'outbox');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const SECRET = process.env.SESSION_SECRET || 'dora-booking-dev-secret-change-me';
// 云平台自动注入的公开域名（Railway / Render），未显式设 BASE_URL 时自动拼出 https 地址
const PUBLIC_HOST = process.env.RAILWAY_PUBLIC_DOMAIN || process.env.RENDER_EXTERNAL_HOSTNAME || '';
const BASE_URL = (process.env.BASE_URL || (PUBLIC_HOST ? `https://${PUBLIC_HOST}` : `http://localhost:${PORT}`)).replace(/\/$/, '');
const FROM_EMAIL = process.env.FROM_EMAIL || 'Chinese with Dora <doreme8812@gmail.com>';
// Brevo HTTPS API（走 443，不受 Railway 免费套餐 SMTP 端口封锁；免费 300 封/天，验证单个发件邮箱即可）
const BREVO_KEY = process.env.BREVO_API_KEY || '';
// 通用 SMTP（默认 Gmail；换 QQ/163 等只需改 SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS/FROM_EMAIL）
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.gmail.com';
const SMTP_PORT = Number(process.env.SMTP_PORT || 465);
const GMAIL_USER = process.env.SMTP_USER || process.env.GMAIL_USER || 'doreme8812@gmail.com';
const GMAIL_APP_PASSWORD = (process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
const RESEND_KEY = process.env.RESEND_API_KEY || '';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'dora-admin-dev-token-change-me';
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const GOOGLE_CALENDAR_ICS_URL = process.env.GOOGLE_CALENDAR_ICS_URL || '';
const PAY = {
  currency: process.env.PAY_CURRENCY || 'USD',
  trialPrice: process.env.PAY_TRIAL_PRICE || '20',
  regularPrice: process.env.PAY_REGULAR_PRICE || '38',
  paypal: process.env.PAY_PAYPAL || 'doreme8812@gmail.com',
  alipayLink: process.env.PAY_ALIPAY_LINK || '',
  alipayRemitUrl: process.env.PAY_ALIPAY_REMIT_URL || 'https://remit.alipay.com',
  alipayId: process.env.PAY_ALIPAY_ID || 'doreme8812@gmail.com',
  alipayLastName: process.env.PAY_ALIPAY_LAST_NAME || 'LI',
  alipayFirstName: process.env.PAY_ALIPAY_FIRST_NAME || 'WEN SHUN',
  wiseTag: process.env.PAY_WISE_TAG || '@liw89',
  note: process.env.PAY_NOTE || 'Include your booking ID and name in the payment note.'
};
const LOCK_HOURS = 12;
const VERIFY_TTL_MS = 24 * 3600 * 1000;      // verification link valid 24h
const SESSION_TTL_MS = 30 * 24 * 3600 * 1000; // login session 30 days
const HOLD_MINUTES = 30;                      // unpaid hold
const REMINDER_INTERVAL_MS = 60 * 1000;       // scan every minute

for (const d of [DATA_DIR, OUTBOX_DIR]) if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });

/* ---------- persistence ---------- */
function readDB() {
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
  catch (e) { return { users: {}, sessions: {}, bookings: {} }; }
}
function writeDB(db) { fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2)); }
const db = readDB();
db.users = db.users || {};
db.sessions = db.sessions || {};
db.bookings = db.bookings || {};
db.learningNeeds = db.learningNeeds || {};
db.settings = db.settings || {};

/* ---------- helpers ---------- */
function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization',
    'Access-Control-Max-Age': '86400'
  };
}
function json(res, code, obj) {
  res.writeHead(code, Object.assign({ 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, corsHeaders()));
  res.end(JSON.stringify(obj));
}
function isAdmin(req) {
  const auth = req.headers.authorization || '';
  return auth === 'Bearer ' + ADMIN_TOKEN || auth === 'Admin ' + ADMIN_TOKEN;
}
function readBody(req) {
  return new Promise(resolve => {
    let d = '';
    req.on('data', c => { d += c; if (d.length > 1e6) req.destroy(); });
    req.on('end', () => { try { resolve(d ? JSON.parse(d) : {}); } catch (e) { resolve({}); } });
  });
}
function uid(prefix) { return prefix + '_' + crypto.randomBytes(8).toString('hex'); }

/* ---------- Google Calendar busy sync (private iCal URL, zero OAuth) ----------
   Supports multiple feeds (one per calendar / platform) separated by newline or comma:
   Google main calendar, extra Google calendars, Outlook / Apple / other iCal URLs.
   All busy intervals are merged so students never see phantom-free slots.        */
const CAL_CACHE_MS = 5 * 60 * 1000; // refresh feed every 5 minutes
const calCache = { key: '', text: '', fetchedAt: 0, busy: [], error: '' };
function parseIcsUrls(raw) {
  return String(raw || '')
    .split(/[\n,;]+/)
    .map(s => s.trim())
    .filter(s => /^https?:\/\//i.test(s));
}
function calendarIcsUrls() {
  return parseIcsUrls(db.settings.googleIcsUrl || GOOGLE_CALENDAR_ICS_URL);
}
function calendarIcsUrl() {
  return calendarIcsUrls().join('\n');
}
function mergeBusy(lists) {
  const all = [].concat(...lists).sort((a, b) => a.start - b.start);
  const merged = [];
  for (const iv of all) {
    const last = merged[merged.length - 1];
    if (last && iv.start <= last.end) last.end = Math.max(last.end, iv.end);
    else merged.push({ ...iv });
  }
  return merged;
}
async function fetchIcs(url) {
  const u = new URL(url);
  if (!/^https?:$/.test(u.protocol)) throw new Error('Only http(s) URLs allowed');
  const r = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(12000), headers: { 'User-Agent': 'ChineseWithDora/1.0' } });
  if (!r.ok) throw new Error('Calendar returned HTTP ' + r.status);
  const text = await r.text();
  if (!/BEGIN:VCALENDAR/i.test(text)) throw new Error('Not a valid iCalendar feed');
  return text;
}
async function getCalendarBusy(force = false) {
  const urls = calendarIcsUrls();
  if (!urls.length) return { connected: false, busy: [], source: 'none', error: '' };
  const key = urls.join('\n');
  const now = Date.now();
  if (!force && calCache.key === key && calCache.text && now - calCache.fetchedAt < CAL_CACHE_MS) {
    return { connected: true, busy: calCache.busy, source: 'google', fetchedAt: calCache.fetchedAt, error: calCache.error };
  }
  const from = now - 24 * 3600 * 1000;
  const to = now + 30 * 24 * 3600 * 1000;
  const lists = [], errors = [];
  for (const url of urls) {
    try {
      const text = await fetchIcs(url);
      lists.push(busyIntervals(text, from, to));
    } catch (e) {
      errors.push(url + ': ' + e.message);
    }
  }
  if (errors.length) {
    // keep last good busy list as fallback so students never see phantom-free slots
    calCache.key = key; calCache.error = errors.join(' | ');
    return { connected: true, busy: calCache.busy || [], source: 'google', stale: true, fetchedAt: calCache.fetchedAt, error: calCache.error };
  }
  const busy = mergeBusy(lists);
  calCache.key = key; calCache.text = 'ok'; calCache.fetchedAt = now; calCache.busy = busy; calCache.error = '';
  return { connected: true, busy, source: 'google', fetchedAt: now, error: '' };
}
function hashPassword(pw, salt) {
  const s = salt || crypto.randomBytes(16).toString('hex');
  return { salt: s, hash: crypto.scryptSync(pw, s, 64).toString('hex') };
}
function checkPassword(pw, user) {
  const h = hashPassword(pw, user.salt).hash;
  return crypto.timingSafeEqual(Buffer.from(h, 'hex'), Buffer.from(user.hash, 'hex'));
}
function normEmail(e) { return String(e || '').trim().toLowerCase(); }
function validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
function signToken(payload) {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  return data + '.' + sig;
}
function verifyToken(token) {
  const [data, sig] = String(token || '').split('.');
  if (!data || !sig) return null;
  const expected = crypto.createHmac('sha256', SECRET).update(data).digest('base64url');
  if (sig !== expected) return null;
  try { return JSON.parse(Buffer.from(data, 'base64url').toString('utf8')); }
  catch (e) { return null; }
}
function getSession(req) {
  const auth = req.headers.authorization || '';
  const t = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  const s = db.sessions[t];
  if (!s || s.expires < Date.now()) return null;
  return db.users[s.email] || null;
}
function newSession(email) {
  const t = signToken({ email, iat: Date.now(), r: crypto.randomBytes(6).toString('hex') });
  db.sessions[t] = { email, expires: Date.now() + SESSION_TTL_MS };
  return t;
}

/* ---------- Gmail SMTP (zero dependencies, no custom domain needed) ---------- */
function smtpHeaderSafe(s) { return String(s || '').replace(/[\r\n]/g, ' '); }
function smtpExtractAddr(s) {
  const m = String(s || '').match(/<([^>]+)>/);
  return (m ? m[1] : String(s || '')).trim();
}
function smtpB64Lines(s) {
  return Buffer.from(String(s), 'utf8').toString('base64').replace(/.{1,76}/g, '$&\r\n');
}
function buildMimeMail(mail) {
  const mixed = 'bnd_' + crypto.randomBytes(10).toString('hex');
  const alt = 'alt_' + crypto.randomBytes(10).toString('hex');
  const fromAddr = smtpExtractAddr(FROM_EMAIL);
  const domain = fromAddr.split('@')[1] || 'gmail.com';
  const lines = [
    `From: ${smtpHeaderSafe(FROM_EMAIL)}`,
    `To: ${smtpHeaderSafe(mail.to)}`,
    `Subject: =?UTF-8?B?${Buffer.from(String(mail.subject), 'utf8').toString('base64')}?=`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${mail.id}@${domain}>`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/mixed; boundary="${mixed}"`,
    '',
    `This is a multi-part message in MIME format.`,
    '',
    `--${mixed}`,
    `Content-Type: multipart/alternative; boundary="${alt}"`,
    '',
    `--${alt}`,
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    smtpB64Lines(mail.text).trimEnd(),
    `--${alt}`,
    'Content-Type: text/html; charset="UTF-8"',
    'Content-Transfer-Encoding: base64',
    '',
    smtpB64Lines(mail.html).trimEnd(),
    `--${alt}--`
  ];
  for (const att of (mail.attachments || [])) {
    lines.push(
      `--${mixed}`,
      `Content-Type: ${att.type || 'application/octet-stream'}; name="${String(att.filename || 'attachment').replace(/["\r\n]/g, '')}"`,
      'Content-Transfer-Encoding: base64',
      `Content-Disposition: attachment; filename="${String(att.filename || 'attachment').replace(/["\r\n]/g, '')}"`,
      '',
      String(att.content || '').replace(/.{1,76}/g, '$&\r\n').trimEnd()
    );
  }
  lines.push(`--${mixed}--`, '');
  return lines.join('\r\n');
}
function smtpCompleteResponse(buf) {
  const lines = buf.split('\r\n');
  if (lines.length >= 2 && /^\d{3} /.test(lines[lines.length - 2])) return buf;
  return null;
}
function smtpCommand(sock, state, line) {
  return new Promise((resolve, reject) => {
    if (line !== null) {
      sock.write(line + '\r\n', err => { if (err) reject(err); });
    }
    const ready = smtpCompleteResponse(state.buf);
    if (ready) { state.buf = ''; return resolve(ready); }
    state.waiter = resolve;
  });
}
async function sendViaGmailSmtp(mail) {
  const sock = tls.connect({ host: SMTP_HOST, port: SMTP_PORT, servername: SMTP_HOST });
  const state = { buf: '', waiter: null };
  sock.setEncoding('utf8');
  sock.on('data', chunk => {
    state.buf += chunk;
    const w = state.waiter;
    if (w) {
      const ready = smtpCompleteResponse(state.buf);
      if (ready) { state.buf = ''; state.waiter = null; w(ready); }
    }
  });
  const timeout = setTimeout(() => { sock.destroy(new Error('Gmail SMTP timeout')); }, 30000);
  try {
    await new Promise((resolve, reject) => {
      sock.once('secureConnect', resolve);
      sock.once('error', reject);
    });
    let r = await smtpCommand(sock, state, null); // 220 greeting
    if (!r.startsWith('220')) throw new Error('SMTP greeting failed: ' + r);
    r = await smtpCommand(sock, state, 'EHLO localhost');
    if (!r.startsWith('250')) throw new Error('SMTP EHLO failed: ' + r);
    r = await smtpCommand(sock, state, 'AUTH LOGIN');
    if (!r.startsWith('334')) throw new Error('SMTP AUTH LOGIN failed: ' + r);
    r = await smtpCommand(sock, state, Buffer.from(GMAIL_USER).toString('base64'));
    if (!r.startsWith('334')) throw new Error('SMTP AUTH user failed: ' + r);
    r = await smtpCommand(sock, state, Buffer.from(GMAIL_APP_PASSWORD).toString('base64'));
    if (!r.startsWith('235')) throw new Error('SMTP AUTH password failed (check App Password): ' + r);
    r = await smtpCommand(sock, state, `MAIL FROM:<${smtpExtractAddr(FROM_EMAIL)}>`);
    if (!r.startsWith('250')) throw new Error('SMTP MAIL FROM failed: ' + r);
    r = await smtpCommand(sock, state, `RCPT TO:<${smtpExtractAddr(mail.to)}>`);
    if (!r.startsWith('250')) throw new Error('SMTP RCPT TO failed: ' + r);
    r = await smtpCommand(sock, state, 'DATA');
    if (!r.startsWith('354')) throw new Error('SMTP DATA failed: ' + r);
    const raw = buildMimeMail(mail).replace(/\r?\n/g, '\r\n').replace(/^\./gm, '..');
    r = await smtpCommand(sock, state, raw + '\r\n.');
    if (!r.startsWith('250')) throw new Error('SMTP message rejected: ' + r);
    try { await smtpCommand(sock, state, 'QUIT'); } catch (e) {}
    return { ok: true };
  } catch (err) {
    return { ok: false, error: String(err && err.message || err) };
  } finally {
    clearTimeout(timeout);
    sock.destroy();
  }
}

/* ---------- email module (Brevo HTTPS API / Gmail SMTP / Resend API / dev outbox) ---------- */
function parseFromHeader(s) {
  const m = String(s || '').match(/^\s*(.*?)\s*<([^>]+)>\s*$/);
  return m ? { name: m[1].replace(/^["']|["']$/g, '').trim() || 'Chinese with Dora', email: m[2].trim() }
           : { name: 'Chinese with Dora', email: String(s || '').trim() };
}
async function sendViaBrevo(mail) {
  const from = parseFromHeader(FROM_EMAIL);
  const payload = {
    sender: { name: from.name, email: from.email },
    to: [{ email: mail.to }],
    subject: mail.subject,
    htmlContent: mail.html,
    textContent: mail.text
  };
  if (mail.attachments && mail.attachments.length) {
    payload.attachment = mail.attachments.map(a => ({ content: a.content, name: a.filename }));
  }
  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': BREVO_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const body = await r.json().catch(() => ({}));
  if (!r.ok) return { ok: false, error: `Brevo ${r.status}: ${JSON.stringify(body)}` };
  return { ok: true, id: body.messageId || '' };
}
async function sendEmail({ to, subject, html, text, attachments, tag }) {
  const mail = {
    id: uid('mail'), to, subject, html, text: text || html.replace(/<[^>]+>/g, ' '),
    tag: tag || 'general', attachments: attachments || [], createdAt: Date.now()
  };
  if (BREVO_KEY) {
    const r = await sendViaBrevo(mail);
    if (r.ok) {
      mail.provider = 'brevo'; mail.providerId = r.id;
    } else {
      console.error('[mail] Brevo error', r.error);
      mail.provider = 'brevo:error'; mail.error = r.error;
    }
  } else if (GMAIL_APP_PASSWORD) {
    const r = await sendViaGmailSmtp(mail);
    if (r.ok) {
      mail.provider = 'gmail-smtp';
    } else {
      console.error('[mail] Gmail SMTP error', r.error);
      mail.provider = 'gmail-smtp:error'; mail.error = r.error;
    }
  } else if (RESEND_KEY) {
    const payload = { from: FROM_EMAIL, to: [to], subject, html, text: mail.text };
    if (mail.attachments.length) payload.attachments = mail.attachments;
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${RESEND_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error('[mail] Resend error', r.status, body);
      mail.provider = 'resend:error'; mail.error = body;
    } else {
      mail.provider = 'resend'; mail.providerId = body.id;
    }
  } else {
    mail.provider = 'dev-outbox';
    console.log(`\n[DEV OUTBOX ${mail.tag}] To: ${to}\nSubject: ${subject}\n${mail.text.replace(/\s+/g, ' ').trim()}\n`);
  }
  fs.writeFileSync(path.join(OUTBOX_DIR, `${mail.id}.json`), JSON.stringify(mail, null, 2));
  return mail;
}

function esc(s) { return String(s || '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }
function mailShell(title, inner) {
  return `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#1E293B">
    <div style="background:#1F7A6D;color:#fff;padding:22px 28px;border-radius:20px 20px 0 0;font-size:20px;font-weight:700">Chinese with Dora</div>
    <div style="background:#FAF9F6;padding:24px 28px;border-radius:0 0 20px 20px">
      <h2 style="margin:0 0 14px;color:#165B51;font-size:20px">${title}</h2>
      ${inner}
      <p style="margin-top:24px;font-size:13px;color:#64748B">Questions? Reply to this email or contact doreme8812@gmail.com.</p>
    </div></div>`;
}
function fmtUTC(ts) { return new Date(ts).toUTCString(); }
function fmtTZ(ts, tz) {
  try { return new Intl.DateTimeFormat('en-GB', { timeZone: tz || 'Asia/Shanghai', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(ts)) + (tz ? ` (${tz})` : ' (Beijing time, UTC+8)'); }
  catch (e) { return fmtUTC(ts); }
}
function whenLines(b) {
  const student = b.timezone ? fmtTZ(b.start, b.timezone) : '';
  const beijing = fmtTZ(b.start, 'Asia/Shanghai');
  return `<div style="background:#EAF4F2;border-radius:14px;padding:16px 18px;margin:14px 0">
    ${student ? `<div style="font-weight:700;font-size:15px;color:#165B51">${esc(student)}</div>` : ''}
    <div style="font-size:13px;color:#475569;margin-top:${student ? '6px' : '0'}">Beijing time: ${esc(beijing)}</div>
    ${student ? '' : `<div style="font-size:12px;color:#64748B;margin-top:4px">Shown in your local time on the booking page.</div>`}
  </div>`;
}
function paymentBlock(b) {
  const price = b.lessonType === 'trial' ? PAY.trialPrice : PAY.regularPrice;
  const rows = [
    `<div style="background:#FFF1E8;border-radius:14px;padding:16px 18px;margin:14px 0;border-left:4px solid #E87A48">`,
    `<div style="font-weight:700;color:#993C1D;font-size:15px">Payment · ${esc(PAY.currency)} ${esc(price)}</div>`,
    `<div style="font-size:13px;color:#475569;margin-top:8px">Choose <strong>one</strong> of these options and include your booking ID <strong>${esc(b.id)}</strong> in the payment note:</div>`,
    `<ul style="font-size:13px;color:#334155;line-height:1.9;margin:10px 0 0;padding-left:20px">`,
    `<li><strong>PayPal</strong> — send to <code>${esc(PAY.paypal)}</code> (Friends &amp; Family, or use the PayPal.me link on the booking page)</li>`
  ];
  if (PAY.alipayId) {
    rows.push(`<li><strong>Alipay (overseas remittance / Alipay+)</strong> — send through an Alipay partner remittance platform (<a href="${esc(PAY.alipayRemitUrl || 'https://remit.alipay.com')}">${esc(PAY.alipayRemitUrl || 'remit.alipay.com')}</a>) with: Alipay ID <code>${esc(PAY.alipayId)}</code>, Last Name <code>${esc(PAY.alipayLastName)}</code>, First Name <code>${esc(PAY.alipayFirstName)}</code></li>`);
  } else if (PAY.alipayLink) {
    rows.push(`<li><strong>Alipay (Alipay+ / overseas)</strong> — <a href="${esc(PAY.alipayLink)}">open payment link</a></li>`);
  }
  rows.push(`<li><strong>Wise</strong> — send to Wise tag <code>${esc(PAY.wiseTag)}</code></li>`);
  rows.push(`</ul><div style="font-size:12px;color:#64748B;margin-top:8px">${esc(PAY.note)}</div></div>`);
  return rows.join('');
}
async function sendPaymentInstructionsEmail(b) {
  await sendEmail({
    to: b.email, tag: 'payment_instructions',
    subject: 'Next step: pay for your lesson — Chinese with Dora',
    html: mailShell('Almost there — one step to go', `
      <p>Hi ${esc(b.name)},</p>
      <p>Your email is verified and your requested time is reserved:</p>
      ${whenLines(b)}
      <p><strong>${b.language === 'cantonese' ? 'Cantonese' : 'Mandarin'} · ${b.lessonType === 'trial' ? '30-min trial' : (b.duration || 60) + '-min lesson'}</strong></p>
      ${paymentBlock(b)}
      <p style="font-size:13px;color:#475569">After you pay, click <strong>"I've paid"</strong> on the booking page. Dora will check the payment notification in her inbox and confirm your final time. You'll get a confirmation email once she approves it (or suggests another time if there's a clash).</p>`),
    text: `Hi ${b.name}, your requested ${b.language} lesson (${whenLines(b).replace(/<[^>]+>/g,' ')}) is reserved. Pay ${PAY.currency} ${b.lessonType === 'trial' ? PAY.trialPrice : PAY.regularPrice} via PayPal ${PAY.paypal}, Alipay (remit at ${PAY.alipayRemitUrl || 'https://remit.alipay.com'}: Alipay ID ${PAY.alipayId}, Last Name ${PAY.alipayLastName}, First Name ${PAY.alipayFirstName}), or Wise ${PAY.wiseTag} with note "${b.id}". Then click "I've paid" on the booking page. Dora will confirm your final time.`
  });
}
async function sendAwaitingTeacherEmail(b) {
  await sendEmail({
    to: b.email, tag: 'awaiting_teacher',
    subject: 'Payment noted — waiting for Dora to confirm — Chinese with Dora',
    html: mailShell('We got your payment note', `
      <p>Hi ${esc(b.name)},</p>
      <p>Thanks! You've marked booking <strong>${esc(b.id)}</strong> as paid. Dora is checking her payment notifications and will confirm your final lesson time shortly.</p>
      ${whenLines(b)}
      <p style="font-size:13px;color:#475569">You'll receive another email as soon as she confirms, or a suggestion for a different time if there's a scheduling conflict. No action needed right now.</p>`),
    text: `Hi ${b.name}, payment noted for booking ${b.id}. Dora will confirm your final time shortly (${whenLines(b).replace(/<[^>]+>/g,' ')}).`
  });
}
async function sendNewBookingNotifyEmail(b) {
  await sendEmail({
    to: FROM_EMAIL.replace(/^.*<(.+)>$/, '$1'), tag: 'teacher_notify',
    subject: `[Action needed] New booking ${b.id} — ${b.name}`,
    html: mailShell('New booking awaiting your decision', `
      <p>Hi Dora,</p>
      <p><strong>${esc(b.name)}</strong> (${esc(b.email)}) marked booking <strong>${esc(b.id)}</strong> as paid. Please verify the payment in your inbox, then confirm or suggest a new time in your workbench.</p>
      ${whenLines(b)}
      <p style="font-size:13px">${b.language === 'cantonese' ? 'Cantonese' : 'Mandarin'} · ${b.lessonType === 'trial' ? '30-min trial' : (b.duration || 60) + '-min lesson'} · ${PAY.currency} ${b.lessonType === 'trial' ? PAY.trialPrice : PAY.regularPrice}</p>
      <p style="font-size:13px;color:#475569">Native: ${esc(b.nativeLang || '—')} · Second: ${esc(b.secondLang || '—')}</p>
      ${b.note ? `<p style="font-size:13px;color:#475569">Note: ${esc(b.note)}</p>` : ''}
      <p style="font-size:13px;color:#64748B">Open your workbench → Bookings to confirm or suggest a different time. This email is your payment-verification cue.</p>`),
    text: `New booking ${b.id} from ${b.name} (${b.email}), ${whenLines(b).replace(/<[^>]+>/g,' ')}. Verify payment then confirm in workbench.`
  });
}
async function sendRescheduleSuggestEmail(b, reason, suggestedStart) {
  const suggest = suggestedStart ? `<p>Dora suggests a new time:</p>${whenLines({ ...b, start: suggestedStart })}` : '';
  await sendEmail({
    to: b.email, tag: 'reschedule_suggest',
    subject: 'About your lesson time — Chinese with Dora',
    html: mailShell('A quick note about your time', `
      <p>Hi ${esc(b.name)},</p>
      <p>Thank you for your payment for booking <strong>${esc(b.id)}</strong>. Unfortunately the time you picked isn't available:</p>
      <div style="background:#FAECE7;border-radius:14px;padding:16px 18px;margin:14px 0;color:#712B13">${esc(reason || 'There is a scheduling conflict at that time.')}</div>
      ${suggest}
      <p style="font-size:13px;color:#475569">Please choose another open slot on the <a href="${BASE_URL}/booking.html">booking page</a> (your payment will be carried over — no need to pay again). Once you pick a new time, Dora will confirm it by email.</p>`),
    text: `Hi ${b.name}, the time for booking ${b.id} has a conflict: ${reason || 'scheduling conflict'}. ${suggestedStart ? 'Suggested: ' + fmtTZ(suggestedStart, b.timezone || 'Asia/Shanghai') : ''} Please pick another slot on ${BASE_URL}/booking.html; your payment carries over.`
  });
}

function icsFor(b) {
  const start = new Date(b.start);
  const end = new Date(b.start + (b.duration || 60) * 60000);
  const fmt = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Chinese with Dora//Booking//EN', 'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:' + b.id + '@chinesewithdora',
    'DTSTAMP:' + fmt(new Date()),
    'DTSTART:' + fmt(start),
    'DTEND:' + fmt(end),
    'SUMMARY:' + `Chinese with Dora — ${b.language === 'cantonese' ? 'Cantonese' : 'Mandarin'} ${b.lessonType === 'trial' ? 'Trial' : 'Lesson'}`.replace(/,/g, '\\,'),
    'DESCRIPTION:' + `1-on-1 online lesson with Dora. Type: ${b.lessonType}. Native: ${b.nativeLang || '—'}; Second: ${b.secondLang || '—'}.`.replace(/,/g, '\\,'),
    'LOCATION:Online (link sent by Dora)',
    'END:VEVENT', 'END:VCALENDAR'
  ];
  return lines.join('\r\n');
}
function googleCalUrl(b) {
  const start = new Date(b.start);
  const end = new Date(b.start + (b.duration || 60) * 60000);
  const fmt = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Chinese with Dora — ${b.language === 'cantonese' ? 'Cantonese' : 'Mandarin'} ${b.lessonType === 'trial' ? 'Trial' : 'Lesson'}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: `1-on-1 online lesson with Dora. Status: confirmed.`,
    location: 'Online (link sent by Dora)'
  });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

async function sendVerifyEmail(user, token) {
  const link = `${BASE_URL}/verify.html?token=${encodeURIComponent(token)}`;
  await sendEmail({
    to: user.email, tag: 'verify',
    subject: 'Verify your email — Chinese with Dora',
    html: mailShell('Confirm your email to finish booking', `
      <p>Hi ${esc(user.name)},</p>
      <p>You're one step from confirming your lesson. Please verify this email address:</p>
      <p><a href="${link}" style="display:inline-block;background:#1F7A6D;color:#fff;padding:12px 22px;border-radius:999px;text-decoration:none;font-weight:700">Verify my email</a></p>
      <p style="font-size:13px;color:#64748B">Or paste this link in your browser:<br><a href="${link}">${link}</a></p>
      <p style="font-size:13px;color:#64748B">This link expires in 24 hours. If you didn't request this, you can ignore this email.</p>`),
    text: `Hi ${user.name}, verify your email to finish booking: ${link}`
  });
}

async function sendConfirmationEmail(b) {
  const gcal = googleCalUrl(b);
  await sendEmail({
    to: b.email, tag: 'confirmation',
    subject: 'Your lesson is confirmed — Chinese with Dora',
    html: mailShell('Your lesson is confirmed', `
      <p>Hi ${esc(b.name)},</p>
      <p>Your lesson with Dora is confirmed:</p>
      <div style="background:#EAF4F2;border-radius:14px;padding:16px 18px;margin:14px 0">
        <div style="font-weight:700;font-size:16px;color:#165B51">${b.language === 'cantonese' ? 'Cantonese' : 'Mandarin'} · ${b.lessonType === 'trial' ? '30-min trial' : (b.duration || 60) + '-min lesson'}</div>
        <div style="margin-top:6px">${fmtUTC(b.start)} (UTC)</div>
        <div style="font-size:13px;color:#64748B;margin-top:4px">Your timezone selection: ${esc(b.timezone || 'local')}</div>
      </div>
      <p><a href="${gcal}" style="display:inline-block;background:#1F7A6D;color:#fff;padding:11px 20px;border-radius:999px;text-decoration:none;font-weight:700">Add to Google Calendar</a></p>
      <p style="font-size:13px;color:#64748B">You can also download the .ics file from "My bookings" on the booking page for Apple Calendar / Outlook.</p>
      <p style="font-size:13px;color:#64748B">We'll email you a reminder 8 hours and 1 hour before the lesson. Need to change it? Visit the booking page (up to 12 hours before).</p>`),
    text: `Hi ${b.name}, your ${b.language} ${b.duration}min lesson on ${fmtUTC(b.start)} is confirmed. Add to Google Calendar: ${gcal}`,
    attachments: [{ filename: 'lesson.ics', content: Buffer.from(icsFor(b)).toString('base64'), type: 'text/calendar' }]
  });
}

async function sendReminderEmail(b, hours) {
  await sendEmail({
    to: b.email, tag: `reminder_${hours}h`,
    subject: `Reminder: your lesson in ${hours} hour${hours > 1 ? 's' : ''} — Chinese with Dora`,
    html: mailShell(`Your lesson starts in ${hours} hour${hours > 1 ? 's' : ''}`, `
      <p>Hi ${esc(b.name)},</p>
      <p>A friendly reminder: your ${b.language === 'cantonese' ? 'Cantonese' : 'Mandarin'} lesson with Dora starts in <strong>${hours} hour${hours > 1 ? 's' : ''}</strong>.</p>
      <div style="background:#EAF4F2;border-radius:14px;padding:16px 18px;margin:14px 0">
        <div style="font-weight:700;color:#165B51">${fmtUTC(b.start)} (UTC)</div>
      </div>
      <p>See you soon! If anything changed, contact doreme8812@gmail.com.</p>`),
    text: `Hi ${b.name}, reminder: your lesson starts in ${hours}h at ${fmtUTC(b.start)} (UTC).`
  });
}

/* ---------- booking state machine ---------- */
function createBookingFrom(user, intent, teacher) {
  const start = Number(intent.start);
  const language = intent.language === 'cantonese' ? 'cantonese' : 'mandarin';
  const lessonType = intent.lessonType === 'trial' ? 'trial' : 'regular';
  const duration = lessonType === 'trial' ? 30 : (Number(intent.duration) === 90 ? 90 : 60);
  if (!start || start <= Date.now()) return { error: 'Invalid slot' };
  if ((start - Date.now()) / 3600000 < LOCK_HOURS && !teacher) return { error: `Bookings within ${LOCK_HOURS}h are locked` };
  if (Object.values(db.bookings).some(x => x.slotId === String(intent.slotId || start) && x.status === 'confirmed')) {
    return { error: 'That time was just taken. Please pick another.' };
  }
  const price = lessonType === 'trial' ? PAY.trialPrice : PAY.regularPrice;
  const bk = {
    id: uid('bk'), slotId: String(intent.slotId || start), start, duration,
    language, lessonType, name: String(intent.name || user.name).trim(), email: user.email,
    nativeLang: intent.nativeLang || user.nativeLang || 'English',
    secondLang: intent.secondLang || user.secondLang || '',
    note: String(intent.note || '').trim(), timezone: String(intent.timezone || ''),
    status: 'awaiting_payment', requiresPayment: true,
    paymentStatus: 'pending', price, currency: PAY.currency,
    paymentMethod: '', paidAt: null,
    remindersSent: {}, createdAt: Date.now()
  };
  db.bookings[bk.id] = bk;
  return { booking: bk };
}
function confirmBooking(b) {
  b.status = 'confirmed';
  b.confirmedAt = Date.now();
  b.remindersSent = b.remindersSent || {};
  writeDB(db);
  return sendConfirmationEmail(b).catch(e => console.error('[mail] confirmation failed', e.message));
}
function publicBooking(b) {
  return {
    id: b.id, slotId: b.slotId, start: b.start, duration: b.duration,
    language: b.language, lessonType: b.lessonType,
    name: b.name, email: b.email, nativeLang: b.nativeLang, secondLang: b.secondLang,
    note: b.note, timezone: b.timezone, status: b.status,
    paymentStatus: b.paymentStatus || 'none', price: b.price, currency: b.currency,
    paymentMethod: b.paymentMethod || '', paidAt: b.paidAt || null,
    confirmedAt: b.confirmedAt || null, rejectReason: b.rejectReason || '',
    suggestedStart: b.suggestedStart || null,
    icsUrl: `/api/bookings/${b.id}/ics`,
    googleCalendarUrl: googleCalUrl(b),
    createdAt: b.createdAt
  };
}
function canModify(b) {
  return (b.start - Date.now()) / 3600000 >= LOCK_HOURS;
}

/* ---------- reminder scheduler ---------- */
let scanning = false;
async function scanReminders() {
  if (scanning) return;
  scanning = true;
  try {
    const now = Date.now();
    for (const b of Object.values(db.bookings)) {
      if (b.status !== 'confirmed') continue;
      b.remindersSent = b.remindersSent || {};
      const diff = b.start - now;
      for (const h of [8, 1]) {
        const key = h + 'h';
        if (b.remindersSent[key]) continue;
        // fire when within [h hours, h hours - 55 min] window before start
        const target = b.start - h * 3600000;
        if (now >= target && now < target + 55 * 60000) {
          b.remindersSent[key] = Date.now();
          writeDB(db);
          await sendReminderEmail(b, h).catch(e => console.error('[mail] reminder failed', e.message));
        }
      }
    }
  } finally { scanning = false; }
}
setInterval(scanReminders, REMINDER_INTERVAL_MS);

/* ---------- static files ---------- */
const MIME = {
  '.html':'text/html', '.js':'application/javascript', '.css':'text/css',
  '.json':'application/json', '.svg':'image/svg+xml', '.png':'image/png',
  '.jpg':'image/jpeg', '.ico':'image/x-icon', '.webp':'image/webp', '.mp3':'audio/mpeg'
};
// 静态资源黑名单（扁平布局下根目录含 .env / server.js / data 等敏感文件，禁止公开访问）
const STATIC_DENY = /(^|\/)(\.env[^/]*|\.git[^/]*|server\.js|package\.json|package-lock\.json|railway\.json|render\.yaml|\.gitignore|\.env\.example|data|payments|node_modules|lib|[^/]*\.sh|[^/]*\.md)(\/|$)/i;
function serveStatic(pathname, res) {
  let rel = decodeURIComponent(pathname === '/' ? '/index.html' : pathname);
  if (STATIC_DENY.test(rel)) return json(res, 403, { error: 'forbidden' });
  let fp = path.normalize(path.join(SITE_DIR, rel));
  if (!fp.startsWith(SITE_DIR + path.sep) && fp !== SITE_DIR) return json(res, 403, { error: 'forbidden' });
  // Directory index (/workbench/ -> /workbench/index.html); /workbench -> 302 to trailing slash
  // so relative asset URLs inside the bundled SPA resolve correctly.
  if (rel.endsWith('/')) {
    fp = path.join(fp, 'index.html');
  } else if (!path.extname(fp)) {
    try {
      if (fs.statSync(fp).isDirectory() && fs.existsSync(path.join(fp, 'index.html'))) {
        res.writeHead(302, { Location: pathname + '/' });
        return res.end();
      }
    } catch (_) { /* fall through to clean-URL .html */ }
    // Netlify-style clean URLs (/tools -> /tools.html) so a 301 from the old domain never 404s
    fp += '.html';
  }
  if (STATIC_DENY.test(fp.slice(SITE_DIR.length))) return json(res, 403, { error: 'forbidden' });
  fs.readFile(fp, (e, data) => {
    if (e) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('not found'); }
    res.writeHead(200, { 'Content-Type': (MIME[path.extname(fp)] || 'application/octet-stream') + '; charset=utf-8' });
    res.end(data);
  });
}

/* ---------- API ---------- */
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  const p = u.pathname;

  if (req.method === 'OPTIONS' && p.startsWith('/api/')) {
    res.writeHead(204, corsHeaders());
    return res.end();
  }
  if (req.method === 'GET' && !p.startsWith('/api/')) return serveStatic(p, res);

  // health / public config
  if (req.method === 'GET' && p === '/api/health') {
    return json(res, 200, {
      ok: true, emailProvider: BREVO_KEY ? 'brevo' : (GMAIL_APP_PASSWORD ? 'gmail-smtp' : (RESEND_KEY ? 'resend' : 'dev-outbox')), payment: 'manual',
      baseUrl: BASE_URL,
      hours: { open: 8, close: 22, timezone: 'Asia/Shanghai', label: '08:00–22:00 Beijing time (UTC+8)' },
      calendar: { connected: calendarIcsUrls().length > 0, source: calendarIcsUrls().length ? 'google' : 'none', count: calendarIcsUrls().length },
      pay: PAY
    });
  }

  // ---- public availability (real busy intervals from Dora's Google Calendar) ----
  if (req.method === 'GET' && p === '/api/availability') {
    const c = await getCalendarBusy();
    return json(res, 200, { ok: true, connected: c.connected, source: c.source, busy: c.busy, stale: !!c.stale, error: c.error || '' });
  }

  // ---- register (creates unverified user, sends verification email) ----
  if (req.method === 'POST' && p === '/api/auth/register') {
    const b = await readBody(req);
    const email = normEmail(b.email);
    if (!validEmail(email)) return json(res, 400, { error: 'Valid email required' });
    const name = String(b.name || '').trim();
    if (!name) return json(res, 400, { error: 'Name required' });
    const pw = String(b.password || '');
    if (pw.length < 8) return json(res, 400, { error: 'Password must be at least 8 characters' });
    if (pw !== b.confirmPassword) return json(res, 400, { error: 'Passwords do not match' });
    if (db.users[email]) {
      if (db.users[email].verified) return json(res, 409, { error: 'This email is already registered. Please log in.' });
      // unverified -> resend verification
      const u0 = db.users[email];
      u0.verifyToken = signToken({ purpose: 'verify', email, exp: Date.now() + VERIFY_TTL_MS });
      writeDB(db);
      await sendVerifyEmail(u0, u0.verifyToken);
      return json(res, 200, { ok: true, resend: true, email, message: 'Verification email resent.' });
    }
    const { salt, hash } = hashPassword(pw);
    const user = {
      id: uid('u'), name, email, salt, hash,
      nativeLang: b.nativeLang || 'English', secondLang: b.secondLang || '',
      verified: false, pendingBooking: b.intent || null, createdAt: Date.now()
    };
    user.verifyToken = signToken({ purpose: 'verify', email, exp: Date.now() + VERIFY_TTL_MS });
    db.users[email] = user;
    writeDB(db);
    await sendVerifyEmail(user, user.verifyToken);
    return json(res, 201, { ok: true, email, message: 'Account created. Check your email to verify.' });
  }

  // ---- resend verification ----
  if (req.method === 'POST' && p === '/api/auth/resend-verification') {
    const b = await readBody(req);
    const email = normEmail(b.email);
    const user = db.users[email];
    if (!user || user.verified) return json(res, 400, { error: 'No unverified account for this email' });
    user.verifyToken = signToken({ purpose: 'verify', email, exp: Date.now() + VERIFY_TTL_MS });
    writeDB(db);
    await sendVerifyEmail(user, user.verifyToken);
    return json(res, 200, { ok: true });
  }

  // ---- verify email (link from email) ----
  if (req.method === 'GET' && p === '/api/auth/verify') {
    const payload = verifyToken(u.searchParams.get('token'));
    if (!payload || payload.purpose !== 'verify' || payload.exp < Date.now()) {
      return json(res, 400, { ok: false, error: 'Invalid or expired verification link' });
    }
    const user = db.users[payload.email];
    if (!user) return json(res, 404, { ok: false, error: 'Account not found' });
    user.verified = true;
    user.verifyToken = null;
    user.verifiedAt = Date.now();
    const session = newSession(user.email);
    // create the booking captured during registration (only after verification)
    let created = null, createErr = null;
    if (user.pendingBooking) {
      const r = createBookingFrom(user, user.pendingBooking, false);
      if (r.error) createErr = r.error;
      else {
        created = r.booking;
        writeDB(db);
        await sendPaymentInstructionsEmail(created).catch(e => console.error('[mail] payment instructions failed', e.message));
      }
      user.pendingBooking = null;
    }
    writeDB(db);
    return json(res, 200, {
      ok: true, email: user.email, session,
      booking: created ? publicBooking(created) : null,
      paymentRequired: created ? created.requiresPayment : false,
      error: createErr
    });
  }

  // ---- login ----
  if (req.method === 'POST' && p === '/api/auth/login') {
    const b = await readBody(req);
    const email = normEmail(b.email);
    const user = db.users[email];
    if (!user || !checkPassword(String(b.password || ''), user)) return json(res, 401, { error: 'Wrong email or password' });
    if (!user.verified) return json(res, 403, { error: 'Please verify your email first', code: 'UNVERIFIED' });
    return json(res, 200, { ok: true, session: newSession(email), user: { name: user.name, email, nativeLang: user.nativeLang, secondLang: user.secondLang } });
  }

  // ---- current user ----
  if (req.method === 'GET' && p === '/api/auth/me') {
    const user = getSession(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    return json(res, 200, { ok: true, user: { name: user.name, email: user.email, nativeLang: user.nativeLang, secondLang: user.secondLang } });
  }

  // ---- create booking (logged-in user) ----
  if (req.method === 'POST' && p === '/api/bookings') {
    const b = await readBody(req);
    const email = normEmail(b.email);
    if (!validEmail(email)) return json(res, 400, { error: 'Valid email required' });
    const user = db.users[email];
    if (!user || !user.verified) {
      return json(res, 403, { error: 'Please register and verify your email before confirming a booking.', code: 'VERIFY_REQUIRED' });
    }
    const r = createBookingFrom(user, b, b.teacher);
    if (r.error) return json(res, 409, { error: r.error });
    const bk = r.booking;
    // carry over payment from a reschedule-suggested booking
    const prev = b.carryOverFrom ? db.bookings[b.carryOverFrom] : null;
    if (prev && prev.email === user.email && prev.paymentStatus === 'paid' && prev.status === 'needs_reschedule') {
      bk.status = 'awaiting_teacher';
      bk.paymentStatus = 'paid';
      bk.paymentMethod = prev.paymentMethod;
      bk.paidAt = prev.paidAt;
      prev.status = 'cancelled';
      writeDB(db);
      await Promise.all([
        sendAwaitingTeacherEmail(bk).catch(e => console.error('[mail] awaiting-teacher failed', e.message)),
        sendNewBookingNotifyEmail(bk).catch(e => console.error('[mail] teacher notify failed', e.message))
      ]);
      return json(res, 201, { ok: true, booking: publicBooking(bk), paymentRequired: false, carriedOver: true });
    }
    writeDB(db);
    await sendPaymentInstructionsEmail(bk).catch(e => console.error('[mail] payment instructions failed', e.message));
    return json(res, 201, { ok: true, booking: publicBooking(bk), paymentRequired: true });
  }

  // ---- my bookings ----
  if (req.method === 'GET' && p === '/api/my/bookings') {
    const user = getSession(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    const list = Object.values(db.bookings).filter(x => x.email === user.email).sort((a, b) => a.start - b.start);
    return json(res, 200, { ok: true, bookings: list.map(publicBooking) });
  }

  // ---- learning needs (student, after booking) ----
  if (req.method === 'GET' && p === '/api/learning-needs') {
    const user = getSession(req);
    if (!user) return json(res, 401, { error: 'Not logged in' });
    return json(res, 200, { ok: true, needs: db.learningNeeds[user.email] || null });
  }
  if (req.method === 'POST' && p === '/api/learning-needs') {
    const b = await readBody(req);
    const user = getSession(req);
    const email = user ? user.email : normEmail(String(b.email || '').trim());
    if (!validEmail(email)) return json(res, 400, { error: 'Valid email required' });
    if (!user && db.users[email] && db.users[email].verified) {
      return json(res, 403, { error: 'Please log in with this email to update your learning needs.' });
    }
    const str = v => String(v == null ? '' : v).trim().slice(0, 2000);
    const arr = v => Array.isArray(v) ? v.map(x => str(x)).filter(Boolean).slice(0, 40) : [];
    const lessons = Number(b.lessonsPerMonth);
    const needs = {
      name: str(b.name).slice(0, 120) || (user ? user.name : ''),
      email,
      language: str(b.language).slice(0, 40),
      goal: str(b.goal).slice(0, 120),
      lessonsPerMonth: Number.isFinite(lessons) ? Math.min(60, Math.max(1, Math.round(lessons))) : 2,
      focus: arr(b.focus),
      level: str(b.level).slice(0, 120),
      days: arr(b.days),
      times: arr(b.times),
      timezone: str(b.timezone).slice(0, 100),
      nativeLang: str(b.nativeLang).slice(0, 80),
      interests: arr(b.interests),
      notes: str(b.notes).slice(0, 2000),
      updatedAt: Date.now()
    };
    db.learningNeeds[email] = needs;
    writeDB(db);
    const teacherEmail = FROM_EMAIL.replace(/^.*<(.+)>$/, '$1');
    await sendEmail({
      to: teacherEmail, tag: 'learning_needs',
      subject: `Learning needs — ${needs.name} (${needs.email})`,
      html: mailShell('New Learning Needs submitted', `
        <p>Hi Dora,</p>
        <p><strong>${esc(needs.name)}</strong> (${esc(needs.email)}) filled in their Learning Needs form.</p>
        <table style="border-collapse:collapse;font-size:14px;line-height:1.7">
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Language</td><td>${esc(needs.language || '—')}</td></tr>
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Goal</td><td>${esc(needs.goal || '—')}</td></tr>
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Lessons / month</td><td>${esc(needs.lessonsPerMonth)}</td></tr>
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Focus</td><td>${esc((needs.focus || []).join(', ') || '—')}</td></tr>
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Current level</td><td>${esc(needs.level || '—')}</td></tr>
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Days available</td><td>${esc((needs.days || []).join(', ') || '—')}</td></tr>
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Preferred times</td><td>${esc((needs.times || []).join(', ') || '—')} (${esc(needs.timezone || '—')})</td></tr>
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Native language</td><td>${esc(needs.nativeLang || '—')}</td></tr>
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Interests</td><td>${esc((needs.interests || []).join(', ') || '—')}</td></tr>
          <tr><td style="padding:4px 14px 4px 0;color:#64748B">Notes</td><td>${esc(needs.notes || '—')}</td></tr>
        </table>
        <p style="font-size:13px;color:#64748B">Also available in your workbench → Bookings → Learning needs.</p>`),
      text: `Learning needs from ${needs.name} (${needs.email}): ${needs.language}, ${needs.goal}, level ${needs.level}, ${needs.lessonsPerMonth} lessons/month.`
    }).catch(e => console.error('[mail] learning needs notify failed', e.message));
    return json(res, 200, { ok: true, needs });
  }

  // ---- booking detail ----
  const detailM = p.match(/^\/api\/bookings\/([^/]+)$/);
  if (req.method === 'GET' && detailM) {
    const bk = db.bookings[detailM[1]];
    if (!bk) return json(res, 404, { error: 'not found' });
    return json(res, 200, { ok: true, booking: publicBooking(bk) });
  }

  // ---- ics download ----
  const icsM = p.match(/^\/api\/bookings\/([^/]+)\/ics$/);
  if (req.method === 'GET' && icsM) {
    const bk = db.bookings[icsM[1]];
    if (!bk) return json(res, 404, { error: 'not found' });
    res.writeHead(200, { 'Content-Type': 'text/calendar; charset=utf-8', 'Content-Disposition': 'attachment; filename="dora-lesson.ics"' });
    return res.end(icsFor(bk));
  }

  // ---- student marks "I've paid" -> awaiting teacher's final confirmation ----
  const payM = p.match(/^\/api\/bookings\/([^/]+)\/mark-paid$/);
  if (req.method === 'POST' && payM) {
    const b = await readBody(req);
    const bk = db.bookings[payM[1]];
    const user = getSession(req);
    if (!bk) return json(res, 404, { error: 'not found' });
    if (user && bk.email !== user.email && !b.teacher) return json(res, 403, { error: 'Not allowed' });
    if (bk.status !== 'awaiting_payment') return json(res, 400, { error: 'Booking is not awaiting payment' });
    bk.status = 'awaiting_teacher';
    bk.paymentStatus = 'paid';
    bk.paymentMethod = String(b.method || '').trim();
    bk.paidAt = Date.now();
    writeDB(db);
    await Promise.all([
      sendAwaitingTeacherEmail(bk).catch(e => console.error('[mail] awaiting-teacher failed', e.message)),
      sendNewBookingNotifyEmail(bk).catch(e => console.error('[mail] teacher notify failed', e.message))
    ]);
    return json(res, 200, { ok: true, booking: publicBooking(bk) });
  }

  /* ---------- teacher API (used by Dora's private workbench) ---------- */
  if (p.startsWith('/api/admin/') && !isAdmin(req)) {
    return json(res, 401, { error: 'Admin token required' });
  }
  // 一键测试发信：验证真实邮件通道是否可用（需 admin token）
  if (req.method === 'POST' && p === '/api/admin/test-email') {
    const body = await readBody(req);
    const to = String(body.to || '').trim();
    if (!to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return json(res, 400, { error: 'valid "to" email required' });
    const m = await sendEmail({
      to, subject: 'Test email — Chinese with Dora',
      html: mailShell('Email delivery test', '<p>This is a test email from your Chinese with Dora booking system. If you received it, email delivery is working.</p>'),
      tag: 'test'
    });
    return json(res, 200, { ok: !String(m.provider).endsWith(':error'), provider: m.provider, error: m.error || null });
  }
  if (req.method === 'GET' && p === '/api/admin/bookings') {
    const status = u.searchParams.get('status');
    let list = Object.values(db.bookings);
    if (status && status !== 'all') list = list.filter(x => x.status === status);
    list.sort((a, b) => (a.status === 'awaiting_teacher' ? -1 : b.status === 'awaiting_teacher' ? 1 : 0) || a.start - b.start);
    return json(res, 200, { ok: true, bookings: list.map(publicBooking), pay: PAY });
  }
  if (req.method === 'GET' && p === '/api/admin/learning-needs') {
    const list = Object.values(db.learningNeeds).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    return json(res, 200, { ok: true, needs: list });
  }
  // ---- admin: Google Calendar iCal connection (multiple feeds supported) ----
  if (p === '/api/admin/calendar') {
    if (req.method === 'GET') {
      const c = await getCalendarBusy();
      return json(res, 200, { ok: true, connected: c.connected, source: c.source, icsUrl: calendarIcsUrl(), count: calendarIcsUrls().length, busyCount: c.busy.length, busy: c.busy.slice(0, 40), stale: !!c.stale, error: c.error || '' });
    }
    if (req.method === 'POST') {
      const b = await readBody(req);
      const urls = parseIcsUrls(b.icsUrl); // newline / comma / semicolon separated
      const action = String(b.action || 'save');
      if (action === 'disconnect' || !urls.length) {
        db.settings.googleIcsUrl = '';
        calCache.key = ''; calCache.text = ''; calCache.busy = []; calCache.fetchedAt = 0; calCache.error = '';
        writeDB(db);
        return json(res, 200, { ok: true, connected: false, busyCount: 0, message: 'Calendar disconnected.' });
      }
      // validate: fetch + parse every feed before saving
      const now = Date.now();
      const lists = [], errors = [];
      for (const url of urls) {
        try {
          const text = await fetchIcs(url);
          lists.push(busyIntervals(text, now - 24 * 3600 * 1000, now + 30 * 24 * 3600 * 1000));
        } catch (e) {
          errors.push(url + ': ' + e.message);
        }
      }
      if (errors.length) {
        return json(res, 400, { ok: false, error: 'Could not read calendar: ' + errors.join(' | ') });
      }
      const busy = mergeBusy(lists);
      const key = urls.join('\n');
      if (action === 'test') {
        return json(res, 200, { ok: true, valid: true, count: urls.length, busyCount: busy.length, sample: busy.slice(0, 6) });
      }
      db.settings.googleIcsUrl = key;
      calCache.key = key; calCache.text = 'ok'; calCache.fetchedAt = now; calCache.busy = busy; calCache.error = '';
      writeDB(db);
      return json(res, 200, { ok: true, connected: true, count: urls.length, busyCount: busy.length, message: `Connected ${urls.length} calendar(s).` });
    }
  }
  const adminActM = p.match(/^\/api\/admin\/bookings\/([^/]+)\/(confirm|suggest-reschedule|cancel)$/);
  if (req.method === 'POST' && adminActM) {
    const b = await readBody(req);
    const bk = db.bookings[adminActM[1]];
    if (!bk) return json(res, 404, { error: 'not found' });
    const action = adminActM[2];
    if (action === 'confirm') {
      if (bk.status !== 'awaiting_teacher' && bk.status !== 'needs_reschedule') return json(res, 400, { error: 'Booking is not awaiting confirmation' });
      const clash = Object.values(db.bookings).some(x => x.id !== bk.id && x.slotId === bk.slotId && ['confirmed', 'awaiting_teacher'].includes(x.status));
      if (clash) return json(res, 409, { error: 'Another active booking occupies this slot. Suggest a different time instead.' });
      bk.status = 'confirmed';
      bk.confirmedAt = Date.now();
      bk.rejectReason = '';
      bk.suggestedStart = null;
      await confirmBooking(bk);
      return json(res, 200, { ok: true, booking: publicBooking(bk) });
    }
    if (action === 'suggest-reschedule') {
      const reason = String(b.reason || '').trim();
      if (!reason) return json(res, 400, { error: 'Please give a reason for the student' });
      const suggestedStart = b.suggestedStart ? Number(b.suggestedStart) : null;
      bk.status = 'needs_reschedule';
      bk.rejectReason = reason;
      bk.suggestedStart = suggestedStart;
      bk.remindersSent = {};
      writeDB(db);
      await sendRescheduleSuggestEmail(bk, reason, suggestedStart).catch(e => console.error('[mail] reschedule suggest failed', e.message));
      return json(res, 200, { ok: true, booking: publicBooking(bk) });
    }
    if (action === 'cancel') {
      bk.status = 'cancelled';
      writeDB(db);
      return json(res, 200, { ok: true, booking: publicBooking(bk) });
    }
  }

  // ---- cancel / reschedule ----
  const actM = p.match(/^\/api\/bookings\/([^/]+)\/(cancel|reschedule)$/);
  if (req.method === 'POST' && actM) {
    const user = getSession(req);
    const bk = db.bookings[actM[1]];
    if (!bk || (!user && !b.teacher) || (user && bk.email !== user.email && !b.teacher)) return json(res, 403, { error: 'Not allowed' });
    if (!canModify(bk) && !b.teacher) return json(res, 400, { error: `Cannot change within ${LOCK_HOURS}h of the lesson` });
    if (actM[2] === 'cancel') { bk.status = 'cancelled'; writeDB(db); return json(res, 200, { ok: true }); }
    const newStart = Number(b.start);
    if (!newStart || newStart <= Date.now()) return json(res, 400, { error: 'Invalid new slot' });
    bk.start = newStart; bk.slotId = String(b.slotId || newStart);
    bk.remindersSent = {};
    writeDB(db);
    return json(res, 200, { ok: true, booking: publicBooking(bk) });
  }

  // ---- dev helper: list outbox (dev only) ----
  if (req.method === 'GET' && p === '/api/dev/outbox') {
    if (process.env.NODE_ENV === 'production') return json(res, 403, { error: 'dev only' });
    const files = fs.readdirSync(OUTBOX_DIR).filter(f => f.endsWith('.json')).sort();
    const mails = files.slice(-30).reverse().map(f => JSON.parse(fs.readFileSync(path.join(OUTBOX_DIR, f), 'utf8')));
    return json(res, 200, { ok: true, mails });
  }

  return json(res, 404, { error: 'not found' });
});

server.listen(PORT, () => {
  console.log(`Chinese with Dora booking server on http://localhost:${PORT}`);
  console.log(`  email: ${BREVO_KEY ? 'Brevo HTTPS API (real)' : (GMAIL_APP_PASSWORD ? 'Gmail SMTP (real)' : (RESEND_KEY ? 'Resend (real)' : 'dev-outbox (data/outbox/)'))}`);
  console.log(`  static: ${SITE_DIR}`);
  scanReminders();
});
