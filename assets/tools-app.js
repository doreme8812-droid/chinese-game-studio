// ---------- 状态 ----------
    // edition: 入口版（simplified 简体版 / traditional 繁体版）
    const LS_KEY = 'gs_edition';
    const params = new URLSearchParams(location.search);
    let edition = params.get('ed') === 'traditional' ? 'traditional'
      : (params.get('ed') === 'simplified' ? 'simplified'
      : (localStorage.getItem(LS_KEY) === 'traditional' ? 'traditional' : 'simplified'));

    const S = {
      purpose: params.get('purpose') || 'all',
      script: params.get('script') || 'all',
      lang: params.get('lang') || 'all',
      roman: params.get('roman') || 'all',
      q: params.get('q') || ''
    };

    const grid = document.getElementById('main');
    const searchEl = document.getElementById('search');

    const txtOf = g => (edition === 'traditional' ? g.hant : g.zh);
    const U = () => UI[edition];

    function langText(g) {
      const Uu = U();
      if (g.langs.length > 1) return Uu.langBoth;
      return g.langs[0] === 'mandarin' ? Uu.langMandarin : Uu.langCantonese;
    }
    const srcOf = g => g.path || ('generators/' + g.file);

    // ---------- 版本基础可见性 ----------
    function editionVisible(g) {
      return edition === 'simplified' ? g.script !== 'traditional' : g.script !== 'simplified';
    }
    function scriptOpts() {
      return edition === 'simplified'
        ? SCRIPT_OPTS.filter(o => o.v !== 'traditional')
        : SCRIPT_OPTS.filter(o => o.v !== 'simplified');
    }

    // ---------- 筛选 ----------
    function matches(g) {
      if (!editionVisible(g)) return false;
      if (S.purpose !== 'all' && g.purpose !== S.purpose) return false;
      if (S.script !== 'all' && g.script !== S.script) return false;
      if (S.lang !== 'all' && !(g.langs || []).includes(S.lang)) return false;
      if (S.roman !== 'all' && !(g.roman || []).includes(S.roman)) return false;
      if (S.q) {
        const t = txtOf(g);
        const hay = (t.title + ' ' + g.en + ' ' + t.desc + ' ' + t.tags.join(' ')).toLowerCase();
        if (!hay.includes(S.q.toLowerCase())) return false;
      }
      return true;
    }

    // ---------- URL（可分享的筛选链接） ----------
    function updateURL() {
      const p = new URLSearchParams();
      p.set('ed', edition);
      if (S.purpose !== 'all') p.set('purpose', S.purpose);
      if (S.script !== 'all') p.set('script', S.script);
      if (S.lang !== 'all') p.set('lang', S.lang);
      if (S.roman !== 'all') p.set('roman', S.roman);
      if (S.q) p.set('q', S.q);
      history.replaceState(null, '', location.pathname + '?' + p.toString());
    }

    // 翡翠青 VI 柔和浅色（用于筛选药丸，与官网统一）
    const CANDY = ['#EAF4F2', '#FFF1E8', '#FDF6DF', '#EDF3FF', '#EAF4F2', '#FFF1E8', '#FDF6DF'];

    function renderFilterRow(elId, opts, cur, key) {
      const el = document.getElementById(elId);
      el.innerHTML = '';
      opts.forEach((o, i) => {
        const b = document.createElement('button');
        b.className = 'chip' + (o.v === cur ? ' active' : '');
        b.textContent = edition === 'traditional' ? o.hant : o.zh;
        if (o.v !== cur) b.style.background = CANDY[i % CANDY.length];
        b.onclick = () => { S[key] = o.v; updateURL(); renderAll(); };
        el.appendChild(b);
      });
    }

    function renderFilters() {
      renderFilterRow('f-purpose', PURPOSES, S.purpose, 'purpose');
      renderFilterRow('f-script', scriptOpts(), S.script, 'script');
      renderFilterRow('f-lang', LANG_OPTS, S.lang, 'lang');
      renderFilterRow('f-roman', ROMAN_OPTS, S.roman, 'roman');
    }

    function hasActiveFilters() {
      return S.purpose !== 'all' || S.script !== 'all' || S.lang !== 'all' || S.roman !== 'all' || !!S.q;
    }

    function cardEl(g) {
      const t = txtOf(g);
      const Uu = U();
      const typeTag = g.purpose === 'generator' ? Uu.typeGen : (g.purpose === 'tool' ? Uu.typeTool : Uu.typeGame);
      const typeCls = g.purpose === 'generator' ? 'type-gen' : (g.purpose === 'tool' ? 'type-tool' : 'type-game');
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div class="card-top" style="--c:${g.accent};">
          <span class="emoji">${g.emoji}</span>
          <span class="type-tag ${typeCls}">${typeTag}</span>
        </div>
        <div class="card-body">
          <div class="card-title">${t.title}<span class="en">${g.en}</span></div>
          <div class="card-desc">${t.desc}</div>
          <div class="tags">
            <span class="tag lang">${langText(g)}</span>
            ${t.tags.map(s => `<span class="tag">${s}</span>`).join('')}
          </div>
        </div>`;
      card.onclick = () => openModal(g);
      return card;
    }

    function cardsGrid(list) {
      const grid = document.createElement('div');
      grid.className = 'grid tight';
      list.forEach(g => grid.appendChild(cardEl(g)));
      return grid;
    }

    function render() {
      const list = GAMES.filter(matches);
      const Uu = U();
      grid.innerHTML = '';
      if (!list.length) {
        grid.innerHTML = '<div class="empty">' + Uu.empty + '</div>';
        return;
      }

      if (hasActiveFilters()) {
        const head = document.createElement('div');
        head.className = 'flat-head';
        head.textContent = Uu.filterResult.replace('%d', list.length);
        grid.appendChild(head);
        grid.appendChild(cardsGrid(list));
        return;
      }

      PHASE_DEFS.forEach(pd => {
        const items = list.filter(g => (PHASES[g.id] || []).includes(pd.v));
        if (!items.length) return;
        const def = edition === 'traditional' ? pd.hant : pd.zh;
        const sec = document.createElement('section');
        sec.className = 'phase phase-' + pd.v;
        sec.style.setProperty('--ph', pd.accent);
        sec.innerHTML = `
          <div class="phase-head">
            <span class="ph-icon">${pd.icon}</span>
            <div>
              <div class="ph-name">${def.name}</div>
              <div class="ph-desc">${def.desc}</div>
            </div>
            <span class="ph-count">${items.length}</span>
          </div>`;
        sec.appendChild(cardsGrid(items));
        grid.appendChild(sec);
      });
    }

    function renderStats() {
      const visible = GAMES.filter(editionVisible);
      document.getElementById('stat-total').textContent = visible.length;
      document.getElementById('stat-gen').textContent = visible.filter(g => g.purpose === 'generator').length;
    }

    function applyI18N() {
      const Uu = U();
      document.title = Uu.siteName + ' · ' + Uu.tagline;
      document.getElementById('ui-heroTitle').innerHTML =
        Uu.heroTitle.replace(/(就能上[课課])$/, '<span class="hl">$1</span>');
      document.getElementById('ui-heroText').textContent = Uu.heroText;
      document.getElementById('ui-statTools').textContent = Uu.statTools;
      document.getElementById('ui-statGen').textContent = Uu.statGen;
      document.getElementById('ui-statLang').textContent = Uu.statLang;
      document.getElementById('ui-edHint').textContent = Uu.edHint;
      document.getElementById('ui-footer').textContent = Uu.footer;
      document.getElementById('lb-purpose').textContent = Uu.labelPurpose;
      document.getElementById('lb-script').textContent = Uu.labelScript;
      document.getElementById('lb-lang').textContent = Uu.labelLang;
      document.getElementById('lb-roman').textContent = Uu.labelRoman;
      document.getElementById('ed-simple').textContent = Uu.edSimple;
      document.getElementById('ed-trad').textContent = Uu.edTraditional;
      document.getElementById('m-open').textContent = Uu.newTab;
      document.getElementById('m-download').textContent = Uu.download;
      document.getElementById('m-close').textContent = Uu.close;
      document.getElementById('copy-link').textContent = Uu.copyLink;
      document.getElementById('ft-label').textContent = Uu.filterToggle;
      searchEl.placeholder = Uu.search;
      document.getElementById('ed-simple').classList.toggle('active', edition === 'simplified');
      document.getElementById('ed-trad').classList.toggle('active', edition === 'traditional');
      document.body.classList.toggle('edition-traditional', edition === 'traditional');
    }

    function renderAll() { applyI18N(); renderFilters(); updateFilterBadge(); render(); renderStats(); }

    // ---------- 版本切换 ----------
    function setEdition(ed) {
      if (edition === ed) return;
      edition = ed;
      localStorage.setItem(LS_KEY, ed);
      S.script = 'all';
      updateURL();
      renderAll();
    }
    document.getElementById('ed-simple').onclick = () => setEdition('simplified');
    document.getElementById('ed-trad').onclick = () => setEdition('traditional');

    // ---------- 弹窗 ----------
    const modal = document.getElementById('modal');
    const frame = document.getElementById('m-frame');
    const frameWrap = document.getElementById('m-frame-wrap');

    function openModal(g) {
      const Uu = U();
      const t = txtOf(g);
      document.getElementById('m-emoji').textContent = g.emoji;
      document.getElementById('m-title').textContent = t.title;
      document.getElementById('m-sub').textContent = g.en + ' · ' + langText(g) + ' · ' +
        (g.purpose === 'generator' ? Uu.subGen : (g.purpose === 'tool' ? Uu.subTool : Uu.subGame));
      frameWrap.className = 'modal-frame-wrap' + (g.layout === 'phone' ? ' phone' : '');
      document.querySelector('.modal-box').classList.toggle('xl', g.purpose === 'tool');
      const src = srcOf(g);
      frame.src = src;
      document.getElementById('m-open').href = src;
      const dlBtn = document.getElementById('m-download');
      if (g.purpose === 'tool') {
        dlBtn.style.display = 'none';
      } else {
        dlBtn.style.display = '';
        dlBtn.href = src;
      }
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function hideHostBadge(doc) {
      try {
        if (!doc) return;
        const sel = [
          'a[href*="netlify" i]',
          '[id*="netlify" i]',
          '[class*="netlify" i]',
          'iframe[src*="netlify" i]',
          '[data-netlify]'
        ].join(',');
        doc.querySelectorAll(sel).forEach(el => {
          const box = el.closest('div, aside, footer') || el;
          // 只隐藏小型角标容器，避免误伤整页内容
          if (box === doc.body || (box.parentElement === doc.body && box.textContent.length > 120)) {
            el.style.display = 'none';
          } else {
            box.style.setProperty('display', 'none', 'important');
          }
        });
        // 兜底：含 "Powered by Netlify" 文案的角标
        const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
        let n;
        while ((n = walker.nextNode())) {
          if (/powered by\s*netlify/i.test(n.nodeValue)) {
            const host = n.parentElement;
            if (host) (host.closest('div, aside, footer') || host).style.setProperty('display', 'none', 'important');
          }
        }
      } catch (e) { }
    }
    hideHostBadge(document);
    frame.addEventListener('load', () => {
      hideHostBadge(frame.contentDocument);
      // Netlify 角标常为异步注入，延迟再清一次
      setTimeout(() => hideHostBadge(frame.contentDocument), 400);
    });

    function closeModal() {
      modal.classList.remove('open');
      frame.src = 'about:blank';
      document.body.style.overflow = '';
    }
    document.getElementById('m-close').onclick = closeModal;
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    // ---------- 搜索 ----------
    searchEl.addEventListener('input', e => { S.q = e.target.value.trim(); updateURL(); render(); });

    // ---------- 复制分享链接 ----------
    document.getElementById('copy-link').onclick = function () {
      const Uu = U();
      const url = location.href;
      const done = () => {
        this.textContent = Uu.copied;
        setTimeout(() => { this.textContent = Uu.copyLink; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, () => fallbackCopy(url, done));
      } else {
        fallbackCopy(url, done);
      }
    };
    function fallbackCopy(text, cb) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); cb(); } catch (e) { prompt('请手动复制此链接：', text); }
      document.body.removeChild(ta);
    }

    // ---------- 筛选折叠 ----------
    const ftBtn = document.getElementById('filterToggle');
    const ftPanel = document.getElementById('filtersPanel');
    const ftBadge = document.getElementById('filterBadge');
    const ftCar = document.getElementById('ft-car');
    function activeFilterCount() {
      let n = 0;
      if (S.purpose !== 'all') n++;
      if (S.script !== 'all') n++;
      if (S.lang !== 'all') n++;
      if (S.roman !== 'all') n++;
      return n;
    }
    function updateFilterBadge() {
      const n = activeFilterCount();
      if (n > 0) { ftBadge.hidden = false; ftBadge.textContent = n; }
      else { ftBadge.hidden = true; }
    }
    function setFilterOpen(open) {
      ftPanel.hidden = !open;
      ftBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      ftCar.textContent = open ? '▴' : '▾';
      ftBtn.classList.toggle('open', open);
    }
    ftBtn.addEventListener('click', e => {
      e.stopPropagation();
      setFilterOpen(ftPanel.hidden);
    });
    document.addEventListener('click', e => {
      if (!ftPanel.hidden && !document.querySelector('.filters-wrap').contains(e.target)) setFilterOpen(false);
    });

    // ---------- 启动 ----------
    searchEl.value = S.q;
    updateURL();
    renderAll();
    if (activeFilterCount() > 0) setFilterOpen(true);
