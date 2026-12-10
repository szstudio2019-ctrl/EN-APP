// shared by every page with the left tabs (trophy, shop, ?): help-ruler.css styles it
// The helper ruler (סרגל עזר): a left tab that opens, on hover or tap, a narrow
// tall panel listing every icon of the review with its name and what it means.
// The panel stays open until its ✕; it can be dragged by its top bar.
(function helperRuler() {
  // the tab and the panel: placed right after the '?' of the left tabs
  if (!document.getElementById('rp-ruler-tab')) {
    const help = document.querySelector('.help-btn');
    if (!help) return;
    help.insertAdjacentHTML('afterend', `
      <button class="rp-ruler-tab" id="rp-ruler-tab" type="button" aria-expanded="false" aria-controls="rp-ruler">
        <img src="assets/icons/cue-review-find.webp" alt="">
        <span class="tab-label">סרגל עזר</span>
      </button>
      <aside class="rp-ruler" id="rp-ruler" hidden aria-label="סרגל עזר">
        <div class="rp-ruler__head">
          <b>סרגל עזר</b>
          <span class="rp-ruler__tools">
            <span class="rp-ruler__grip" title="גררו כדי להזיז" aria-hidden="true"><svg viewBox="0 0 16 16"><circle cx="5" cy="3" r="1.5"/><circle cx="11" cy="3" r="1.5"/><circle cx="5" cy="8" r="1.5"/><circle cx="11" cy="8" r="1.5"/><circle cx="5" cy="13" r="1.5"/><circle cx="11" cy="13" r="1.5"/></svg></span>
            <button class="rp-ruler__close" type="button" aria-label="סגירה">✕</button>
          </span>
        </div>
        <ul class="rp-ruler__list"></ul>
      </aside>`);
  }
  const tab = document.getElementById('rp-ruler-tab');
  const panel = document.getElementById('rp-ruler');
  if (!tab || !panel) return;
  // out of the scaled stage, so its place and drag are in plain window pixels
  document.body.appendChild(panel);
  const ITEMS = [
    ['review-find', 'זיהוי', 'האות לבדה: אומרים את שם האות ואת הצליל שלה'],
    ['review-doctor', 'a', 'האות של הרופאה: אָההה'],
    ['review-smiles', 'i', 'אות מחייכת: אִי'],
    ['review-smiles', 'ea', 'אותיות מחייכות: אִי'],
    ['review-smiles', 'ee', 'אותיות מחייכות: אִי'],
    ['sound-shock', 'o', 'האות o: הצליל אוֹ (חולם)'],
    ['sound-slide', 'u', 'האות u: הצליל אָ, כמו במילה cut'],
    ['sound-sheep', 'e', 'האות e: הצליל אֶ, כמו הכבשה שעושה מֶההה'],
    ['sound-cow', 'oo', 'הצליל אוּ, כמו הפרה שעושה מוּוּוּ'],
    ['sound-gamepad', 'ai / ay', 'הצליל אֵיי, כמו במילה play'],
    ['sound-smiley-sad-bandage', 'ou / ow', 'הצליל אַאוּ, כמו כשכואב: ow!'],
    ['sound-shh', 'sh', 'הצליל ש, כמו שששש… שקט'],
    ['sound-chips', 'ch', 'הצליל צ׳, כמו במילה chips'],
    ['review-whistling', 'ph', 'האותיות השורקות: ph נותנות את הצליל פ (f)'],
    ['sound-magic', 'magic e', 'e בסוף המילה עושה קסם: האות לפניה אומרת את השם שלה (bike, bake)'],
    ['review-sounds', 'igh', 'צלילים מיוחדים: igh נותנות את הצליל אַיי, כמו high'],
  ];
  // Step by step: an island's page and its stages show only the sounds learned up
  // to there (how many of ITEMS, which are in course order); on a stage the newest
  // one is marked 'חדש'. Pages not listed (home, review, shop, profile…) show all.
  const UPTO = {
    smiles1: 3, 'smiles1-lesson': 3, smiles2: 4, 'smiles2-lesson': 4, smiles3: 5, 'smiles3-lesson': 5, smiles: 5,
    'single-lesson': 6, 'single-practice': 6, single2: 7, 'single2-lesson': 7, single3: 8, 'single3-lesson': 8, single: 8,
    blending1: 9, 'blending1-lesson': 9, blending2: 10, 'blending2-lesson': 10, blending3: 11, 'blending3-lesson': 11, blending: 11,
    whistling1: 12, 'whistling1-lesson': 12, whistling2: 13, 'whistling2-lesson': 13, whistling3: 14, 'whistling3-lesson': 14, whistling: 14,
    magic1: 15, 'magic1-lesson': 15, magic2: 15, 'magic2-lesson': 15, magic3: 15, 'magic3-lesson': 15, magic: 15,
    sounds1: 16, 'sounds1-lesson': 16, sounds2: 16, 'sounds2-lesson': 16, sounds3: 16, 'sounds3-lesson': 16, sounds: 16,
  };
  // the letters island and the doctor's island: no sounds yet – the ruler holds the ABC song
  // and every letter (a tap says it) instead of the icons
  const ABC_PAGES = ['letters', 'letters-lesson', 'letters-practice', 'vowels-lesson', 'doctor', 'lesson', 'practice',
    'sentences-lesson', 'sentences', 'doctor3-lesson', 'doctor3-practice'];
  const page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '');
  if (ABC_PAGES.includes(page)) {
    panel.classList.add('rp-ruler--abc');
    const list = panel.querySelector('.rp-ruler__list');
    list.outerHTML = `<div class="rp-abc">
        <audio class="rp-abc__song" src="assets/abc-song.mp4" preload="none"></audio>
        <div class="rp-abc__row">
          <button class="rp-abc__play" type="button"><span class="rp-abc__ico" aria-hidden="true"><svg class="rp-abc__i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z"/></svg><svg class="rp-abc__i-pause" viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg></span><span class="rp-abc__label">שיר ה-<span lang="en">ABC</span></span></button>
          <button class="rp-abc__restart" type="button" aria-label="לתחילת השיר"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/></svg></button>
        </div>
        <div class="rp-abc__grid" dir="ltr" lang="en">${'abcdefghijklmnopqrstuvwxyz'.split('').map((l) =>
          `<button class="rp-abc__tile" type="button" data-l="${l}">${l.toUpperCase()}<small>${l}</small></button>`).join('')}</div>
      </div>`;
    const song = panel.querySelector('.rp-abc__song');
    const play = panel.querySelector('.rp-abc__play');
    const sync = () => play.classList.toggle('is-playing', !song.paused);
    song.addEventListener('play', () => {
      // only one song at a time: the page's own ABC song (and any other clip) steps aside
      document.querySelectorAll('audio, video').forEach((m) => { if (m !== song && !m.muted && !m.paused) m.pause(); });
      sync();
    });
    song.addEventListener('pause', sync);
    song.addEventListener('ended', sync);
    play.addEventListener('click', () => (song.paused ? song.play().catch(() => {}) : song.pause()));
    panel.querySelector('.rp-abc__restart').addEventListener('click', () => { song.currentTime = 0; song.play().catch(() => {}); });
    // a tap on a letter says it
    panel.querySelector('.rp-abc__grid').addEventListener('click', (e) => {
      const t = e.target.closest('.rp-abc__tile');
      if (!t || !('speechSynthesis' in window)) return;
      const u = new SpeechSynthesisUtterance(t.dataset.l);
      u.lang = 'en-US';
      u.rate = 0.8;
      const v = speechSynthesis.getVoices().find((x) => /^en-us/i.test(x.lang)) || speechSynthesis.getVoices().find((x) => /^en/i.test(x.lang));
      if (v) u.voice = v;
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
      t.classList.remove('is-tapped'); void t.offsetWidth; t.classList.add('is-tapped');
    });
    panel.querySelector('.rp-ruler__close').addEventListener('click', () => song.pause());
  } else {
    const upto = UPTO[page] || ITEMS.length;
    const isStage = page in UPTO && !/^(smiles|single|blending|whistling|magic|sounds)$/.test(page);
    panel.querySelector('.rp-ruler__list').innerHTML = ITEMS.slice(0, upto).map(([ico, tag, text], k) => {
      const isNew = isStage && k === upto - 1;
      return `
    <li class="rp-ruler__item${isNew ? ' is-new' : ''}">
      <img src="assets/icons/cue-${ico}.webp" alt="">
      <span><b class="rp-ruler__tag" lang="en" dir="ltr">${tag}${isNew ? '<i class="rp-ruler__new" lang="he" dir="rtl">חדש</i>' : ''}</b><span class="rp-ruler__text">${text}</span></span>
    </li>`;
    }).join('');
  }

  let placed = false;
  const open = () => {
    if (!panel.hidden) return;
    panel.hidden = false;
    tab.setAttribute('aria-expanded', 'true');
    if (!placed) {
      // first time: beside the tab, at the top of the left tabs
      const r = tab.getBoundingClientRect();
      panel.style.left = `${Math.round(r.right + 12)}px`;
      panel.style.top = `${Math.max(12, Math.round(window.innerHeight - panel.offsetHeight) / 2)}px`;
      placed = true;
    }
  };
  const close = () => { panel.hidden = true; tab.setAttribute('aria-expanded', 'false'); };
  tab.addEventListener('mouseenter', open);
  tab.addEventListener('click', () => (panel.hidden ? open() : close()));
  panel.querySelector('.rp-ruler__close').addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) close(); });

  // drag by the top bar (mouse and touch); kept inside the window
  const head = panel.querySelector('.rp-ruler__head');
  head.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.rp-ruler__close')) return;
    const startX = e.clientX, startY = e.clientY;
    const left0 = panel.offsetLeft, top0 = panel.offsetTop;
    head.setPointerCapture(e.pointerId);
    panel.classList.add('is-dragging');
    const move = (ev) => {
      const x = Math.min(window.innerWidth - panel.offsetWidth, Math.max(0, left0 + ev.clientX - startX));
      const y = Math.min(window.innerHeight - 40, Math.max(0, top0 + ev.clientY - startY));
      panel.style.left = `${x}px`;
      panel.style.top = `${y}px`;
    };
    const up = () => { panel.classList.remove('is-dragging'); head.removeEventListener('pointermove', move); head.removeEventListener('pointerup', up); };
    head.addEventListener('pointermove', move);
    head.addEventListener('pointerup', up);
  });
})();
