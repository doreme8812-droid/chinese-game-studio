/* ============================================================
   Booking page — online backend + offline demo fallback
   ------------------------------------------------------------
   If /api/health responds, registration / email verification /
   confirmation mail / reminders / payment / calendar all run on
   the Node backend (server.js). Otherwise it falls back to the
   browser-only demo (localStorage) so the static site still works.
   ============================================================ */

const STORE_KEY = "dora_booking_demo_v1";
const TEACHER_TZ = "Asia/Shanghai";
const LOCK_HOURS = 12;
// Dora's teaching window: 08:00–22:00 Beijing time (UTC+8), hourly slots.
// Every slot is stored as a real UTC timestamp; students see it in their own timezone.
const OPEN_HOUR_BJT = 8, CLOSE_HOUR_BJT = 22;
const DAILY_HOURS = Array.from({ length: CLOSE_HOUR_BJT - OPEN_HOUR_BJT }, (_, i) => OPEN_HOUR_BJT + i);
const DAYS_AHEAD = 14;

/* ---------- language list: English default, then Cantonese, Mandarin, then A-Z ---------- */
const TOP_LANGS = ["English", "Cantonese (Chinese)", "Mandarin (Chinese)"];
const OTHER_LANGS = ["Arabic", "French", "German", "Italian", "Japanese", "Korean", "Portuguese", "Russian", "Spanish", "Thai", "Vietnamese", "Other"];
const LANGUAGES = [...TOP_LANGS, ...OTHER_LANGS.filter(x => !TOP_LANGS.includes(x)).sort((a, b) => a.localeCompare(b))];

function fillLangSelects() {
  ["fNative", "fSecond", "gNative", "gSecond"].forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = LANGUAGES.map((l, i) => `<option value="${l}" ${(id === "fNative" || id === "gNative") && i === 0 ? "selected" : ""}>${l}</option>`).join("");
    if (id === "fSecond" || id === "gSecond") sel.insertAdjacentHTML("afterbegin", `<option value="" selected>— Select (optional) —</option>`);
  });
}

/* ---------- state ---------- */
function loadState() {
  try { const raw = localStorage.getItem(STORE_KEY); if (raw) return JSON.parse(raw); } catch (e) {}
  return { bookings: [], trialUsedEmail: null };
}
function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
let state = loadState();
const ui = { tz: "local", week: 0, teacher: false, rescheduleId: null, wantResched: null, online: false, entered: false, session: localStorage.getItem("dora_session") || "", me: null, busy: [], calendarConnected: false, gateMode: "register" };

// ---------- backend detection ----------
async function detectBackend() {
  try {
    const r = await fetch("/api/health", { cache: "no-store" });
    if (r.ok) {
      ui.online = true;
      const cfg = await r.json().catch(() => ({}));
      if (cfg.pay) Object.assign(payCfg, cfg.pay);
      const banner = document.querySelector(".demo-banner");
      if (banner) banner.innerHTML = `<span class="demo-dot"></span><span><strong>Live booking.</strong> Pay via PayPal / Alipay+ / Wise tag, then Dora personally confirms your time (and emails reminders before class).</span>`;
      const reset = document.getElementById("resetDemo");
      if (reset) reset.hidden = true;
      const tc = document.getElementById("teacherCard");
      if (tc) tc.hidden = true;
      await loadAvailability();
      // Registration gate: online mode requires a verified session before showing the timetable
      const me = ui.session ? await api("/api/auth/me") : { ok: false };
      if (me.ok && me.data.user) {
        ui.me = me.data.user;
        enterCalendar();
      } else {
        ui.session = ""; localStorage.removeItem("dora_session");
        showGate();
      }
    }
  } catch (e) { ui.online = false; enterCalendar(); }
}
async function loadAvailability() {
  try {
    const r = await api("/api/availability");
    if (r.ok) {
      ui.busy = Array.isArray(r.data.busy) ? r.data.busy : [];
      ui.calendarConnected = !!r.data.connected;
      const legend = document.querySelector(".legend");
      if (legend && ui.calendarConnected) {
        const note = document.createElement("span");
        note.className = "cal-live-note";
        note.textContent = "Live times from Dora's Google Calendar";
        legend.appendChild(note);
      }
    }
  } catch (e) {}
}
function showGate() {
  document.getElementById("gate").hidden = false;
  document.getElementById("booking").hidden = true;
  const how = document.querySelector(".how-booking");
  if (how) how.hidden = true;
  const banner = document.querySelector(".demo-banner");
  if (banner) banner.hidden = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function enterCalendar() {
  ui.entered = true;
  document.getElementById("gate").hidden = true;
  document.getElementById("booking").hidden = false;
  const how = document.querySelector(".how-booking");
  if (how) how.hidden = false;
  const banner = document.querySelector(".demo-banner");
  if (banner) banner.hidden = false;
  loadRemoteBookings().then(render);
  render();
}
function gateError(msg) { const el = document.getElementById("gateError"); el.textContent = msg; el.hidden = false; }
function gateSuccess(msg) { const el = document.getElementById("gateSuccess"); el.textContent = msg; el.hidden = false; }
function setGateMode(mode) {
  ui.gateMode = mode;
  const reg = mode === "register";
  document.getElementById("tabRegister").classList.toggle("active", reg);
  document.getElementById("tabLogin").classList.toggle("active", !reg);
  const regFields = document.getElementById("gateRegFields");
  const loginFields = document.getElementById("gateLoginFields");
  regFields.hidden = !reg;
  loginFields.hidden = reg;
  // Hidden groups must be disabled so their required inputs don't block form submit
  regFields.querySelectorAll("input,select").forEach(el => { el.disabled = !reg; });
  loginFields.querySelectorAll("input,select").forEach(el => { el.disabled = reg; });
  document.getElementById("gateTitle").textContent = mode === "register" ? "Verify your email to see my calendar" : "Log in to see my calendar";
  document.getElementById("gateDesc").textContent = mode === "register"
    ? "Create an account with your email and a password. I'll send a verification link — click it and the lesson times open right away."
    : "Welcome back! Log in with the email you booked with to open the lesson calendar.";
  document.getElementById("gateSubmit").textContent = mode === "register" ? "Create account & verify email" : "Log in";
  document.getElementById("gateError").hidden = true;
  document.getElementById("gateSuccess").hidden = true;
}
document.getElementById("tabRegister").addEventListener("click", () => setGateMode("register"));
document.getElementById("tabLogin").addEventListener("click", () => setGateMode("login"));
document.getElementById("gateForm").addEventListener("submit", async e => {
  e.preventDefault();
  document.getElementById("gateError").hidden = true;
  document.getElementById("gateSuccess").hidden = true;
  if (ui.gateMode === "register") {
    const name = document.getElementById("gName").value.trim();
    const email = document.getElementById("gEmail").value.trim().toLowerCase();
    const pw = document.getElementById("gPassword").value;
    const pw2 = document.getElementById("gPassword2").value;
    const nativeLang = document.getElementById("gNative").value;
    const secondLang = document.getElementById("gSecond").value;
    if (!name) { gateError("Please enter your name."); return; }
    if (pw.length < 8) { gateError("Please choose a password of at least 8 characters."); return; }
    if (pw !== pw2) { gateError("Passwords do not match."); return; }
    const r = await api("/api/auth/register", { method: "POST", body: JSON.stringify({ name, email, password: pw, confirmPassword: pw2, nativeLang, secondLang }) });
    if (!r.ok) { gateError(r.data.error || "Could not create account."); return; }
    document.getElementById("gateRegFields").hidden = true;
    gateSuccess(`Almost there! We sent a verification link to ${email}. Click it to verify your email — the lesson calendar will open automatically.`);
  } else {
    const email = document.getElementById("gLoginEmail").value.trim().toLowerCase();
    const pw = document.getElementById("gLoginPassword").value;
    const r = await api("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password: pw }) });
    if (!r.ok) { gateError(r.data.error || "Could not log in."); return; }
    ui.session = r.data.session; localStorage.setItem("dora_session", ui.session);
    ui.me = r.data.user;
    enterCalendar();
  }
});
async function api(path, opts = {}) {
  const headers = Object.assign({ "Content-Type": "application/json" }, opts.headers || {});
  if (ui.session) headers.Authorization = "Bearer " + ui.session;
  const r = await fetch(path, Object.assign({}, opts, { headers }));
  const d = await r.json().catch(() => ({}));
  return { ok: r.ok, status: r.status, data: d };
}
async function loadRemoteBookings() {
  if (!ui.session) return;
  const r = await api("/api/my/bookings");
  if (r.ok) state.bookings = r.data.bookings.map(b => ({ ...b, id: b.id, slotId: b.slotId, start: b.start, name: b.name, email: b.email, type: b.lessonType, status: b.status }));
}

// ---------- slot generation ----------
function buildAllSlots() {
  const now = new Date();
  const tParts = new Date(now.getTime() + 8 * 3600 * 1000);
  const baseY = tParts.getUTCFullYear(), baseM = tParts.getUTCMonth(), baseD = tParts.getUTCDate();
  const slots = [];
  for (let d = 0; d < DAYS_AHEAD; d++) {
    const day = new Date(Date.UTC(baseY, baseM, baseD + d));
    DAILY_HOURS.forEach((h, idx) => {
      const start = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), h - 8, 0, 0);
      slots.push({ id: `${start}`, start, dayIndex: d, slotIndex: idx });
    });
  }
  return slots;
}
const ALL_SLOTS = buildAllSlots();
function isSampleBusy(slot) { const h = (slot.dayIndex * 31 + slot.slotIndex * 17) % 7; return h === 0 || h === 4; }
const SAMPLE_BOOKED = new Set(["2-3", "6-1"]);

function isGoogleBusy(slot) {
  if (!ui.calendarConnected || !ui.busy.length) return false;
  const end = slot.start + 60 * 60000; // slots are 1 hour
  return ui.busy.some(iv => iv.start < end && iv.end > slot.start);
}
function slotState(slot) {
  const now = Date.now();
  if (slot.start <= now) return "past";
  const hoursUntil = (slot.start - now) / 3600000;
  const locked = hoursUntil < LOCK_HOURS && !ui.teacher;
  if (locked) return "locked";
  if (state.bookings.some(b => b.slotId === slot.id && (!b.status || b.status !== "cancelled"))) return "mine";
  // Real busy slots from Dora's Google Calendar take priority over demo placeholders
  if (ui.online && ui.calendarConnected) {
    if (isGoogleBusy(slot)) return "busy";
    return "free";
  }
  const key = `${slot.dayIndex}-${slot.slotIndex}`;
  if (SAMPLE_BOOKED.has(key)) return "booked";
  if (isSampleBusy(slot)) return "busy";
  return "free";
}

// ---------- time formatting ----------
function zone() { return ui.tz === "local" ? undefined : ui.tz; }
function fmtDate(ts) { return new Intl.DateTimeFormat("en-GB", { timeZone: zone(), weekday: "short", day: "numeric", month: "short" }).format(new Date(ts)); }
function fmtTime(ts) { return new Intl.DateTimeFormat("en-GB", { timeZone: zone(), hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(ts)); }
function fmtFull(ts) { return `${fmtDate(ts)} · ${fmtTime(ts)}`; }
function localDayKey(ts) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: zone(), year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ts));
}
function tzName() {
  if (ui.tz === "local") return `your local time (${Intl.DateTimeFormat().resolvedOptions().timeZone})`;
  return ui.tz.replace(/_/g, " ");
}
// Group slots by the viewer's OWN calendar day so a column never mixes two local dates
function localDayGroups() {
  const map = new Map();
  for (const s of ALL_SLOTS) {
    const key = localDayKey(s.start);
    if (!map.has(key)) map.set(key, { key, first: s.start, slots: [] });
    map.get(key).slots.push(s);
  }
  return [...map.values()];
}
const payCfg = { currency: "USD", trialPrice: "20", regularPrice: "38", paypal: "", alipayLink: "", alipayRemitUrl: "https://remit.alipay.com", alipayId: "", alipayLastName: "", alipayFirstName: "", wiseTag: "", note: "" };
function calLinks(b) {
  const start = new Date(b.start), end = new Date(b.start + (b.duration || 60) * 60000);
  const fmt = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const q = new URLSearchParams({ action: "TEMPLATE", text: "Chinese with Dora — " + (b.language === "cantonese" ? "Cantonese" : "Mandarin") + " lesson", dates: `${fmt(start)}/${fmt(end)}`, details: "1-on-1 online lesson with Dora", location: "Online" });
  return { google: "https://calendar.google.com/calendar/render?" + q.toString(), ics: b.icsUrl || "" };
}

// ---------- render calendar ----------
function renderCalendar() {
  const cal = document.getElementById("calendar");
  cal.innerHTML = "";
  const groups = localDayGroups();
  const startDay = ui.week * 7;
  const todayKey = localDayKey(Date.now());
  const slice = groups.slice(startDay, startDay + 7);
  for (const g of slice) {
    const col = document.createElement("div");
    col.className = "day-col";
    const daySlots = g.slots;
    const isToday = g.key === todayKey;
    const headDate = new Intl.DateTimeFormat("en-GB", { timeZone: zone(), day: "numeric" }).format(new Date(g.first));
    const headDow = new Intl.DateTimeFormat("en-GB", { timeZone: zone(), weekday: "short" }).format(new Date(g.first));
    col.innerHTML = `<div class="day-head ${isToday ? "today" : ""}"><span class="dow">${headDow}</span><span class="date">${headDate}</span></div>`;
    if (!daySlots.length) col.innerHTML += `<p class="no-slots">—</p>`;
    else daySlots.forEach(s => {
      const st = slotState(s);
      const btn = document.createElement("button");
      btn.className = `slot ${st}`;
      const sub = st === "past" || st === "empty" ? "" : `<span class="slot-sub">${st === "free" ? "open" : st === "mine" ? "yours" : st === "locked" ? "<12h" : st === "busy" ? "busy" : "taken"}</span>`;
      btn.innerHTML = `${fmtTime(s.start)}${sub}`;
      btn.title = `${fmtFull(s.start)} — ${st}`;
      if (st === "free") btn.addEventListener("click", () => {
        const editing = ui.wantResched ? state.bookings.find(b => b.id === ui.wantResched) : null;
        openModal(s, editing);
      });
      col.appendChild(btn);
    });
    cal.appendChild(col);
  }
  document.getElementById("weekLabel").textContent = ui.week === 0 ? "Next 7 days" : ui.week === 1 ? "Week 2" : `Week ${ui.week + 1}`;
  document.getElementById("timezoneLabel").textContent = `Shown in ${tzName()} · Dora's hours: 08:00–22:00 Beijing time (UTC+8)`;
  document.getElementById("prevWeek").disabled = ui.week <= 0;
  document.getElementById("nextWeek").disabled = (ui.week + 1) * 7 >= groups.length;
}

// ---------- render my bookings ----------
function renderMyBookings() {
  const box = document.getElementById("myBookings");
  const bookings = state.bookings.filter(b => !b.status || b.status !== "cancelled").sort((a, b) => a.start - b.start);
  document.getElementById("bookingCount").textContent = bookings.length;
  if (!bookings.length) {
    box.innerHTML = `<p class="empty-state">No bookings yet. Pick a time on the calendar to get started.</p>`;
  } else {
    box.innerHTML = bookings.map(b => {
      const hoursUntil = (b.start - Date.now()) / 3600000;
      const canChange = (hoursUntil >= LOCK_HOURS || ui.teacher) && (!ui.online || b.status === "confirmed");
      const links = calLinks(b);
      const label = b.lessonType === "trial" ? "Trial · 30 min · half price" : `${(b.duration || 60)} min · ${b.language === "cantonese" ? "Cantonese" : "Mandarin"}`;
      const statusBadge = {
        awaiting_payment: `<span class="bk-status pay">Payment due</span>`,
        awaiting_teacher: `<span class="bk-status wait">Awaiting Dora's confirmation</span>`,
        needs_reschedule: `<span class="bk-status warn">Time conflict</span>`,
        pending_payment: `<span class="bk-status pay">Payment due</span>`
      }[b.status] || "";
      const payNote = (b.status === "awaiting_payment" || b.status === "pending_payment")
        ? `<div class="bk-pay-guide">${paymentGuideHTML(b)}</div>` : "";
      const conflictNote = b.status === "needs_reschedule" && b.rejectReason
        ? `<div class="bk-lock">Dora: ${escapeHTML(b.rejectReason)}${b.suggestedStart ? " · Suggested: " + fmtFull(b.suggestedStart) : ""} Pick another slot to reuse your payment.</div>` : "";
      return `<div class="bk-item">
        <div class="bk-top"><span class="bk-type ${b.lessonType === "trial" ? "trial" : ""}">${label}</span>${statusBadge}</div>
        <div class="bk-when">${fmtFull(b.start)}</div>
        <div class="bk-meta">${fmtTime(b.start)} · ${b.email || ""}${b.nativeLang ? " · Native: " + b.nativeLang : ""}</div>
        ${payNote}
        ${conflictNote}
        <div class="bk-actions">
          ${(b.status === "awaiting_payment" || b.status === "pending_payment") ? `<button class="bk-btn pay" data-act="markpaid" data-id="${b.id}">I've paid →</button>` : ""}
          ${b.status === "confirmed" || !ui.online ? `<a class="bk-btn" href="${links.google}" target="_blank" rel="noopener">Google Calendar</a><a class="bk-btn" href="${links.ics || '#'}" download="dora-lesson.ics">Apple / iCal</a>` : ""}
          ${canChange && b.status !== "needs_reschedule" ? `<button class="bk-btn" data-act="resched" data-id="${b.id}">Reschedule</button>` : ""}
          ${(b.status === "awaiting_payment" || b.status === "pending_payment") ? `<button class="bk-btn danger" data-act="cancel" data-id="${b.id}">Cancel</button>` : ""}
        </div>
        ${hoursUntil < LOCK_HOURS && !ui.teacher && b.status === "confirmed" ? `<div class="bk-lock">Locked: inside ${LOCK_HOURS}h. Message Dora to change this lesson.</div>` : ""}
      </div>`;
    }).join("");
    box.querySelectorAll(".bk-btn[data-act]").forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (btn.dataset.act === "cancel") cancelBooking(id);
      else if (btn.dataset.act === "markpaid") markPaid(id);
      else startReschedule(id);
    }));
  }
  const used = !!state.trialUsedEmail;
  document.getElementById("trialStatus").textContent = used
    ? `Already used by ${state.trialUsedEmail} — one trial per student.`
    : "Eligible — select a slot and choose \"Trial lesson\".";
}
function escapeHTML(s) { return String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function paymentGuideHTML(b) {
  const price = b.lessonType === "trial" ? payCfg.trialPrice : payCfg.regularPrice;
  const cur = payCfg.currency || "USD";
  const alipay = payCfg.alipayId
    ? `<div>· <b>Alipay (overseas remittance / Alipay+)</b>: send via an Alipay partner remittance platform (<a href="${escapeHTML(payCfg.alipayRemitUrl || "https://remit.alipay.com")}" target="_blank" rel="noopener">${escapeHTML(payCfg.alipayRemitUrl || "remit.alipay.com")}</a>) — Alipay ID: <code>${escapeHTML(payCfg.alipayId)}</code>, Last Name: <code>${escapeHTML(payCfg.alipayLastName)}</code>, First Name: <code>${escapeHTML(payCfg.alipayFirstName)}</code></div>`
    : (payCfg.alipayLink ? `<div>· <b>Alipay (Alipay+ / overseas)</b>: <a href="${escapeHTML(payCfg.alipayLink)}" target="_blank" rel="noopener">open payment link</a></div>` : "");
  return `<div class="pg-title">Pay ${escapeHTML(cur)} ${escapeHTML(price)} using <b>one</b> method, note <code>${escapeHTML(b.id)}</code>:</div>
    <div>· <b>PayPal</b>: ${escapeHTML(payCfg.paypal)}</div>
    ${alipay}
    <div>· <b>Wise tag</b>: ${escapeHTML(payCfg.wiseTag)}</div>
    <div class="pg-hint">Then click "I've paid". Dora checks her payment notification and confirms your final time by email.</div>`;
}
function render() { renderCalendar(); renderMyBookings(); }

// ---------- modal ----------
const modal = document.getElementById("modal");
function openModal(slot, booking = null) {
  const isResched = !!booking;
  ui.rescheduleId = booking ? booking.id : null;
  ui.wantResched = null;
  document.getElementById("modalEyebrow").textContent = isResched ? "Reschedule" : "Confirm your lesson";
  document.getElementById("modalTitle").textContent = isResched ? "Move your lesson" : "Confirm your lesson";
  document.getElementById("modalSlot").textContent = fmtFull(slot.start) + `  (${tzName()})`;
  document.getElementById("fNote").value = booking?.note || "";
  document.querySelector('input[name="lang"][value="' + (booking?.language || "mandarin") + '"]').checked = true;
  document.querySelector('input[name="lesson"][value="' + (booking?.lessonType === "trial" ? "trial" : "regular60") + '"]').checked = true;
  updatePayNote();
  document.getElementById("modalError").hidden = true;
  document.getElementById("modalSuccess").hidden = true;
  document.getElementById("modalConfirm").hidden = false;
  document.getElementById("modalConfirm").textContent = ui.online ? "Reserve this time" : "Confirm booking";
  const payNoteEl = document.getElementById("payNote");
  if (payNoteEl) payNoteEl.textContent = ui.online
    ? `You'll get payment instructions (PayPal / Alipay+ / Wise tag) right away. Your time is only final once Dora confirms it after checking your payment.`
    : `A 60-minute regular lesson needs payment before it can be confirmed.`;
  modal.dataset.slotId = slot.id;
  modal.hidden = false;
}
function closeModal() { modal.hidden = true; ui.rescheduleId = null; ui.wantResched = null; renderMyBookings(); }
function showError(msg) { const el = document.getElementById("modalError"); el.textContent = msg; el.hidden = false; }
function showSuccess(msg) { const el = document.getElementById("modalSuccess"); el.textContent = msg; el.hidden = false; }
function selectedLesson() {
  const lang = document.querySelector('input[name="lang"]:checked').value;
  const lesson = document.querySelector('input[name="lesson"]:checked').value;
  return { language: lang, lessonType: lesson === "trial" ? "trial" : "regular", duration: lesson === "trial" ? 30 : 60 };
}
function updatePayNote() { document.getElementById("payNote").hidden = selectedLesson().lessonType !== "regular"; }

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalCancel").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.getElementById("fDurationGroup").addEventListener("change", updatePayNote);

document.getElementById("bookingForm").addEventListener("submit", async e => {
  e.preventDefault();
  const slotId = modal.dataset.slotId;
  const slot = ALL_SLOTS.find(s => s.id === slotId);
  if (!slot || slotState(slot) !== "free") { showError("That time is no longer available. Please pick another slot."); return; }
  const note = document.getElementById("fNote").value.trim();
  const sel = selectedLesson();
  document.getElementById("modalError").hidden = true;
  const name = ui.me?.name || "";
  const email = ui.me?.email || "";
  const nativeLang = ui.me?.nativeLang || "English";
  const secondLang = ui.me?.secondLang || "";

  // ---- Online mode (student already verified at the gate) ----
  if (ui.online && !ui.rescheduleId) {
    if (!ui.session || !email) { showGate(); return; }
    const intent = { slotId: slot.id, start: slot.start, ...sel, name, note, nativeLang, secondLang, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone };
    const r = await api("/api/bookings", { method: "POST", body: JSON.stringify(intent) });
    if (!r.ok) { showError(r.data.error || "Could not create booking."); return; }
    await loadRemoteBookings();
    closeModal(); render(); return;
  }

  // ---- Reschedule ----
  if (ui.rescheduleId) {
    if (ui.online) {
      const prev = state.bookings.find(x => x.id === ui.rescheduleId);
      const isConflict = prev && prev.status === "needs_reschedule";
      let r;
      if (isConflict) {
        // payment already made -> reuse it, go straight to awaiting teacher
        r = await api("/api/bookings", { method: "POST", body: JSON.stringify({ slotId: slot.id, start: slot.start, ...sel, name, email, note, nativeLang, secondLang, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, carryOverFrom: ui.rescheduleId }) });
      } else {
        r = await api("/api/bookings/" + ui.rescheduleId + "/reschedule", { method: "POST", body: JSON.stringify({ start: slot.start, slotId: slot.id }) });
      }
      if (!r.ok) { showError(r.data.error || "Could not reschedule."); return; }
      await loadRemoteBookings();
    } else {
      const b = state.bookings.find(x => x.id === ui.rescheduleId);
      if (b) { b.slotId = slot.id; b.start = slot.start; }
      saveState();
    }
    closeModal(); render(); return;
  }

  // ---- Offline demo fallback ----
  const demoEmail = "demo@example.com";
  if (sel.lessonType === "trial" && state.trialUsedEmail && state.trialUsedEmail !== demoEmail) {
    showError("The half-price trial has already been used. Please choose a regular lesson."); return;
  }
  state.bookings.push({ id: `bk_${Date.now()}`, slotId: slot.id, start: slot.start, name: "Demo student", email: demoEmail, ...sel, nativeLang, secondLang, note, status: "confirmed", createdAt: Date.now() });
  if (sel.lessonType === "trial") state.trialUsedEmail = demoEmail;
  saveState(); closeModal(); render();
});

// ---------- actions ----------
async function markPaid(id) {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  const msg = `Before clicking OK, please make sure you have already sent ${payCfg.currency} ${b.lessonType === "trial" ? payCfg.trialPrice : payCfg.regularPrice} via PayPal / Alipay+ / Wise with your booking ID "${id}" in the note.\n\nDora will verify the payment notification in her inbox and confirm your final time by email.`;
  if (!window.confirm(msg)) return;
  const r = await api("/api/bookings/" + id + "/mark-paid", { method: "POST", body: JSON.stringify({ method: "manual" }) });
  if (!r.ok) { window.alert(r.data.error || "Could not record payment"); return; }
  window.alert("Thanks! Dora has been notified and will confirm your final time by email shortly.");
  await loadRemoteBookings(); render();
}
function cancelBooking(id) {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  const hoursUntil = (b.start - Date.now()) / 3600000;
  if (hoursUntil < LOCK_HOURS && !ui.teacher) return;
  if (!window.confirm(`Cancel this lesson on ${fmtFull(b.start)}?`)) return;
  if (ui.online) { api("/api/bookings/" + id + "/cancel", { method: "POST" }).then(loadRemoteBookings).then(render); }
  else { state.bookings = state.bookings.filter(x => x.id !== id); saveState(); render(); }
}
function startReschedule(id) {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  const hoursUntil = (b.start - Date.now()) / 3600000;
  if (hoursUntil < LOCK_HOURS && !ui.teacher) return;
  ui.wantResched = id;
  document.getElementById("calendar").scrollIntoView({ behavior: "smooth", block: "center" });
  document.getElementById("timezoneLabel").textContent = `Pick a new time for ${b.name || "this lesson"} — ${tzName()}`;
}

// ---------- controls ----------
document.getElementById("prevWeek").addEventListener("click", () => { if (ui.week > 0) { ui.week--; renderCalendar(); } });
document.getElementById("nextWeek").addEventListener("click", () => { if ((ui.week + 1) * 7 < DAYS_AHEAD) { ui.week++; renderCalendar(); } });
document.getElementById("thisWeek").addEventListener("click", () => { ui.week = 0; renderCalendar(); });
document.getElementById("timezoneSelect").addEventListener("change", e => { ui.tz = e.target.value; render(); });
document.getElementById("teacherMode").addEventListener("change", e => { ui.teacher = e.target.checked; render(); });
document.getElementById("resetDemo").addEventListener("click", () => {
  if (!window.confirm("Reset all demo bookings?")) return;
  state = { bookings: [], trialUsedEmail: null }; saveState(); render();
});
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("navLinks").classList.toggle("open"));
document.getElementById("year").textContent = new Date().getFullYear();

fillLangSelects();
setGateMode("register");
render();
detectBackend();
