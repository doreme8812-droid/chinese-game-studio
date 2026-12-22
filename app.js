/* Chinese with Dora — interactions.
   Games are self-contained HTML files in ./games/ (copied from chinese-game-studio).
   To add/rename a game, just edit the GAMES array below. */

const GAMES = [
  { file:"bingo.html",            zi:"賓", en:"Bingo",              cn:"賓果",         cat:"vocab",    label:"Vocabulary",    level:"All levels", desc:"Listen and mark words on a bingo grid — great for vocab review." },
  { file:"cantonese-game.html",   zi:"粵", en:"Cantonese class",    cn:"粵語小學堂",    cat:"speaking", label:"Cantonese",     level:"All levels", desc:"Cantonese vocab and phrases with Jyutping, in traditional characters." },
  { file:"exercise.html",          zi:"練", en:"Exercise builder",  cn:"課後練習",      cat:"sentences",label:"Writing",       level:"All levels", desc:"Generate a printable quiz with multiple-choice and fill-in-the-blank." },
  { file:"hanzi-challenge.html",  zi:"字", en:"Hanzi challenge",   cn:"漢字闖關",      cat:"hanzi",    label:"Characters",    level:"HSK 1–2",    desc:"Race through character and word-recognition rounds." },
  { file:"level-test.html",        zi:"測", en:"Level test",         cn:"漢語水平自測",  cat:"test",     label:"Placement",     level:"HSK 1–6",    desc:"Adaptive placement quiz from HSK 1 to HSK 6 with an English report." },
  { file:"listen-choose.html",    zi:"聽", en:"Listen & choose",   cn:"聽音選字",      cat:"speaking", label:"Listening",     level:"All levels", desc:"Hear a word spoken aloud and pick the matching character." },
  { file:"reading-train.html",    zi:"讀", en:"Reading train",     cn:"閱讀火車",      cat:"vocab",    label:"Reading",       level:"HSK 1–3",    desc:"Annotate a passage with pinyin, then read and fill in the blanks." },
  { file:"sentence-scramble.html",zi:"句", en:"Sentence scramble", cn:"語塊重組",      cat:"sentences",label:"Sentences",     level:"HSK 2–4",    desc:"Reorder word tiles to rebuild correct Chinese sentences." },
  { file:"snake.html",             zi:"蛇", en:"Snake",             cn:"貪吃蛇",        cat:"vocab",    label:"Vocabulary",    level:"All levels", desc:"Steer the snake to collect target vocabulary words." },
  { file:"spinner.html",           zi:"轉", en:"Spinner",           cn:"轉盤抽獎",      cat:"vocab",    label:"Class activity",level:"All levels", desc:"Spin the wheel to pick a word, question, or lucky student." },
  { file:"story-cards.html",      zi:"圖", en:"Story cards",       cn:"看圖說話",      cat:"speaking", label:"Speaking",      level:"HSK 1–2",    desc:"Picture prompts to spark speaking practice with key words." },
  { file:"stroke-practice.html",  zi:"筆", en:"Stroke practice",   cn:"漢字筆畫",      cat:"hanzi",    label:"Writing",       level:"HSK 1–2",    desc:"Watch the stroke order, then trace characters in a grid." },
  { file:"train.html",             zi:"車", en:"Sentence train",    cn:"造句小火車",    cat:"sentences",label:"Sentences",     level:"HSK 1–3",    desc:"Build sentences word by word and send your train on its way." },
  { file:"vocab-reading.html",    zi:"詞", en:"Vocab reading",     cn:"詞語閱讀",      cat:"vocab",    label:"Vocabulary",    level:"HSK 1–3",    desc:"Read words aloud with pinyin support and fill-in-the-blank drills." },
  { file:"word-search.html",      zi:"找", en:"Word search",       cn:"中文找字",      cat:"hanzi",    label:"Characters",    level:"HSK 1–3",    desc:"Hunt for hidden Chinese characters in a word-search grid." },
];

function renderGames(filter = "all") {
  const grid = document.getElementById("gameGrid");
  if (!grid) return;
  grid.innerHTML = "";
  GAMES.filter(g => filter === "all" || g.cat === filter).forEach(g => {
    const card = document.createElement("a");
    card.className = "game-card";
    card.href = `games/${g.file}`;
    card.target = "_blank";
    card.rel = "noopener";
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
