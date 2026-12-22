/* ============================================================
   Booking page — interactive DEMO (frontend only)
   ============================================================
   This prototype uses sample data in the browser (localStorage).
   NOTHING talks to Google Calendar or a real database yet.

   Backend handover points are marked with  // [BACKEND]  below:
   - generateSlots()   -> replace with AvailabilityRule + Calendar freebusy
   - slotState() busy  -> replace with real busy blocks from all calendars
   - submitBooking()   -> POST /api/bookings (create Booking(pending), pay, write Calendar)
   - reschedule/cancel -> POST /api/bookings/:id/reschedule|cancel (12h rule re-checked server-side)
   - trial eligibility -> server must dedupe by email + payment fingerprint
   ============================================================ */

const STORE_KEY = "dora_booking_demo_v1";
const TEACHER_TZ = "Asia/Shanghai";       // Dora's timezone
const LOCK_HOURS = 12;                     // 12-hour lock
const HOLD_MINUTES = 30;                   // unpaid hold (matches architecture)
const DAILY_HOURS = [9, 10, 11, 14, 16, 19]; // bookable hours in teacher TZ
const DAYS_AHEAD = 14;

// ---------- demo state ----------
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignore */ }
  return { bookings: [], trialUsedEmail: null };
}
function saveState() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
let state = loadState();

const ui = {
  tz: "local",
  week: 0,
  teacher: false,
  rescheduleId: null,
  wantResched: null,
};

// ---------- slot generation ----------
// [BACKEND] Replace with: read AvailabilityRule, then call Calendar freebusy
// across busyCalendarIds (booking calendar + Preply busy + teacher blocks).
function buildAllSlots() {
  const now = new Date();
  // teacher-local "today" date parts
  const tParts = new Date(now.getTime() + 8 * 3600 * 1000);
  const baseY = tParts.getUTCFullYear(), baseM = tParts.getUTCMonth(), baseD = tParts.getUTCDate();
  const slots = [];
  for (let d = 0; d < DAYS_AHEAD; d++) {
    const day = new Date(Date.UTC(baseY, baseM, baseD + d));
    DAILY_HOURS.forEach((h, idx) => {
      // teacher-local hour h => UTC hour h-8
      const start = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), h - 8, 0, 0);
      slots.push({ id: `${start}`, start, dayIndex: d, slotIndex: idx });
    });
  }
  return slots;
}
const ALL_SLOTS = buildAllSlots();

// deterministic "busy" blocks to imitate Preply / other calendars
function isSampleBusy(slot) {
  const h = (slot.dayIndex * 31 + slot.slotIndex * 17) % 7;
  return h === 0 || h === 4;
}
// a couple of already-booked slots (by other students) for realism
const SAMPLE_BOOKED = new Set(["2-3", "6-1"]);

function slotState(slot) {
  const now = Date.now();
  if (slot.start <= now) return "past";
  const hoursUntil = (slot.start - now) / 3600000;
  const locked = hoursUntil < LOCK_HOURS && !ui.teacher;
  if (locked) return "locked";
  if (state.bookings.some(b => b.slotId === slot.id)) return "mine";
  const key = `${slot.dayIndex}-${slot.slotIndex}`;
  if (SAMPLE_BOOKED.has(key)) return "booked";
  if (isSampleBusy(slot)) return "busy";
  return "free";
}

// ---------- time formatting ----------
function zone() { return ui.tz === "local" ? undefined : ui.tz; }
function fmtDate(ts) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: zone(), weekday: "short", day: "numeric", month: "short" }).format(new Date(ts));
}
function fmtTime(ts) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: zone(), hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(ts));
}
function fmtFull(ts) { return `${fmtDate(ts)} · ${fmtTime(ts)}`; }
function tzName() {
  if (ui.tz === "local") {
    const n = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return `your local time (${n})`;
  }
  return ui.tz.replace(/_/g, " ");
}

// ---------- render calendar ----------
function renderCalendar() {
  const cal = document.getElementById("calendar");
  cal.innerHTML = "";
  const startDay = ui.week * 7;
  const days = ALL_SLOTS.reduce((map, s) => {
    (map[s.dayIndex] = map[s.dayIndex] || { start: s.start, slots: [] }).slots.push(s);
    return map;
  }, {});

  for (let d = startDay; d < startDay + 7; d++) {
    const col = document.createElement("div");
    col.className = "day-col";
    const daySlots = days[d] ? days[d].slots : [];
    const isToday = d === 0;
    const headDate = new Intl.DateTimeFormat("en-GB", { timeZone: zone(), day: "numeric" }).format(new Date(daySlots[0]?.start || Date.now()));
    const headDow = new Intl.DateTimeFormat("en-GB", { timeZone: zone(), weekday: "short" }).format(new Date(daySlots[0]?.start || Date.now()));
    col.innerHTML = `<div class="day-head ${isToday ? "today" : ""}"><span class="dow">${headDow}</span><span class="date">${headDate}</span></div>`;

    if (!daySlots.length) {
      col.innerHTML += `<p class="no-slots">—</p>`;
    } else {
      daySlots.forEach(s => {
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
    }
    cal.appendChild(col);
  }

  document.getElementById("weekLabel").textContent = ui.week === 0 ? "Next 7 days" : ui.week === 1 ? "Week 2" : `Week ${ui.week + 1}`;
  document.getElementById("timezoneLabel").textContent = `Shown in ${tzName()}`;
  document.getElementById("prevWeek").disabled = ui.week <= 0;
}

// ---------- render my bookings ----------
function renderMyBookings() {
  const box = document.getElementById("myBookings");
  const bookings = [...state.bookings].sort((a, b) => a.start - b.start);
  document.getElementById("bookingCount").textContent = bookings.length;
  if (!bookings.length) {
    box.innerHTML = `<p class="empty-state">No bookings yet. Pick a time on the calendar to get started.</p>`;
  } else {
    box.innerHTML = bookings.map(b => {
      const hoursUntil = (b.start - Date.now()) / 3600000;
      const inLock = hoursUntil < LOCK_HOURS;
      const canChange = !inLock || ui.teacher;
      return `<div class="bk-item">
        <div class="bk-top"><span class="bk-type ${b.type === "trial" ? "trial" : ""}">${b.type === "trial" ? "Trial · half price" : "Regular lesson"}</span><span class="bk-meta">${b.name || "Student"}</span></div>
        <div class="bk-when">${fmtFull(b.start)}</div>
        <div class="bk-meta">${fmtTime(b.start)} · ${b.email || ""}</div>
        <div class="bk-actions">
          <button class="bk-btn" data-act="resched" data-id="${b.id}" ${canChange ? "" : "disabled"}>Reschedule</button>
          <button class="bk-btn danger" data-act="cancel" data-id="${b.id}" ${canChange ? "" : "disabled"}>Cancel</button>
        </div>
        ${inLock && !ui.teacher ? `<div class="bk-lock">Locked: inside ${LOCK_HOURS}h. Message Dora to change this lesson.</div>` : ""}
      </div>`;
    }).join("");
    box.querySelectorAll(".bk-btn").forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (btn.dataset.act === "cancel") cancelBooking(id);
      else startReschedule(id);
    }));
  }

  const used = !!state.trialUsedEmail;
  document.getElementById("trialStatus").textContent = used
    ? `Already used by ${state.trialUsedEmail} — one trial per student.`
    : "Eligible — select a slot and choose \"Trial lesson\".";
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
  document.getElementById("fName").value = booking?.name || "";
  document.getElementById("fEmail").value = booking?.email || "";
  document.getElementById("fNote").value = booking?.note || "";
  const trialOpt = document.querySelector('#fType option[value="trial"]');
  const used = !!state.trialUsedEmail;
  trialOpt.disabled = used && (!booking || booking.type !== "trial");
  document.getElementById("fType").value = booking?.type || "regular";
  document.getElementById("modalError").hidden = true;
  modal.dataset.slotId = slot.id;
  modal.hidden = false;
}
function closeModal() { modal.hidden = true; ui.rescheduleId = null; ui.wantResched = null; renderMyBookings(); }

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalCancel").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const slotId = modal.dataset.slotId;
  const slot = ALL_SLOTS.find(s => s.id === slotId);
  // [BACKEND] re-check 12h rule + slot availability server-side here
  if (!slot || slotState(slot) !== "free") {
    showError("That time is no longer available. Please pick another slot.");
    return;
  }
  const name = document.getElementById("fName").value.trim();
  const email = document.getElementById("fEmail").value.trim().toLowerCase();
  const type = document.getElementById("fType").value;
  const note = document.getElementById("fNote").value.trim();

  if (type === "trial" && state.trialUsedEmail && state.trialUsedEmail !== email) {
    showError("The half-price trial has already been used. Please choose a regular lesson.");
    return;
  }
  if (ui.rescheduleId) {
    const b = state.bookings.find(x => x.id === ui.rescheduleId);
    if (b) { b.slotId = slot.id; b.start = slot.start; }
  } else {
    state.bookings.push({ id: `bk_${Date.now()}`, slotId: slot.id, start: slot.start, name, email, type, note, createdAt: Date.now() });
    if (type === "trial") state.trialUsedEmail = email;
  }
  saveState();
  closeModal();
  render();
});
function showError(msg) { const el = document.getElementById("modalError"); el.textContent = msg; el.hidden = false; }

// ---------- booking actions ----------
function cancelBooking(id) {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  const hoursUntil = (b.start - Date.now()) / 3600000;
  if (hoursUntil < LOCK_HOURS && !ui.teacher) return;
  // [BACKEND] POST /api/bookings/:id/cancel ; server re-checks 12h + releases Calendar event
  if (!window.confirm(`Cancel this lesson on ${fmtFull(b.start)}?`)) return;
  state.bookings = state.bookings.filter(x => x.id !== id);
  saveState(); render();
}
function startReschedule(id) {
  const b = state.bookings.find(x => x.id === id);
  if (!b) return;
  const hoursUntil = (b.start - Date.now()) / 3600000;
  if (hoursUntil < LOCK_HOURS && !ui.teacher) return;
  // [BACKEND] same as cancel + create, done atomically server-side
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
render();
