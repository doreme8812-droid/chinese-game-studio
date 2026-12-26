/* ============================================================
   Zero-dependency iCalendar (.ics) parser for busy-time sync
   ------------------------------------------------------------
   Reads Google Calendar's private iCal URL, unfolds RFC 5545
   folded lines, parses VEVENTs (DTSTART / DTEND / DURATION /
   TRANSP / STATUS / RRULE / EXDATE) and expands recurring
   events into concrete {start, end} busy intervals (ms) inside
   a requested window. No external packages.
   ============================================================ */
'use strict';

const BJT_OFFSET = 8 * 3600 * 1000; // Asia/Shanghai, no DST

function unfold(text) {
  return String(text || '').replace(/\r\n|\r|\n/g, '\n')
    .split('\n')
    .reduce((out, line) => {
      if (/^[ \t]/.test(line) && out.length) out[out.length - 1] += line.slice(1);
      else out.push(line);
      return out;
    }, []);
}

function parseProp(line) {
  const i = line.indexOf(':');
  if (i < 0) return null;
  const head = line.slice(0, i);
  const value = line.slice(i + 1);
  const [name, ...paramParts] = head.split(';');
  const params = {};
  for (const p of paramParts) {
    const j = p.indexOf('=');
    if (j > 0) params[p.slice(0, j).toUpperCase()] = p.slice(j + 1).replace(/^"|"$/g, '');
  }
  return { name: name.toUpperCase(), params, value: value.trim() };
}

// Convert a zoned wall-clock time to UTC ms using Intl offset iteration (works for any IANA TZID)
function zonedToUtc(y, mo, d, h, mi, s, tz) {
  const guess = Date.UTC(y, mo - 1, d, h, mi, s);
  if (!tz || tz === 'UTC' || tz === 'GMT') return guess;
  try {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
    });
    const parts = p => {
      const o = {};
      for (const x of fmt.formatToParts(new Date(p))) o[x.type] = Number(x.value);
      return o;
    };
    let offset = 0;
    for (let k = 0; k < 3; k++) {
      const q = parts(guess - offset);
      const asUtc = Date.UTC(q.year, q.month - 1, q.day, q.hour === 24 ? 0 : q.hour, q.minute, q.second);
      offset = asUtc - guess;
    }
    return guess - offset;
  } catch (e) {
    return guess - BJT_OFFSET; // unknown TZID -> assume Beijing time
  }
}

function parseDateValue(value, params = {}) {
  // VALUE=DATE: YYYYMMDD (all day)
  const dayOnly = /^(\d{4})(\d{2})(\d{2})$/.exec(value);
  if (dayOnly || params.VALUE === 'DATE') {
    const m = dayOnly || /^(\d{4})(\d{2})(\d{2})/.exec(value);
    if (!m) return null;
    const start = Date.UTC(+m[1], +m[2] - 1, +m[3]) - BJT_OFFSET; // 00:00 Beijing
    return { start, end: start + 24 * 3600 * 1000, allDay: true };
  }
  // DATE-TIME: YYYYMMDDTHHMMSS[Z]
  const m = /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(Z)?$/.exec(value);
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3], h = +m[4], mi = +m[5], s = +m[6];
  const start = m[7] ? Date.UTC(y, mo - 1, d, h, mi, s) : zonedToUtc(y, mo, d, h, mi, s, params.TZID);
  return { start, end: null, allDay: false };
}

function parseDuration(value) {
  const m = /^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(value);
  if (!m) return 0;
  const sign = m[1] === '-' ? -1 : 1;
  return sign * (((+(m[2] || 0)) * 7 + (+(m[3] || 0))) * 86400 + (+(m[4] || 0)) * 3600 + (+(m[5] || 0)) * 60 + (+(m[6] || 0))) * 1000;
}

function parseRRule(value) {
  const out = {};
  for (const part of String(value).split(';')) {
    const [k, v] = part.split('=');
    if (k && v) out[k.toUpperCase()] = v.toUpperCase();
  }
  return out;
}

const DOW_MAP = { SU: 0, MO: 1, TU: 2, WE: 3, TH: 4, FR: 5, SA: 6 };

function expandRRule(rrule, dtstart, fromMs, toMs, exdates) {
  const freq = rrule.FREQ;
  if (!freq) return [];
  const interval = Math.max(1, parseInt(rrule.INTERVAL || '1', 10) || 1);
  const count = rrule.COUNT ? parseInt(rrule.COUNT, 10) : Infinity;
  let until = Infinity;
  if (rrule.UNTIL) {
    const u = parseDateValue(rrule.UNTIL);
    if (u) until = u.start + (u.allDay ? 24 * 3600 * 1000 : 0);
  }
  const byday = rrule.BYDAY ? rrule.BYDAY.split(',').map(d => DOW_MAP[d.slice(-2)]).filter(x => x !== undefined) : null;
  const horizon = Math.min(toMs, until);
  const out = [];
  if (horizon < dtstart) return out;

  // Anchor to dtstart's calendar components in its own timezone business
  const base = new Date(dtstart);
  const exSet = new Set(exdates || []);

  if (freq === 'DAILY') {
    let n = 0;
    for (let t = dtstart; t <= horizon && n < count; t += interval * 86400 * 1000, n++) {
      if (t >= fromMs - 86400 * 1000 && !exSet.has(t)) out.push(t);
    }
  } else if (freq === 'WEEKLY') {
    // Iterate weeks from the dtstart week
    const startDow = base.getUTCDay();
    const weekStart = dtstart - startDow * 86400 * 1000;
    const days = byday || [startDow];
    let n = 0;
    for (let w = 0; w < 400; w++) {
      const ws = weekStart + w * interval * 7 * 86400 * 1000;
      if (ws > horizon) break;
      for (const dow of days) {
        const t = ws + ((dow - startDow + 7) % 7) * 86400 * 1000;
        if (t < dtstart || t > horizon || n >= count) continue;
        if (t >= fromMs - 86400 * 1000 && !exSet.has(t)) out.push(t);
        n++;
      }
    }
  } else if (freq === 'MONTHLY') {
    const bymonthday = rrule.BYMONTHDAY ? parseInt(rrule.BYMONTHDAY.split(',')[0], 10) : base.getUTCDate();
    let n = 0;
    for (let m = 0; m < 240; m++) {
      const d = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + m * interval, 1));
      const t = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), bymonthday, base.getUTCHours(), base.getUTCMinutes(), base.getUTCSeconds());
      if (t > horizon || n >= count) break;
      if (t >= dtstart && t >= fromMs - 86400 * 1000 && !exSet.has(t)) out.push(t);
      n++;
    }
  } else if (freq === 'YEARLY') {
    let n = 0;
    for (let y = 0; y < 40; y++) {
      const d = new Date(Date.UTC(base.getUTCFullYear() + y * interval, base.getUTCMonth(), base.getUTCDate(), base.getUTCHours(), base.getUTCMinutes(), base.getUTCSeconds()));
      const t = d.getTime();
      if (t > horizon || n >= count) break;
      if (t >= dtstart && t >= fromMs - 86400 * 1000 && !exSet.has(t)) out.push(t);
      n++;
    }
  }
  return out.sort((a, b) => a - b);
}

function parseICal(text) {
  const lines = unfold(text);
  const events = [];
  let cur = null;
  for (const line of lines) {
    const p = parseProp(line);
    if (!p) continue;
    if (p.name === 'BEGIN' && p.value.toUpperCase() === 'VEVENT') {
      cur = { exdates: [] };
    } else if (p.name === 'END' && p.value.toUpperCase() === 'VEVENT') {
      if (cur) events.push(cur);
      cur = null;
    } else if (cur) {
      if (p.name === 'DTSTART') cur.dtstart = parseDateValue(p.value, p.params);
      else if (p.name === 'DTEND') cur.dtend = parseDateValue(p.value, p.params);
      else if (p.name === 'DURATION') cur.duration = parseDuration(p.value);
      else if (p.name === 'TRANSP') cur.transp = p.value.toUpperCase();
      else if (p.name === 'STATUS') cur.status = p.value.toUpperCase();
      else if (p.name === 'RRULE') cur.rrule = parseRRule(p.value);
      else if (p.name === 'EXDATE') {
        for (const v of p.value.split(',')) {
          const d = parseDateValue(v, p.params);
          if (d) cur.exdates.push(d.start);
        }
      } else if (p.name === 'RECURRENCE-ID') {
        const d = parseDateValue(p.value, p.params);
        if (d) cur.recurrenceId = d.start;
      }
    }
  }
  return events;
}

function busyIntervals(text, fromMs, toMs) {
  const events = parseICal(text);
  const intervals = [];
  for (const ev of events) {
    if (ev.status === 'CANCELLED' || ev.transp === 'TRANSPARENT') continue;
    if (!ev.dtstart || ev.dtstart.start == null) continue;
    const dur = ev.dtend && ev.dtend.end != null
      ? ev.dtend.end - ev.dtstart.start
      : (ev.duration || (ev.dtstart.allDay ? 24 * 3600 * 1000 : 3600 * 1000));
    if (dur <= 0) continue;
    const starts = ev.rrule
      ? expandRRule(ev.rrule, ev.dtstart.start, fromMs, toMs, ev.exdates)
      : [ev.dtstart.start];
    for (const s of starts) {
      const e = s + dur;
      if (e < fromMs || s > toMs) continue;
      intervals.push({ start: s, end: e });
    }
  }
  intervals.sort((a, b) => a.start - b.start);
  // merge overlaps
  const merged = [];
  for (const iv of intervals) {
    const last = merged[merged.length - 1];
    if (last && iv.start <= last.end) last.end = Math.max(last.end, iv.end);
    else merged.push({ ...iv });
  }
  return merged;
}

module.exports = { unfold, parseICal, busyIntervals, parseDateValue };
