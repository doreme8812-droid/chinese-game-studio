/* ============================================================
   Chinese with Dora — 学生游戏公共内核
   统一课标词库（HSK 3.0 + YCT 1-4） + 开玩前选级 + 发音 + 结算
   零依赖，全部离线可用
   ============================================================ */
(function () {
  const BANK = Array.isArray(window.VOCAB_BANK) ? window.VOCAB_BANK : [];

  const LEVELS = {
    hsk: [
      { lv: 1, name: 'HSK 1', count: 300,  note: 'Beginner · greetings & basics' },
      { lv: 2, name: 'HSK 2', count: 500,  note: 'Elementary · simple conversation' },
      { lv: 3, name: 'HSK 3', count: 1000, note: 'Pre-intermediate · daily topics' },
      { lv: 4, name: 'HSK 4', count: 2000, note: 'Intermediate · independent speech' },
      { lv: 5, name: 'HSK 5', count: 3600, note: 'Upper-intermediate · complex ideas' },
      { lv: 6, name: 'HSK 6', count: 5400, note: 'Advanced · news & formal writing' },
      { lv: 7, name: 'HSK 7–9', count: 11000, note: 'Mastery · full 11,000 words' }
    ],
    yct: [
      { lv: 1, name: 'YCT 1', count: 80,  note: 'Young beginner · 80 words' },
      { lv: 2, name: 'YCT 2', count: 150, note: 'Young elementary · 150 words' },
      { lv: 3, name: 'YCT 3', count: 300, note: 'Young intermediate · 300 words' },
      { lv: 4, name: 'YCT 4', count: 600, note: 'Young advanced · 600 words' }
    ]
  };

  const STANDARDS = {
    hsk: { name: 'HSK 3.0', sub: 'Official HSK 3.0 syllabus · effective 2026 · 11,000 words' },
    yct: { name: 'YCT', sub: 'Official Young Learners syllabus · Levels 1–4 · 600 words' }
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pick(arr, n) { return shuffle(arr).slice(0, n); }

  function pool(std, lv) {
    if (std === 'yct') return BANK.filter(w => w.yct != null && w.yct <= lv);
    return BANK.filter(w => w.hsk != null && w.hsk <= lv);
  }

  function label(std, lv) {
    const l = (LEVELS[std] || []).find(x => x.lv === lv);
    return l ? l.name : std.toUpperCase() + ' ' + lv;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function speak(text) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN'; u.rate = 0.86;
      const vs = window.speechSynthesis.getVoices();
      const v = vs.find(x => /zh[-_]CN/i.test(x.lang)) || vs.find(x => /^zh/i.test(x.lang));
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function getSaved() {
    const q = new URLSearchParams(location.search);
    let std = q.get('s') || localStorage.getItem('dora_play_std') || 'hsk';
    if (std !== 'hsk' && std !== 'yct') std = 'hsk';
    const qLv = parseInt(q.get('l'), 10);
    const savedLv = parseInt(localStorage.getItem('dora_play_lv_' + std), 10);
    let lv = qLv || savedLv || (std === 'hsk' ? 2 : 1);
    const max = std === 'hsk' ? 7 : 4;
    if (lv < 1 || lv > max) lv = 1;
    return { std, lv };
  }

  function save(std, lv) {
    localStorage.setItem('dora_play_std', std);
    localStorage.setItem('dora_play_lv_' + std, String(lv));
  }

  /* ---------- 统一选级页 ---------- */
  function picker(cfg, onStart) {
    const pickerEl = document.getElementById('picker');
    const stageEl = document.getElementById('stage');
    if (!pickerEl) return;
    let { std, lv } = getSaved();

    pickerEl.innerHTML = `
      <div class="picker-wrap">
        <div class="picker-top">
          <a class="back-home" href="../index.html#games">← Back to games</a>
          <a class="pbtn pbtn-ghost pbtn-sm exit-btn" href="../index.html#games">✕ Exit</a>
        </div>
        <div class="picker-head">
          <div class="picker-icon zi" aria-hidden="true">${esc(cfg.icon || '字')}</div>
          <div>
            <p class="picker-eyebrow">Chinese with Dora · Free Practice</p>
            <h1>${esc(cfg.title)}</h1>
            <p class="picker-desc">${esc(cfg.desc || '')}</p>
          </div>
        </div>
        <div class="std-tabs" role="tablist" aria-label="Choose syllabus">
          <button class="std-tab" data-std="hsk"><b>HSK 3.0</b><small>${esc(STANDARDS.hsk.sub)}</small></button>
          <button class="std-tab" data-std="yct"><b>YCT</b><small>${esc(STANDARDS.yct.sub)}</small></button>
        </div>
        <div class="level-grid" id="levelGrid"></div>
        <div class="picker-foot">
          <div class="sel-info" id="selInfo"></div>
          <button class="pbtn pbtn-primary start-btn" id="startBtn">Start game →</button>
        </div>
        <p class="picker-tip">Built on official syllabus word lists · Choose a level to play · No sign-up needed</p>
      </div>`;

    function render() {
      pickerEl.querySelectorAll('.std-tab').forEach(b =>
        b.classList.toggle('active', b.dataset.std === std));
      const grid = document.getElementById('levelGrid');
      grid.innerHTML = LEVELS[std].map(x => `
        <button class="level-card ${x.lv === lv ? 'active' : ''}" data-lv="${x.lv}">
          <span class="lv-tag">${std === 'hsk' ? 'New HSK' : 'Official YCT'}</span>
          <div class="lv-name">${esc(x.name)}</div>
          <div class="lv-count">${x.count.toLocaleString()} words total</div>
          <div class="lv-note">${esc(x.note)}</div>
        </button>`).join('');
      const actual = pool(std, lv).length;
      document.getElementById('selInfo').innerHTML =
        `Selected: <b>${esc(label(std, lv))}</b> · <b>${actual.toLocaleString()}</b> words in this level`;
    }

    pickerEl.addEventListener('click', e => {
      const t = e.target.closest('.std-tab');
      if (t) {
        std = t.dataset.std;
        lv = 1;
        save(std, lv);
        render();
        return;
      }
      const c = e.target.closest('.level-card');
      if (c) {
        lv = parseInt(c.dataset.lv, 10);
        save(std, lv);
        render();
        return;
      }
      if (e.target.closest('#startBtn')) {
        save(std, lv);
        pickerEl.hidden = true;
        stageEl.hidden = false;
        window.scrollTo(0, 0);
        onStart({ std, lv, list: pool(std, lv), label: label(std, lv) });
      }
    });
    render();
  }

  /* ---------- 游戏顶栏 ---------- */
  function hud(cfg, sel) {
    const el = document.getElementById('stage');
    el.innerHTML = `
      <div class="stage-wrap">
        <div class="hud">
          <div class="hud-left">
            <div class="hud-badge zi">${esc(cfg.icon || '字')}</div>
            <div>
              <div class="hud-title">${esc(cfg.title)}</div>
              <div class="hud-sub" id="hudSub">${esc(sel.label)}</div>
            </div>
          </div>
          <div class="hud-right">
            <span class="stat-pill" id="hudScore">★ 0</span>
            <span class="stat-pill accent" id="hudRound">0 / 0</span>
            <button class="pbtn pbtn-ghost pbtn-sm" id="hudBack">Change level</button>
            <button class="pbtn pbtn-soft pbtn-sm" id="hudRestart">Restart</button>
            <a class="pbtn pbtn-ghost pbtn-sm exit-btn" href="../index.html#games">✕ Exit</a>
          </div>
        </div>
        <div id="gameBody"></div>
      </div>`;
    document.getElementById('hudBack').onclick = () => {
      stageEl.hidden = true;
      document.getElementById('picker').hidden = false;
      window.scrollTo(0, 0);
    };
    document.getElementById('hudRestart').onclick = () => {
      const s = getSaved();
      startWith({ std: s.std, lv: s.lv, list: pool(s.std, s.lv), label: label(s.std, s.lv) });
    };
    return {
      body: document.getElementById('gameBody'),
      score: document.getElementById('hudScore'),
      round: document.getElementById('hudRound')
    };
  }

  function result(body, emoji, title, scoreText, desc, onAgain) {
    body.innerHTML = `
      <div class="result">
        <div class="result-emoji">${emoji}</div>
        <h2>${esc(title)}</h2>
        <div class="score-big">${esc(scoreText)}</div>
        <p>${esc(desc)}</p>
        <div class="game-actions">
          <button class="pbtn pbtn-primary" id="resAgain">Play again</button>
          <button class="pbtn pbtn-ghost" id="resLevel">Change level</button>
          <a class="pbtn pbtn-ghost" href="../index.html#games">✕ Exit</a>
        </div>
      </div>`;
    document.getElementById('resAgain').onclick = onAgain;
    document.getElementById('resLevel').onclick = () => {
      document.getElementById('stage').hidden = true;
      document.getElementById('picker').hidden = false;
      window.scrollTo(0, 0);
    };
  }

  let startWith = function () {};
  function boot(cfg, playFn) {
    startWith = function (sel) {
      const h = hud(cfg, sel);
      playFn(h, sel, () => startWith(sel));
    };
    picker(cfg, startWith);
  }

  window.DoraPlay = {
    BANK, LEVELS, STANDARDS, shuffle, pick, pool, label, esc, speak, boot, result
  };
})();
