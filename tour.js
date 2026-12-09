// Focus mode (מצב פוקוס): a guided tour of the home page. The screen darkens
// and one part at a time is lit, with a bubble saying what it is and
// "הבא" / "הקודם" / "דלגו". Starts by itself once, after the welcome popup
// closes; the '?' tab opens it again, and ?tour in the address forces it.
// Parts that aren't on the page (or aren't shown) are skipped.
(function () {
  const KEY = 'en-app:tour-done';
  const STEPS = [
    { sel: '.island.is-playing, .island', title: 'האי שלכם', text: 'כל אי הוא עולם של צליל אחר. לחיצה על האי נכנסת אליו, לשיעורים ולתרגולים שבו.' },
    { sel: '.island-about', title: 'מה לומדים באי', text: 'כאן כתוב מה נלמד באי הזה, כמה הוא הושלם, והכפתור שנכנס אליו.' },
    { sel: '.journey-ticks', title: 'המסלול', text: 'כל קו הוא אי במסלול. הקו הארוך והוורוד הוא האי שמולכם. גללו כדי לעבור בין האיים.' },
    { sel: '.stat--chest', title: 'חזרות', text: 'כמה איי חזרה עברתם. בחזרות צוברים הרבה מטבעות בתיבות האוצר.' },
    { sel: '.stat--coins, .m-bar__btn--coin', title: 'המטבעות שלכם', text: 'על כל שיעור ותרגול מקבלים מטבעות. איתם קונים אותיות בחנות.' },
    { sel: '.stat--shop', title: 'האותיות שקניתם', text: 'כמה כרטיסיות של אותיות יש לכם מחנות האותיות.' },
    { sel: '.worlds-tab, .m-bar__btn:nth-child(1)', title: 'מפת האיים', text: 'פותח את כל האיים במפה אחת, כדי לקפוץ ישר לאי שרוצים.' },
    { sel: '.trophy, .m-bar__btn:nth-child(2)', title: 'המשפט המנצח שלי', text: 'המערכת הגרילה לכם משפט סודי. כל אות שתקנו מגלה עוד חלק ממנו.' },
    { sel: '.cart, .m-bar__btn:nth-child(3)', title: 'חנות האותיות', text: 'כאן קונים כרטיסיות של אותיות במטבעות שצברתם.' },
    { sel: '.rp-ruler-tab', title: 'סרגל עזר', text: 'כל הסמלים של השיעורים ומה כל אחד אומר. אפשר לפתוח אותו בכל עמוד.' },
    { sel: '.user, .m-top__user', title: 'האזור האישי', text: 'הפרופיל שלכם: הדמות, ההתקדמות ומה שצברתם.' },
    { sel: '.music-btn', title: 'מוזיקה', text: 'מדליקים ומכבים את מוזיקת הרקע.' },
    { sel: '.menu-btn, .m-top__menu', title: 'התפריט', text: 'כל האיים, השיעורים והתרגולים, וגם "הסבר על האתר" ו"מצב פוקוס".' },
  ];

  const shown = (el) => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (!(r.width > 4 && r.height > 4 && cs.visibility !== 'hidden' && cs.display !== 'none' && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth)) return false;
    // faded out (the islands behind the one in front)
    for (let p = el, k = 0; p && k < 4; p = p.parentElement, k += 1) if (+getComputedStyle(p).opacity < 0.2) return false;
    return true;
  };
  // a list of selectors is tried in order: the first that is shown wins
  const find = (sel) => { for (const one of sel.split(',')) { const el = [...document.querySelectorAll(one.trim())].find(shown); if (el) return el; } return null; };

  let root, hole, tip, steps = [], index = 0;

  function build() {
    root = document.createElement('div');
    root.className = 'tour';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'מצב פוקוס – סיור באתר');
    root.innerHTML = `
      <div class="tour__hole"></div>
      <div class="tour__tip" tabindex="-1">
        <button class="tour__skip" type="button">דלגו</button>
        <p class="tour__count"></p>
        <h3 class="tour__title"></h3>
        <p class="tour__text"></p>
        <div class="tour__btns">
          <button class="tour__back" type="button"><svg viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6"/></svg><span>הקודם</span></button>
          <button class="tour__next" type="button"><span>הבא</span><svg viewBox="0 0 10 16" aria-hidden="true"><path d="M8 2L2 8l6 6"/></svg></button>
        </div>
      </div>`;
    document.body.appendChild(root);
    hole = root.querySelector('.tour__hole');
    tip = root.querySelector('.tour__tip');
    root.querySelector('.tour__skip').addEventListener('click', close);
    root.querySelector('.tour__back').addEventListener('click', () => go(index - 1));
    root.querySelector('.tour__next').addEventListener('click', () => (index < steps.length - 1 ? go(index + 1) : close()));
    // a click on the dark part does nothing; the lit part stays out of reach until the tour ends
    root.addEventListener('click', (e) => e.stopPropagation());
  }

  function place() {
    const step = steps[index];
    if (!step) return;
    const el = find(step.sel) || step.el;
    step.el = el;
    const r = el.getBoundingClientRect();
    const pad = 10;
    const box = { x: r.left - pad, y: r.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 };
    Object.assign(hole.style, { left: `${box.x}px`, top: `${box.y}px`, width: `${box.w}px`, height: `${box.h}px` });
    // the bubble: beside the part, on the side with the most room
    const tw = tip.offsetWidth, th = tip.offsetHeight, gap = 18;
    const room = { left: box.x, right: innerWidth - box.x - box.w, below: innerHeight - box.y - box.h, above: box.y };
    let x, y, side;
    if (room.right >= tw + gap) { side = 'right'; x = box.x + box.w + gap; y = box.y + box.h / 2 - th / 2; }
    else if (room.left >= tw + gap) { side = 'left'; x = box.x - tw - gap; y = box.y + box.h / 2 - th / 2; }
    else if (room.below >= th + gap) { side = 'below'; x = box.x + box.w / 2 - tw / 2; y = box.y + box.h + gap; }
    else { side = 'above'; x = box.x + box.w / 2 - tw / 2; y = box.y - th - gap; }
    x = Math.max(12, Math.min(innerWidth - tw - 12, x));
    y = Math.max(12, Math.min(innerHeight - th - 12, y));
    tip.dataset.side = side;
    Object.assign(tip.style, { left: `${x}px`, top: `${y}px` });
  }

  function go(i) {
    index = Math.max(0, Math.min(steps.length - 1, i));
    const step = steps[index];
    root.querySelector('.tour__count').textContent = `${index + 1} / ${steps.length}`;
    root.querySelector('.tour__title').textContent = step.title;
    root.querySelector('.tour__text').textContent = step.text;
    root.querySelector('.tour__back').hidden = index === 0;
    root.querySelector('.tour__next span').textContent = index === steps.length - 1 ? 'סיימתי' : 'הבא';
    place();
    tip.focus({ preventScroll: true });
  }

  function open() {
    steps = STEPS.map((s) => ({ ...s, el: find(s.sel) })).filter((s) => s.el);
    if (!steps.length) return;
    if (!root) build();
    root.hidden = false;
    document.documentElement.classList.add('is-touring');
    go(0);
  }

  function close() {
    if (!root || root.hidden) return;
    root.hidden = true;
    document.documentElement.classList.remove('is-touring');
    try { localStorage.setItem(KEY, '1'); } catch (err) { /* storage blocked */ }
  }

  addEventListener('resize', () => { if (root && !root.hidden) place(); });
  addEventListener('keydown', (e) => {
    if (!root || root.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') root.querySelector('.tour__next').click();
    else if (e.key === 'ArrowRight' && index > 0) go(index - 1);
  });

  // the '?' tab (and the menu's "מצב פוקוס") open it
  document.addEventListener('click', (e) => {
    if (e.target.closest('.help-btn, [data-tour-open]')) { e.preventDefault(); open(); }
  });
  window.SiteTour = { open, close };

  // by itself once (?tour forces it): after the loader, and after the welcome
  // popup, which opens on every visit, has been closed
  let done = false;
  try { done = localStorage.getItem(KEY) === '1'; } catch (err) { /* storage blocked */ }
  if (done && !new URLSearchParams(location.search).has('tour')) return;
  const intro = document.getElementById('intro');
  // the home page's loader ends with body.is-ready (the islands are in place by then)
  const hasLoader = !!document.getElementById('loader');
  const free = () => (hasLoader ? document.body.classList.contains('is-ready') : !document.body.classList.contains('is-loading')) && (!intro || intro.hidden);
  const start = () => {
    let timer;
    const check = () => {
      clearTimeout(timer);
      // the popup opens about half a second after the loader: wait a little longer
      timer = setTimeout(() => { if (free()) { watch.disconnect(); open(); } }, 1500);
    };
    const watch = new MutationObserver(check);
    watch.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    if (intro) watch.observe(intro, { attributes: true, attributeFilter: ['hidden'] });
    check();
  };
  if (document.readyState === 'complete') start(); else addEventListener('load', start, { once: true });
}());
