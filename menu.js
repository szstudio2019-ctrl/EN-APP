// Einat viewing the student site from the admin area (?view=admin, kept for
// the tab): a pink bar on top – "מצב ניהול" – with the way back. The page
// fits below it (the scale scripts read window.innerHeight).
(function () {
  const KEY = 'en-app:admin-view';
  const q = new URLSearchParams(location.search).get('view');
  try {
    if (q === 'admin') sessionStorage.setItem(KEY, '1');
    if (q === 'off') sessionStorage.removeItem(KEY);
    if (sessionStorage.getItem(KEY) !== '1') return;
  } catch (e) { if (q !== 'admin') return; }
  const BAR = 40;
  try { Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => document.documentElement.clientHeight - BAR }); } catch (e) { /* keep */ }
  const css = document.createElement('style');
  css.textContent = `
    .adm-view { position: fixed; top: 0; left: 0; right: 0; z-index: 9999; height: ${BAR}px; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 20px; background: #E33563; color: #fff; font: 600 15px 'Rubik', 'Assistant', sans-serif; direction: rtl; box-shadow: 0 2px 8px rgba(120, 10, 50, .25); }
    .adm-view__txt { display: flex; align-items: center; gap: 8px; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
    .adm-view__txt b { font-weight: 700; }
    .adm-view svg { flex: none; width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .adm-view__back { flex: none; display: inline-flex; align-items: center; gap: 6px; height: 28px; padding: 0 14px; border-radius: 14px; background: #fff; color: #E33563; text-decoration: none; font-size: 14px; font-weight: 600; }
    .adm-view__back { height: 30px; min-width: 30px; padding: 0 6px; gap: 0; overflow: hidden; transition: background .25s ease, color .25s ease, padding .3s ease; }
    .adm-view__back svg { width: 18px; height: 18px; stroke-width: 2.4; }
    .adm-view__label { display: inline-block; max-width: 0; opacity: 0; white-space: nowrap; transition: max-width .3s ease, opacity .2s ease, margin .3s ease; }
    .adm-view__back:hover, .adm-view__back:focus-visible { background: #2A2577; color: #fff; padding: 0 14px 0 12px; }
    .adm-view__back:hover .adm-view__label, .adm-view__back:focus-visible .adm-view__label { max-width: 120px; opacity: 1; margin-left: 8px; }
    html.is-adm-view .viewport { top: ${BAR}px; }
    @media (max-width: 560px) { .adm-view__more { display: none; } }`;
  document.head.appendChild(css);
  document.documentElement.classList.add('is-adm-view');
  const bar = document.createElement('div');
  bar.className = 'adm-view';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'מצב ניהול');
  bar.innerHTML = '<span class="adm-view__txt"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><b>מצב ניהול</b><span class="adm-view__more">· את צופה באתר כמו תלמידה</span></span>'
    + '<a class="adm-view__back" href="admin-content.html" aria-label="חזרה לניהול"><span class="adm-view__label">חזרה לניהול</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg></a>';
  const put = () => { document.body.prepend(bar); window.dispatchEvent(new Event('resize')); };
  if (document.body) put(); else document.addEventListener('DOMContentLoaded', put);
  bar.querySelector('.adm-view__back').addEventListener('click', () => { try { sessionStorage.removeItem(KEY); } catch (e) { /* none */ } });
})();

// Side menu, shared by every page (map and island pages). Needs islands.js.
// - "ראשי" and the logo go to the home page (plain links in the markup)
// - Game worlds / reviews lists: an island with its own page opens that page;
//   any other island moves the map to it (or opens the map at it from
//   another page, via index.html#island-N)
(function () {
  const ISLANDS = window.ISLANDS || [];
  // The learner's saved name and photo (profile page) show on every page
  try {
    const me = JSON.parse(localStorage.getItem('en-app:profile'));
    if (me && me.name) document.querySelectorAll('.user__name, .sidebar__name').forEach((el) => { el.textContent = me.name; });
    if (me && me.photo) document.querySelectorAll('.user__photo').forEach((el) => { el.src = me.photo; });
  } catch (err) { /* nothing saved */ }
  const viewport = document.querySelector('.viewport');
  const sidebar = document.getElementById('sidebar');
  const openBtn = document.getElementById('menu-open');
  let open = false;

  window.SiteMenu = { isOpen: () => open, sync: () => {}, openReviews: () => {} };
  if (!sidebar || !openBtn) return;

  function setMenu(state, byHover) {
    open = state;
    viewport.classList.toggle('menu-open', state);
    document.body.classList.toggle('menu-open', state); // the phone menu sits outside the viewport (mobile.js)
    sidebar.setAttribute('aria-hidden', String(!state));
    openBtn.setAttribute('aria-expanded', String(state));
    if (byHover) return; // opened or closed by the mouse: leave the focus alone
    if (state) sidebar.querySelector('.sidebar__close').focus();
    else openBtn.focus();
  }
  openBtn.addEventListener('click', () => setMenu(true));
  // Desktop and laptop (a real mouse): the menu opens on hover over its button
  // and closes a moment after the mouse leaves both the button and the menu
  let hoverTimer;
  // after the menu is closed on purpose (✕, the backdrop, Esc) the mouse is
  // often right over the menu button: don't let the hover reopen it until the
  // mouse has left the button
  let hoverBlocked = false;
  const blockHover = () => {
    hoverBlocked = true;
    setTimeout(() => { if (!openBtn.matches(':hover')) hoverBlocked = false; }, 400);
  };
  openBtn.addEventListener('pointerleave', () => { hoverBlocked = false; });
  const hoverOpen = (e) => { if (e.pointerType !== 'mouse' || hoverBlocked) return; clearTimeout(hoverTimer); if (!open) setMenu(true, true); };
  const hoverClose = (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(hoverTimer); hoverTimer = setTimeout(() => { if (open) setMenu(false, true); }, 350); };
  openBtn.addEventListener('pointerenter', hoverOpen);
  openBtn.addEventListener('pointerleave', hoverClose);
  sidebar.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') clearTimeout(hoverTimer); });
  sidebar.addEventListener('pointerleave', hoverClose);
  document.getElementById('menu-close').addEventListener('click', (e) => { e.stopPropagation(); blockHover(); setMenu(false); });
  document.getElementById('sidebar-backdrop').addEventListener('click', () => { blockHover(); setMenu(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { blockHover(); setMenu(false); } });

  // Stagger the cascade-in of the menu rows
  sidebar.querySelectorAll('.sb-item').forEach((el, i) => el.style.setProperty('--i', i));

  const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  /* Popup with every review island (from the menu's "חזרות" and the map's
     finale). On the map a review moves the map to it; elsewhere it opens the
     map at that island. */
  const pop = document.createElement('div');
  pop.className = 'reviews-pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-modal', 'true');
  pop.setAttribute('aria-label', 'כל החזרות');
  let reviewNo = 0;
  const cards = ISLANDS.map((island, i) => {
    if (!island.review) return '';
    reviewNo += 1;
    // status circle: done ✓, in progress (pink ring + %), locked (lock)
    const status = island.status || 'locked';
    const pct = island.progress || 0;
    const badge = status === 'done'
      ? '<span class="reviews-pop__no reviews-pop__no--done"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>'
      : status === 'progress'
        ? `<span class="reviews-pop__no reviews-pop__no--progress"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" pathLength="100"/><circle class="fill" cx="50" cy="50" r="42" pathLength="100" style="stroke-dasharray:${pct} 100"/></svg><b>${pct}%</b></span>`
        : `<span class="reviews-pop__no reviews-pop__no--locked">${LOCK}</span>`;
    const label = status === 'done' ? 'הושלם' : status === 'progress' ? `בתהליך, ${pct}%` : 'נעול';
    return `<button class="reviews-pop__row" type="button" data-go="${i}" data-state="${status}" aria-label="חזרה מספר ${reviewNo}, ${label}">
        <span class="reviews-pop__name">אי החזרות <b class="reviews-pop__num">${reviewNo}</b></span>
        <img class="reviews-pop__img" src="assets/${island.img}.webp" alt="">
        ${badge}
        <span class="reviews-pop__range">שיעורים <bdi>${island.review}</bdi></span>
        <span class="reviews-pop__coins"><img src="assets/coin.webp" alt=""><span>צברת <b>${island.earned || 0}</b> מטבעות</span></span>
      </button>`;
  }).join('');
  pop.innerHTML = `
    <div class="reviews-pop__card">
      <button class="reviews-pop__close" type="button" aria-label="סגירה">✕</button>
      <h2 class="reviews-pop__title">כל החזרות</h2>
      <div class="reviews-pop__list">${cards}</div>
    </div>`;
  document.getElementById('stage').appendChild(pop);
  const setPop = (state) => {
    // the reviews now live in the islands map, on its "חזרות" tab (drawer.js)
    if (state && window.SiteMap && window.SiteMap.close) { window.SiteMap.open('reviews'); return; }
    pop.classList.toggle('is-open', state);
    if (state) pop.querySelector('.reviews-pop__close').focus();
  };
  window.SiteMenu.openReviews = () => setPop(true);
  pop.addEventListener('click', (e) => {
    const card = e.target.closest('[data-go]');
    if (card) {
      const i = Number(card.dataset.go);
      setPop(false);
      if (window.journeyGoTo) setTimeout(() => window.journeyGoTo(i), 250);
      else location.href = `index.html#island-${i + 1}`;
      return;
    }
    if (e.target === pop || e.target.closest('.reviews-pop__close')) setPop(false);
  });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pop.classList.contains('is-open')) setPop(false); });

  // Collapsible groups. "חזרות" itself opens the reviews popup; its arrow
  // still opens and closes the list.
  sidebar.querySelectorAll('.sb-link--group').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (btn.nextElementSibling && btn.nextElementSibling.id === 'sb-reviews' && !e.target.closest('.sb-chevron')) {
        setMenu(false);
        setTimeout(() => setPop(true), 300);
        return;
      }
      const group = btn.closest('.sb-group');
      const isOpen = !group.classList.contains('is-open');
      group.classList.toggle('is-open', isOpen);
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });


  // "הסבר על האתר": on the map it reopens the welcome popup; elsewhere the
  // link opens the map with it (index.html?intro)
  const introLink = document.getElementById('sb-intro');
  if (introLink) {
    introLink.addEventListener('click', (e) => {
      if (!window.SiteIntro) return;
      e.preventDefault();
      setMenu(false);
      setTimeout(() => window.SiteIntro.open(), 350);
    });
  }

  // "מצב פוקוס" (under "הסבר על האתר"): the guided tour of tour.js. On the map
  // it starts right away; elsewhere the link opens the map with it (index.html?tour)
  if (introLink && !document.getElementById('sb-tour')) {
    introLink.insertAdjacentHTML('afterend', `
          <a class="sb-link sb-item" href="index.html?tour" id="sb-tour">
            <span>מצב פוקוס</span><img src="assets/icons/help.svg" alt="">
          </a>`);
    document.getElementById('sb-tour').addEventListener('click', (e) => {
      if (!window.SiteTour) return;
      e.preventDefault();
      setMenu(false);
      setTimeout(() => window.SiteTour.open(), 350);
    });
  }

  // "הגרלת המשפטים": closes the menu and opens the trophy's sentence bubble
  const sentenceLink = document.getElementById('sb-sentence');
  if (sentenceLink) {
    sentenceLink.addEventListener('click', (e) => {
      e.preventDefault();
      setMenu(false);
      const trophy = document.querySelector('.trophy');
      if (trophy) setTimeout(() => { if (trophy.getAttribute('aria-expanded') !== 'true') trophy.click(); }, 350);
    });
  }

  // "אזור אישי": highlight the current page and keep its group open there
  document.querySelectorAll('#sb-personal .sb-sublink').forEach((link) => {
    if (link.getAttribute('href') !== location.pathname.split('/').pop()) return;
    link.classList.add('is-current');
    const group = link.closest('.sb-group');
    group.classList.add('is-open');
    group.querySelector('.sb-link--group').setAttribute('aria-expanded', 'true');
  });

  // Island lists
  const onMap = typeof window.journeyGoTo === 'function' || !!document.getElementById('journey');
  const here = location.pathname.split('/').pop();
  const links = [];
  // href (optional): where the item leads – else the island's own page
  const fillList = (containerId, filter, label, href) => {
    const box = document.getElementById(containerId);
    if (!box) return;
    const inner = document.createElement('div');
    inner.className = 'sb-sub__inner';
    let n = 0;
    ISLANDS.forEach((island, i) => {
      if (!filter(island)) return;
      n += 1;
      const link = document.createElement('a');
      link.className = 'sb-sublink';
      link.href = (href && href(island, n)) || island.page || `index.html#island-${i + 1}`;
      const status = island.status === 'done' ? '<span class="sb-sublink__status sb-sublink__status--done">✓ הושלם</span>'
        : island.status === 'progress' ? `<span class="sb-sublink__status">${island.progress || 0}%</span>`
        : `<span class="sb-sublink__status sb-sublink__status--locked" aria-label="נעול">${LOCK}</span>`;
      link.innerHTML = `<span>${label(island, n)}</span>${status}`;
      if (!island.page && !href && onMap) {
        // on the map: fly to the island instead of reloading the page
        link.addEventListener('click', (e) => {
          e.preventDefault();
          setMenu(false);
          setTimeout(() => window.journeyGoTo && window.journeyGoTo(i), 400);
        });
      }
      inner.appendChild(link);
      links.push([link, i]);
    });
    box.appendChild(inner);
  };
  const isReview = (island) => !!island.review;
  const short = (island) => island.name.replace(/^אי (ה)?/, '');
  fillList('sb-worlds', (island) => !isReview(island) && !island.finale,
    (island) => short(island)); // no lesson numbers in the menu
  // each review leads straight to its own practice (its range and pin)
  fillList('sb-reviews', isReview, (island, n) => `חזרה ${n}`,
    (island, n) => `review-practice.html?r=${island.review}&p=${n}`);

  // Highlight the island being viewed (on an island page: that page's island)
  const sync = (current) => links.forEach(([link, i]) => link.classList.toggle('is-current', i === current));
  window.SiteMenu.sync = sync;
  const exactIsland = ISLANDS.findIndex((island) => island.page === here + location.search);
  const pageIsland = exactIsland >= 0 ? exactIsland : ISLANDS.findIndex((island) => (island.page || '').split('?')[0] === here);
  if (pageIsland >= 0) sync(pageIsland);
  // on a review's practice: that review is the current one in the list
  if (here === 'review-practice.html') {
    const p = new URLSearchParams(location.search).get('p');
    links.forEach(([link]) => link.classList.toggle('is-current', !!p && link.href.endsWith(`&p=${p}`)));
  }
})();
