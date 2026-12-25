/* Chinese with Dora — 学生首页交互
   9 款即玩游戏（A 档 6 + B 档 3），全部读取统一 HSK 3.0 / YCT 课标词库
   开玩前统一选级；教师工具库入口见 tools.html（纯中文） */
const GAMES = [
  /* ---- A 档：自主即玩 6 款 ---- */
  { file:"hanzi-challenge.html",   tier:"A", zi:"字", en:"Hanzi Challenge",   cn:"漢字闖關",   cat:"vocab",    label:"Vocabulary", level:"HSK 1–9 · YCT 1–4", desc:"Read the pinyin and meaning, then choose the right Chinese word." },
  { file:"word-search.html",       tier:"A", zi:"找", en:"Word Search",       cn:"中文找字",   cat:"hanzi",    label:"Characters", level:"HSK 1–9 · YCT 1–4", desc:"Hunt for hidden Chinese words in a character grid." },
  { file:"listen-choose.html",     tier:"A", zi:"聽", en:"Listen & Choose",   cn:"聽音選字",   cat:"speaking", label:"Listening",  level:"HSK 1–9 · YCT 1–4", desc:"Hear a word spoken aloud and pick the matching characters." },
  { file:"bingo.html",             tier:"A", zi:"賓", en:"Bingo",             cn:"賓果",      cat:"vocab",    label:"Vocabulary", level:"HSK 1–9 · YCT 1–4", desc:"Listen and mark words on a 4×4 bingo card — four in a row wins." },
  { file:"snake.html",             tier:"A", zi:"蛇", en:"Snake",             cn:"貪吃蛇",     cat:"vocab",    label:"Vocabulary", level:"HSK 1–9 · YCT 1–4", desc:"Steer the snake to catch the target Chinese word." },
  { file:"sentence-scramble.html", tier:"A", zi:"句", en:"Sentence Scramble", cn:"語塊重組",   cat:"sentences",label:"Sentences",  level:"HSK 1–9 · YCT 1–4", desc:"Tap word tiles in order to rebuild a correct Chinese sentence." },
  /* ---- B 档：跟读与书写 3 款 ---- */
  { file:"vocab-reading.html",     tier:"B", zi:"詞", en:"Vocab Reading",     cn:"詞語閱讀",   cat:"vocab",    label:"Vocabulary", level:"HSK 1–9 · YCT 1–4", desc:"Read words aloud with pinyin, then test yourself with a quick quiz." },
  { file:"stroke-practice.html",   tier:"B", zi:"筆", en:"Stroke Practice",   cn:"漢字筆畫",   cat:"hanzi",    label:"Characters", level:"HSK 1–9 · YCT 1–4", desc:"Trace characters in a guided grid with your finger or mouse." },
  { file:"train.html",             tier:"B", zi:"車", en:"Sentence Train",    cn:"造句小火車", cat:"sentences",label:"Sentences",  level:"HSK 1–9 · YCT 1–4", desc:"Fill each sentence with the right word and load the train cars." },
];

function renderGames(filter = "all") {
  const grid = document.getElementById("gameGrid");
  if (!grid) return;
  grid.innerHTML = "";
  GAMES.filter(g => filter === "all" || g.cat === filter).forEach(g => {
    const card = document.createElement("a");
    card.className = "game-card";
    card.href = `play/${g.file}`;
    card.innerHTML = `
      <div class="game-top">
        <div class="game-ico">${g.zi}</div>
        <h3>${g.en}</h3>
      </div>
      <div class="game-cn">${g.cn}</div>
      <p>${g.desc}</p>
      <div class="game-meta">
        <span class="game-label">${g.label}</span>
        <span class="game-level">${g.level}</span>
        <span class="game-play">Play →</span>
      </div>`;
    grid.appendChild(card);
  });
}

function initFilters() {
  const bar = document.getElementById("gameFilters");
  if (!bar) return;
  bar.addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    bar.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderGames(btn.dataset.filter);
  });
}

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");
  if (!toggle || !links) return;
  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => links.classList.remove("open")));
}

document.addEventListener("DOMContentLoaded", () => {
  renderGames();
  initFilters();
  initMenu();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
