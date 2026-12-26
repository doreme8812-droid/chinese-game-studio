/* ============================================================
   Learning needs — 学生订课后填写的学习需求问卷
   在线存到 /api/learning-needs（与订课邮箱关联），离线降级 localStorage
   ============================================================ */

const STORE_KEY = "dora_learning_needs_v1";
const TOP_LANGS = ["English", "Cantonese (Chinese)", "Mandarin (Chinese)"];
const OTHER_LANGS = ["Arabic", "French", "German", "Italian", "Japanese", "Korean", "Portuguese", "Russian", "Spanish", "Thai", "Vietnamese", "Other"];
const LANGUAGES = [...TOP_LANGS, ...OTHER_LANGS.filter(x => !TOP_LANGS.includes(x)).sort((a, b) => a.localeCompare(b))];

const $ = id => document.getElementById(id);
const session = () => localStorage.getItem("dora_session") || "";

let online = false;
let existing = null;

function fillNative() {
  const sel = $("lnNative");
  sel.innerHTML = LANGUAGES.map(l => `<option value="${l}">${l}</option>`).join("");
}

function tzLabel() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Local time";
  const off = -new Date().getTimezoneOffset();
  const sign = off >= 0 ? "+" : "-";
  const hh = String(Math.floor(Math.abs(off) / 60)).padStart(2, "0");
  const mm = String(Math.abs(off) % 60).padStart(2, "0");
  $("lnTzLabel").textContent = `· ${tz} GMT ${sign}${hh}:${mm} (Student timezone)`;
}

function esc(s) { return String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

async function api(path, opts = {}) {
  const headers = Object.assign({ "Content-Type": "application/json" }, opts.headers || {});
  const t = session();
  if (t) headers.Authorization = "Bearer " + t;
  const r = await fetch(path, Object.assign({}, opts, { headers, cache: "no-store" }));
  let data = {};
  try { data = await r.json(); } catch (e) {}
  return { ok: r.ok, status: r.status, data };
}

/* ---------- chip groups ---------- */
function groupValues(field) {
  const g = document.querySelector(`.ln-chips[data-field="${field}"]`);
  if (!g) return [];
  return [...g.querySelectorAll(".ln-chip.on")].map(b => b.dataset.value);
}
function setGroup(field, values) {
  const g = document.querySelector(`.ln-chips[data-field="${field}"]`);
  if (!g) return;
  const arr = Array.isArray(values) ? values : (values ? [values] : []);
  g.querySelectorAll(".ln-chip").forEach(b => b.classList.toggle("on", arr.includes(b.dataset.value)));
}
function bindChips() {
  document.querySelectorAll(".ln-chips").forEach(g => {
    const mode = g.dataset.mode;
    g.addEventListener("click", e => {
      const btn = e.target.closest(".ln-chip");
      if (!btn || !g.contains(btn)) return;
      if (mode === "single") {
        g.querySelectorAll(".ln-chip").forEach(b => b.classList.remove("on"));
        btn.classList.add("on");
      } else {
        btn.classList.toggle("on");
      }
      if (g.dataset.field === "language") syncLanguageLabels();
    });
  });
}
function syncLanguageLabels() {
  const lang = groupValues("language")[0] || "Mandarin";
  const name = lang === "Both" ? "Mandarin & Cantonese" : lang;
  $("lnGoalLabel").innerHTML = `My ${esc(name)} goal`;
  $("lnLevelLabel").innerHTML = `My current ${esc(name)} level <small>· Self-assessed</small>`;
}

function collect() {
  const lessons = parseInt($("lnLessons").value, 10);
  return {
    name: $("lnName").value.trim(),
    email: $("lnEmail").value.trim().toLowerCase(),
    language: groupValues("language")[0] || "",
    goal: groupValues("goal")[0] || "",
    lessonsPerMonth: Number.isFinite(lessons) ? lessons : 2,
    focus: groupValues("focus"),
    level: groupValues("level")[0] || "",
    days: groupValues("days"),
    times: groupValues("times"),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "",
    nativeLang: $("lnNative").value,
    interests: groupValues("interests"),
    notes: $("lnNotes").value.trim()
  };
}

function apply(data) {
  if (!data) return;
  if (data.name) $("lnName").value = data.name;
  if (data.email) $("lnEmail").value = data.email;
  if (data.lessonsPerMonth) $("lnLessons").value = data.lessonsPerMonth;
  if (data.nativeLang && LANGUAGES.includes(data.nativeLang)) $("lnNative").value = data.nativeLang;
  if (data.notes) $("lnNotes").value = data.notes;
  setGroup("language", data.language);
  setGroup("goal", data.goal);
  setGroup("focus", data.focus);
  setGroup("level", data.level);
  setGroup("days", data.days);
  setGroup("times", data.times);
  setGroup("interests", data.interests);
  syncLanguageLabels();
}

function showError(msg) {
  const el = $("lnError");
  el.textContent = msg;
  el.hidden = false;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}
function clearError() { $("lnError").hidden = true; }

function localLoad() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { return null; }
}

/* ---------- init ---------- */
async function init() {
  fillNative();
  tzLabel();
  bindChips();
  syncLanguageLabels();
  $("year").textContent = new Date().getFullYear();

  // menu toggle (shared with site header)
  const mt = $("menuToggle");
  if (mt) mt.addEventListener("click", () => $("navLinks").classList.toggle("open"));

  // probe backend
  try {
    const h = await fetch("/api/health", { cache: "no-store" });
    online = h.ok;
  } catch (e) { online = false; }

  let me = null;
  if (online && session()) {
    const r = await api("/api/auth/me");
    if (r.ok && r.data.user) me = r.data.user;
  }

  if (online && session()) {
    const r = await api("/api/learning-needs");
    if (r.ok && r.data.needs) existing = r.data.needs;
  } else {
    existing = localLoad();
  }

  if (existing) apply(existing);
  if (me) {
    if (!existing || !existing.name) $("lnName").value = me.name || "";
    if (!existing || !existing.email) $("lnEmail").value = me.email || "";
    if (!existing || !existing.nativeLang) {
      if (LANGUAGES.includes(me.nativeLang)) $("lnNative").value = me.nativeLang;
    }
    $("lnEmailHint").textContent = "Signed in as " + me.email + ". Your answers are saved to this account.";
  } else if (!online) {
    $("lnEmailHint").textContent = "Offline preview: your answers are saved in this browser only.";
  }
}

/* ---------- submit ---------- */
$("lnForm").addEventListener("submit", async e => {
  e.preventDefault();
  clearError();
  const data = collect();
  if (!data.name) { showError("Please enter your name."); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { showError("Please enter a valid email address."); return; }
  if (data.lessonsPerMonth < 1 || data.lessonsPerMonth > 60) { showError("Please enter a number of lessons between 1 and 60."); return; }
  if (!data.language) { showError("Please choose the language you'd like to learn."); return; }

  $("lnSubmit").disabled = true;
  $("lnSaving").hidden = false;
  try {
    if (online) {
      const r = await api("/api/learning-needs", { method: "POST", body: JSON.stringify(data) });
      if (!r.ok) throw new Error(r.data.error || "Could not save your answers.");
    } else {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    }
    existing = data;
    $("lnForm").hidden = true;
    $("lnDone").hidden = false;
    $("lnDoneMsg").textContent = online
      ? "Dora has your learning needs and will use them to plan your lessons. See you in class!"
      : "Your answers are saved in this browser. Once online, Dora will receive them after you book.";
  } catch (err) {
    showError(err.message || "Could not save. Please try again.");
  } finally {
    $("lnSubmit").disabled = false;
    $("lnSaving").hidden = true;
  }
});

$("lnEditBtn").addEventListener("click", () => {
  $("lnDone").hidden = true;
  $("lnForm").hidden = false;
  $("lnForm").scrollIntoView({ behavior: "smooth", block: "start" });
});

init();
