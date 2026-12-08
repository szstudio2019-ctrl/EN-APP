// Review 5 ("כל החזרות"): every topic learned so far, on the practice page's
// card deck. Top row = the topics (icon + name + how many items); under it
// the letters / sounds of the chosen topic with a short explanation; the cards
// hold that sound's words (the dashes and the count show how many there are).
// Tapping the word says it; "הקלט" records the learner, "בדיקה" plays it back.
(function () {
  // icons for a done stage: a check, and round arrows (practise again)
  const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  const PLAY_ICON = '<svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5z"/></svg>';
  const AGAIN_ICON = '<svg viewBox="0 0 24 24"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 21v-5h-5"/></svg>';
  // the consonant rows of the course's table (Einat's sheet)
  const C = ['b', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'q', 'r', 's', 't', 'v', 'w', 'y', 'z'];
  const withC = (end) => C.map((c) => c + end);
  // a word that is written two ways (bai/bay) is said by its second spelling
  const pair = (a, b) => C.map((c) => ({ show: `${c}${a}/${c}${b}`, say: `${c}${b}` }));

  // Version 2: the right side is the reviews themselves (חזרה 1–5), each one
  // the islands learned since the last review. A review's stages (the chips
  // on top) are the rows of the course's table: one consonant with its
  // vowels, read left to right (b → ba → bi → bea → bee). Review 1 holds the
  // rows of the whole table (b … z). Each card shows, beside it, the icon of
  // the island its sound comes from (the letter alone: the magnifier).
  const ROWS = C;
  // a stage per row: the letter, then the letter with each sound
  // sound = { v: 'a' | ['ai', 'ay'], ico: an icon in assets/icons, tag: its name }
  const rowsOf = (sounds, text, rows = ROWS) => rows.map((c) => ({
    label: c,
    text: text(c),
    words: sounds.map(({ v, ico, tag }) => (Array.isArray(v)
      ? { show: `${c}${v[0]}/${c}${v[1]}`, say: `${c}${v[1]}`, ico, tag, c }
      : { show: c + v, say: c + v, ico, tag, c })),
  }));
  const S = (v, ico, tag) => ({ v, ico, tag });
  // each review's own sounds (review 1: the letter alone, a, i, ea, ee; 2: o, u, e; 3: oo, ai/ay, ou/ow)
  const PAIR_ICO = { ch: 'sound-chips', sh: 'sound-shh' };
  const REVIEW3 = [S('oo', 'sound-cow', 'oo'), S(['ai', 'ay'], 'sound-gamepad', 'ai/ay'), S(['ou', 'ow'], 'sound-smiley-sad-bandage', 'ou/ow')];
  const REVIEW2 = [S('o', 'sound-shock', 'o'), S('u', 'sound-slide', 'u'), S('e', 'sound-sheep', 'e')];
  const REVIEW1 = [S('', 'review-find', 'זיהוי'), S('a', 'review-doctor', 'a'), S('i', 'review-smiles', 'i'), S('ea', 'review-smiles', 'ea'), S('ee', 'review-smiles', 'ee')];
  // the sheet's last three columns (igh, i-e, a-e) for review 5, row by row
  const LAST3 = {
    b: ['bigh', 'bike', 'bake'], d: ['digh', 'dice', 'dave'], f: ['figh', 'fine', 'fake'], g: ['gigh', '', 'gate'],
    h: ['high', 'hive', 'hate'], j: ['jigh', '', 'jade'], k: ['knight', 'kite', 'kate'], l: ['light', 'like', 'late'],
    m: ['might', 'mile', 'make'], n: ['night', 'nice', 'name'], p: ['pigh', 'pipe', 'page'], q: ['', '', ''],
    r: ['right', 'ride', 'rate'], s: ['sight', 'side', 'safe'], t: ['tight', 'tide', 'take'], v: ['vight', 'vane', 'vine'],
    w: ['wight', 'wave', 'wine'], y: ['yight', '', ''], z: ['zight', '', ''],
    ch: ['chight', 'chase', 'chime'], sh: ['shight', 'shame', 'shine'], ph: ['phight', 'phase', ''],
  };
  const TOPICS = [
    { name: 'חזרה 1', islands: 'זיהוי · הרופא/ה · המחייכות', pic: 'review-infinity',
      subs: rowsOf(REVIEW1, () => '') },
    // review 2 (Einat's table): the rows b … m only – each the letter, review 1's sounds
    // (a, i, ea, ee), then its own (o, u, e)
    { name: 'חזרה 2', islands: 'האותיות הבודדות', pic: 'review-infinity',
      subs: rowsOf([...REVIEW1, ...REVIEW2], () => '').slice(0, C.indexOf('m') + 1) },
    { name: 'חזרה 3', islands: 'צירופי האותיות', pic: 'review-infinity',
      // review 3 (Einat's table): the rows n … z – each the whole row: the letter, a, i, ea, ee,
      // o, u, e, then oo, ai/ay, ou/ow
      subs: rowsOf([...REVIEW1, ...REVIEW2, ...REVIEW3],
        () => '').slice(C.indexOf('n')) },
    // review 4 (Einat's table): only its last two rows, ch and sh – each the whole row like the
    // others (the pair alone, cha, chi, chea, chee, cho, chu, che, choo, chai/chay, chou/chow)
    { name: 'חזרה 4', islands: 'האותיות השורקות', pic: 'review-infinity', ico: 'review-whistling',
      subs: rowsOf([S('', 'review-whistling', 'שורקות'), ...REVIEW1.slice(1), ...REVIEW2, ...REVIEW3], () => '', ['ch', 'sh'])
        .map((row) => { row.words[0].ico = PAIR_ICO[row.label]; return row; }) },
    // review 5 (Einat's table): everything – every row (b … z, then ch, sh, ph), each the
    // whole row, then the sheet's last three columns (igh, i-e, a-e; its empty cells left out)
    { name: 'חזרה 5', islands: 'צלילים מיוחדים', pic: 'review-infinity', ico: 'review-sounds',
      subs: rowsOf([...REVIEW1, ...REVIEW2, ...REVIEW3], () => '', [...C, 'ch', 'sh', 'ph']).map((row) => {
        if (['ch', 'sh', 'ph'].includes(row.label)) row.words[0].ico = PAIR_ICO[row.label] || 'review-whistling';
        // igh: the special sounds; i-e and a-e (bike, bake): the magic e – the magic island
        (LAST3[row.label] || []).forEach((w, k) => { if (w) row.words.push(k ? { show: w, say: w, ico: 'sound-magic', tag: 'magic e', c: row.label } : { show: w, say: w, ico: 'review-sounds', tag: 'מיוחדים', c: row.label }); });
        return row;
      }) },
  ];
  // every word as { show, say }
  TOPICS.forEach((t) => t.subs.forEach((s) => {
    s.words = s.words.map((w) => (typeof w === 'string' ? { show: w, say: w, ico: t.ico, tag: s.label, c: t.name === 'חזרה 4' ? s.label : '' } : w));
  }));
  const countOf = (t) => t.subs.reduce((n, s) => n + s.words.length, 0);

  // which review this is: each review island passes its range (?r=1-16). A topic
  // is open once its first lesson is inside the range; later topics stay on the
  // list, faded with a lock (they open in a later review)
  const RANGES = ['1-10', '1-16', '1-21', '1-34', '1-38'];
  let RANGE = new URLSearchParams(location.search).get('r');
  try { RANGE = RANGE || sessionStorage.getItem('en-app:review-range'); } catch (err) { /* blocked */ }
  RANGE = (RANGE || '1-38').replace(/[^0-9-]/g, '') || '1-38';
  const LAST = Number(RANGE.split('-').pop()) || 38;
  // the pin on the island (1-5) this review was opened from; it is the number on the page
  const PIN = Math.min(5, Math.max(1, Number(new URLSearchParams(location.search).get('p')) || 5));
  const REVIEW_NO = PIN;
  // where this review's finish leads: the next island on the map
  const onward = window.afterReview ? window.afterReview(PIN) : { href: 'review.html?r=' + RANGE, label: 'לאי החזרות' };
  // the learner's first name (from the header), for "כל הכבוד שירה"
  const firstName = (() => { const n = document.querySelector('.user__name'); return n ? n.textContent.trim().split(' ')[0] : ''; })();
  // each pin is its own review with its own range: pin 1 = 1-10, 2 = 1-16,
  // 3 = 1-21, 4 = 1-34, 5 = everything. A page opened without a pin (old links)
  // keeps the island's range
  const PIN_LAST = new URLSearchParams(location.search).get('p')
    ? Number(RANGES[PIN - 1].split('-').pop()) : LAST;
  // the right-hand list: no longer reviews 1-5 but three kinds of practice for this
  // review – its letters (the sounds table), its words and its sentences (from the
  // recordings doc, review-lists.js), one stage per sound
  {
    const own = TOPICS[PIN - 1];
    const lists = (window.REVIEW_LISTS || {})[PIN] || { words: [], sentences: [] };
    const stagesOf = (arr) => arr.map((st) => ({ label: st.label, text: '', words: st.items.map((w) => ({ show: w, say: w, ico: st.ico, tag: st.label, c: '' })) }));
    TOPICS.splice(0, TOPICS.length,
      { name: 'תרגול אותיות', islands: own.islands, pic: 'review-abc', subs: own.subs },
      { name: 'תרגול מילים', islands: 'קריאת מילים', pic: 'review-blending', subs: stagesOf(lists.words) },
      { name: 'תרגול משפטים', islands: 'קריאת משפטים', pic: 'review-sounds', subs: stagesOf(lists.sentences) });
    for (let k = TOPICS.length - 1; k > 0; k -= 1) if (!TOPICS[k].subs.length) TOPICS.splice(k, 1);
  }
  const isOpen = () => true;
  const LOCK = '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  // the page shows this review's number and range, and its back link returns to it
  const noEl = document.querySelector('.rp-no');
  if (noEl) { noEl.textContent = REVIEW_NO; noEl.setAttribute('aria-label', 'מספר ' + REVIEW_NO); }
  const rangeEl = document.querySelector('.rp-isl-card__range b');
  if (rangeEl) rangeEl.textContent = RANGE;
  const islCard = document.querySelector('.rp-isl-card');
  if (islCard) islCard.setAttribute('aria-label', islCard.getAttribute('aria-label').replace(/1-38/, RANGE));
  document.querySelectorAll('a[href="review.html"]').forEach((a) => { a.href = 'review.html?r=' + RANGE; });

  const topicsEl = document.getElementById('rp-topics');
  const subsEl = document.getElementById('rp-subs');
  const explainEl = document.getElementById('rp-explain');
  const countEl = document.getElementById('rp-count');
  const dotsEl = document.getElementById('practice-dots');
  const wordEl = document.getElementById('practice-word');
  const recBtn = document.getElementById('practice-rec');
  const playBtn = document.getElementById('practice-play');
  const statusEl = document.getElementById('practice-status');
  const card = document.getElementById('practice-card');
  const nextBtn = document.getElementById('practice-next');
  const prevBtn = document.getElementById('practice-prev');

  // progress is kept per island range and pin
  const KEY = `en-app:practice-review3:${RANGE}:${PIN}`; // letters / words / sentences
  let done = {};
  try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (err) { done = {}; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (err) { /* storage blocked */ } };
  const recordings = {};
  let topic = 0;
  let sub = 0;
  let index = 0;
  const words = () => TOPICS[topic].subs[sub].words;
  const keyOf = (i) => `${topic}.${sub}.${i}`;

  topicsEl.innerHTML = TOPICS.map((t, i) => `
    <button class="rp-topic${isOpen(i) ? '' : ' is-locked'}" type="button" role="tab" data-topic="${i}"${isOpen(i) ? '' : ' disabled aria-disabled="true" title="ייפתח בחזרה הבאה"'}>
      <span class="rp-topic__icon" aria-hidden="true">${t.pic ? `<img src="assets/icons/${t.pic}.webp" alt="">` : t.icon}</span>
      <span class="rp-topic__name">${t.name}</span>
      <span class="rp-topic__count">${t.islands} · ${countOf(t)} כרטיסיות</span>
      <span class="rp-check" aria-hidden="true">${CHECK}</span>
      ${isOpen(i) ? `<span class="rp-play" aria-hidden="true">${PLAY_ICON}</span>` : ''}
      ${isOpen(i) ? '' : `<span class="rp-lock" aria-hidden="true">${LOCK}</span>`}
    </button>`).join('');

  // a stage (or a whole topic) whose words are all recorded is done: a green
  // outline and a green ✓, and a repeat icon inside to practise it again
  const subDone = (ti, si) => TOPICS[ti].subs[si].words.every((_, wi) => done[`${ti}.${si}.${wi}`]);
  const topicDone = (ti) => TOPICS[ti].subs.every((_, si) => subDone(ti, si));
  function syncStates() {
    // a review before this one (it was finished to get here) shows as done – green
    topicsEl.querySelectorAll('.rp-topic').forEach((b, ti) => b.classList.toggle('is-done', topicDone(ti)));
    subsEl.querySelectorAll('.rp-sub').forEach((b, si) => b.classList.toggle('is-done', subDone(topic, si)));
  }

  function renderTopic() {
    // which review and kind of practice is open (the zebra's Play picks her recording by it)
    document.body.dataset.rpReview = REVIEW_NO;
    document.body.dataset.rpTopic = TOPICS[topic] ? TOPICS[topic].name : '';
    document.dispatchEvent(new Event('rp-topic'));
    topicsEl.querySelectorAll('.rp-topic').forEach((b, i) => {
      b.classList.toggle('is-on', i === topic);
      b.setAttribute('aria-selected', String(i === topic));
    });
    const t = TOPICS[topic];
    subsEl.innerHTML = t.subs.map((s, i) => `
      <button class="rp-sub" type="button" data-sub="${i}"${s.label.length > 2 ? ' data-long' : ''}>
        ${s.pic || s.icon ? `<span class="rp-sub__icon" aria-hidden="true">${s.pic ? `<img src="assets/icons/${s.pic}.webp" alt="">` : s.icon}</span>` : ''}
        <b lang="en" dir="ltr">${s.label}</b>
        <span class="rp-sub__n">${s.words.length}</span>
        <span class="rp-check" aria-hidden="true">${CHECK}</span>
        <span class="rp-again" aria-hidden="true">${AGAIN_ICON}</span>
      </button>`).join('');
  }

  // the stages in a slider: arrows on both sides when they don't all fit
  const subsWrap = document.createElement('div');
  subsWrap.className = 'rp-subs-wrap';
  subsEl.before(subsWrap);
  const subPrev = document.createElement('button');
  subPrev.type = 'button';
  subPrev.className = 'rp-subs-arrow rp-subs-arrow--prev';
  subPrev.setAttribute('aria-label', 'השלבים הקודמים');
  subPrev.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
  const subNext = subPrev.cloneNode(true);
  subNext.className = 'rp-subs-arrow rp-subs-arrow--next';
  subNext.setAttribute('aria-label', 'השלבים הבאים');
  subsWrap.append(subPrev, subsEl, subNext);
  const page = () => subsEl.clientWidth * 0.7;
  // the stages run left to right (b first, on the left): back = to the left, on = to the right
  // a gentle glide (ease in and out) from letter to letter, instead of the browser's quick jump
  let glide = 0;
  function glideBy(dx) {
    cancelAnimationFrame(glide);
    const from = subsEl.scrollLeft;
    const max = subsEl.scrollWidth - subsEl.clientWidth;
    const to = Math.max(0, Math.min(max, from + dx));
    if (Math.abs(to - from) < 1) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { subsEl.scrollLeft = to; return; }
    const dur = Math.min(900, 420 + Math.abs(to - from) * 0.8);
    const t0 = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      subsEl.scrollLeft = from + (to - from) * ease(t);
      if (t < 1) glide = requestAnimationFrame(step);
    };
    glide = requestAnimationFrame(step);
  }
  subPrev.addEventListener('click', () => glideBy(-page()));
  subNext.addEventListener('click', () => glideBy(page()));
  function syncSubArrows() {
    const fits = subsEl.scrollWidth <= subsEl.clientWidth + 2;
    subsWrap.classList.toggle('is-fit', fits);
    const x = Math.abs(subsEl.scrollLeft);
    subPrev.disabled = x < 2;
    subNext.disabled = x + subsEl.clientWidth >= subsEl.scrollWidth - 2;
    // the sides fade out where more letters wait beyond them
    subsWrap.classList.toggle('has-before', !fits && !subPrev.disabled);
    subsWrap.classList.toggle('has-after', !fits && !subNext.disabled);
  }
  subsEl.addEventListener('scroll', syncSubArrows, { passive: true });
  window.addEventListener('resize', syncSubArrows);
  // the cue beside the card: which island this card's sound comes from
  const cueEl = document.createElement('div');
  cueEl.className = 'rp-cue';
  cueEl.setAttribute('aria-hidden', 'true');
  document.querySelector('.practice__deck').appendChild(cueEl);

  function renderSub() {
    // the card's colour tells the stages apart: 1st light blue, 2nd light yellow, 3rd light pink
    card.dataset.stage = String(sub % 3);
    subsEl.querySelectorAll('.rp-sub').forEach((b, i) => b.classList.toggle('is-on', i === sub));
    const s = TOPICS[topic].subs[sub];
    explainEl.textContent = s.text;
    dotsEl.innerHTML = s.words.map(() => '<i></i>').join('');
    lastNo.textContent = s.words.length; // the bar's far end: how many items (from the data)
    const on = subsEl.querySelector('.rp-sub.is-on');
    if (on) {
      const a = on.getBoundingClientRect();
      const b = subsEl.getBoundingClientRect();
      glideBy((a.left + a.width / 2) - (b.left + b.width / 2));
    }
    syncSubArrows();
  }

  function show(i, dir) {
    const list = words();
    index = Math.max(0, Math.min(list.length - 1, i));
    // the arrows run on through the topic's stages (i → ea → ee); at the
    // topic's very last word the "next" arrow fades: it opens the "done" popup
    const subs = TOPICS[topic].subs;
    prevBtn.disabled = index === 0 && sub === 0;
    nextBtn.disabled = false;
    nextBtn.classList.toggle('is-end', index === list.length - 1 && sub === subs.length - 1);
    // the letter navy, the letters joined to it pink (b + ee, sh + a, b + ai/ay)
    const cur = list[index];
    // the card's colour by the kind of sound: the letter alone light blue, the doctor's a pink, the smiles yellow
    card.dataset.kind = { 'review-find': 'find', 'review-doctor': 'doctor', 'review-smiles': 'smiles' }[cur.ico] || '';
    if (cur.c && cur.show !== cur.c) {
      const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
      wordEl.innerHTML = cur.show.split('/').map((part) => (part.startsWith(cur.c) ? `${esc(cur.c)}<span class="rp-join">${esc(part.slice(cur.c.length))}</span>` : esc(part))).join('/');
    } else wordEl.textContent = cur.show;
    if (cueEl) {
      const w = list[index];
      cueEl.hidden = !w.ico;
      // the hint's icon: its large, background-free copy (cue-…)
      // a word of the ch / sh row: its sound's icon with the pair's own beside it (chips / shh)
      const badge = PAIR_ICO[w.c] && w.ico !== PAIR_ICO[w.c] ? `<img class="rp-cue__badge" src="assets/icons/cue-${PAIR_ICO[w.c]}.webp" alt="">` : '';
      if (w.ico) cueEl.innerHTML = `<span class="rp-cue__pic"><img src="assets/icons/cue-${w.ico}.webp" alt="">${badge}</span><b lang="en" dir="ltr">${w.tag || ''}</b>`;
      cueEl.classList.remove('is-new');
      void cueEl.offsetWidth;
      cueEl.classList.add('is-new');
    }
    wordEl.classList.toggle('is-long', list[index].show.length > 6);
    wordEl.classList.toggle('is-sentence', /s/.test(list[index].show.trim()));
    countEl.textContent = `${index + 1} מתוך ${list.length}`;
    [...dotsEl.children].forEach((d, k) => {
      d.classList.toggle('is-on', k === index);
      d.classList.toggle('is-done', !!done[keyOf(k)]);
    });
    playBtn.disabled = !recordings[keyOf(index)];
    syncDoneBtn();
    syncStates();
    statusEl.textContent = '';
    if (dir) {
      card.classList.remove('is-in-next', 'is-in-prev');
      void card.offsetWidth;
      card.classList.add(dir > 0 ? 'is-in-next' : 'is-in-prev');
    }
  }

  // "סיימתי את החזרה": a quiet outline until every item of the topic is
  // recorded (from the saved progress), then filled pink with a soft pulse
  const doneBtn = document.getElementById('practice-done');
  function syncDoneBtn() {
    if (!doneBtn) return;
    const all = TOPICS[topic].subs.every((s, si) => s.words.every((_, wi) => done[`${topic}.${si}.${wi}`]));
    doneBtn.classList.toggle('is-complete', all);
  }

  const pickTopic = (i) => {
    topic = i; sub = 0; renderTopic(); renderSub(); show(0, 1);
    // the title keeps this review's number (the list now holds kinds of practice, not reviews)
  };
  const pickSub = (i, at = 0, dir = 1) => {
    sub = i;
    renderSub();
    show(at, dir);
    // the new stage's chip pops, so the move is noticed
    const chip = subsEl.querySelector(`[data-sub="${i}"]`);
    chip.classList.remove('is-new');
    void chip.offsetWidth;
    chip.classList.add('is-new');
  };
  topicsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-topic]');
    if (b && isOpen(Number(b.dataset.topic))) pickTopic(Number(b.dataset.topic));
  });
  subsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sub]');
    if (b) pickSub(Number(b.dataset.sub));
  });
  nextBtn.addEventListener('click', () => {
    if (index < words().length - 1) show(index + 1, 1);
    else if (sub < TOPICS[topic].subs.length - 1) pickSub(sub + 1);
    else openDone();
  });
  prevBtn.addEventListener('click', () => {
    if (index > 0) show(index - 1, -1);
    else if (sub > 0) pickSub(sub - 1, TOPICS[topic].subs[sub - 1].words.length - 1, -1);
  });

  /* "סיימת את…" popup at the end of a topic: the screen darkens, and the
     button moves on to the next topic's practice */
  const pop = document.createElement('div');
  pop.className = 'pd-finish rp-done-pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-modal', 'true');
  pop.hidden = true;
  document.body.appendChild(pop);
  function closeDone() {
    pop.classList.remove('is-open');
    setTimeout(() => { pop.hidden = true; }, 300);
  }
  // "לתרגל שוב" = round arrows (like the redraw button); "לתרגול הבא" = an arrow
  const AGAIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.3-4.9L4 8"/><path d="M4 3v5h5"/><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16"/><path d="M20 21v-5h-5"/></svg>';
  // the onward buttons' arrow: the site's chevron, on the left (pointing on)
  const ARROW_NEXT = '<img src="assets/chevron.svg" alt="" class="btn-pill__chevron">';
  // the last review: the home page's finale circle, in a popup
  const finale = document.createElement('div');
  finale.className = 'rp-finale';
  finale.hidden = true;
  document.body.appendChild(finale);
  function openFinale() {
    const confetti = Array.from({ length: 18 }, (_, k) => `<i style="--k:${k}"></i>`).join('');
    finale.innerHTML = `<button class="rp-finale__close" type="button" aria-label="סגירה"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>${window.finaleCard(firstName, confetti)}`;
    finale.hidden = false;
    void finale.offsetWidth;
    finale.classList.add('is-open');
  }
  finale.addEventListener('click', (e) => {
    const b = e.target.closest('[data-finale]');
    if (b) { const a = document.createElement('a'); a.href = b.dataset.finale === 'shop' ? 'shop.html' : 'review.html?r=' + RANGE; document.body.appendChild(a); a.click(); return; }
    if (e.target === finale || e.target.closest('.rp-finale__close')) { finale.classList.remove('is-open'); setTimeout(() => { finale.hidden = true; }, 300); }
  });
  function openDone() {
    if (topic === TOPICS.length - 1 && window.finaleCard) { openFinale(); return; }
    const t = TOPICS[topic];
    // a finished review always leads on to the island after it on the map – also an earlier
    // review finished again on a later review's page (review 3 → the whistling island)
    const nextT = null;
    const onward = window.afterReview ? window.afterReview(topic + 1) : { href: 'review.html?r=' + RANGE, label: 'לאי החזרות' };
    pop.setAttribute('aria-label', `סיימת את ${t.name}`);
    pop.innerHTML = `
      <div class="pd-finish__confetti" aria-hidden="true">${confettiHTML()}</div>
      <div class="pd-finish__card">
        <button class="pd-finish__close rp-done__close" type="button" data-close aria-label="סגירה"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>
        <img class="pd-finish__trophy" src="assets/trophy.svg" alt="">
        <p class="pd-finish__kicker">כל הכבוד!</p>
        <h2 class="pd-finish__title">${firstName ? firstName + ', ' : ''}סיימת את ${t.name}</h2>
        <p class="pd-finish__coins">${COIN}צברת <b>${t.subs.length * COINS_PER_STAGE}</b> מטבעות</p>
        <p class="rp-done__text">תרגלת ${countOf(t)} כרטיסיות</p>
        ${onward.pic ? `<img class="pd-finish__island" src="assets/${onward.pic}.webp" alt="">` : ''}
        <div class="rp-done__buttons">
          <button class="rp-done__again" type="button" data-act="again"><span>לתרגל שוב</span>${AGAIN}</button>
          ${nextT ? `<button class="btn-pill rp-done__go" type="button" data-act="next"><span>לתרגול הבא</span>${ARROW_NEXT}</button>`
            : `<a class="btn-pill rp-done__go" href="${onward.href}"><span>${onward.label}</span>${ARROW_NEXT}</a>`}
        </div>
      </div>`;
    pop.hidden = false;
    void pop.offsetWidth;
    pop.classList.add('is-open');
    const go = pop.querySelector('.rp-done__go');
    if (go) go.focus();
  }
  pop.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]');
    if (act && act.dataset.act === 'next') { closeDone(); pickTopic(topic + 1); }
    else if (act && act.dataset.act === 'again') { closeDone(); pickSub(0); }
    else if (e.target === pop || e.target.closest('[data-close]')) closeDone();
  });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) closeDone(); });

  /* "כל הכבוד שירה!" when a stage is done (a short toast), and "סיימתי את
     החזרה" opens the finish popup with the trophy and the coins (as on the
     lesson practice pages) */
  const COIN = '<img src="assets/coin.webp" alt="">';
  const COINS_PER_STAGE = 10;
  const toast = document.createElement('div');
  toast.className = 'pd-toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.appendChild(toast);
  let toastTimer;
  function cheer(label) {
    toast.innerHTML = `<span class="pd-toast__star" aria-hidden="true">${COIN}</span>
      <span class="pd-toast__text"><b>כל הכבוד${firstName ? ' ' + firstName : ''}!</b> סיימת את שלב <span lang="en" dir="ltr">${label}</span></span>
      <span class="pd-toast__coins">+${COINS_PER_STAGE} ${COIN}</span>`;
    toast.classList.remove('is-on');
    void toast.offsetWidth;
    toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-on'), 2600);
  }
  const finish = document.createElement('div');
  finish.className = 'pd-finish';
  finish.setAttribute('role', 'dialog');
  finish.setAttribute('aria-modal', 'true');
  finish.setAttribute('aria-label', `סיימת את חזרה ${REVIEW_NO}`);
  finish.hidden = true;
  document.body.appendChild(finish);
  function confettiHTML() {
    const COLORS = ['#e33563', '#eeb741', '#91b121', '#2f7cf2', '#7d4ae8', '#ffd45c'];
    return Array.from({ length: 46 }, (_, i) => {
      const left = Math.round(Math.random() * 100);
      const delay = (Math.random() * 0.9).toFixed(2);
      const dur = (2.4 + Math.random() * 1.6).toFixed(2);
      const rot = Math.round(Math.random() * 360);
      return `<i style="left:${left}%;background:${COLORS[i % COLORS.length]};animation-delay:${delay}s;animation-duration:${dur}s;rotate:${rot}deg"></i>`;
    }).join('');
  }
  function openFinish() {
    if (PIN === 5 && window.finaleCard) { openFinale(); return; }
    let stages = 0;
    TOPICS.forEach((t, ti) => t.subs.forEach((_, si) => { if (subDone(ti, si)) stages += 1; }));
    // demo: before any stage is recorded, the review's open stages
    const open = TOPICS.reduce((n, t, ti) => n + (isOpen(ti) ? t.subs.length : 0), 0);
    const coins = (stages || open) * COINS_PER_STAGE;
    finish.innerHTML = `
      <div class="pd-finish__confetti" aria-hidden="true">${confettiHTML()}</div>
      <div class="pd-finish__card">
        <button class="pd-finish__close" type="button" data-close aria-label="סגירה"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>
        <img class="pd-finish__trophy" src="assets/trophy.svg" alt="">
        <p class="pd-finish__kicker">כל הכבוד!</p>
        <h2 class="pd-finish__title">${firstName ? firstName + ', ' : ''}סיימת את חזרה ${REVIEW_NO}</h2>
        <p class="pd-finish__coins">${COIN}צברת <b>${coins}</b> מטבעות</p>
        ${onward.pic ? `<img class="pd-finish__island" src="assets/${onward.pic}.webp" alt="">` : ''}
        <a class="btn-pill pd-finish__go" href="${onward.href}"><span>${onward.label}</span><img src="assets/chevron.svg" alt="" class="btn-pill__chevron"></a>
      </div>`;
    finish.hidden = false;
    void finish.offsetWidth;
    finish.classList.add('is-open');
    finish.querySelector('.pd-finish__go').focus({ preventScroll: true });
  }
  const closeFinish = () => { finish.classList.remove('is-open'); setTimeout(() => { finish.hidden = true; }, 300); };
  finish.addEventListener('click', (e) => { if (e.target === finish || e.target.closest('[data-close]')) closeFinish(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !finish.hidden) closeFinish(); });
  if (doneBtn) doneBtn.addEventListener('click', (e) => { e.preventDefault(); openFinish(); });

  /* Say the word (the browser's English voice) */
  function say(text) {
    if (!('speechSynthesis' in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.8;
    const voice = speechSynthesis.getVoices().find((v) => /^en(-|_)US/i.test(v.lang));
    if (voice) u.voice = voice;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  wordEl.addEventListener('click', () => {
    say(words()[index].say);
    wordEl.classList.remove('is-speaking');
    void wordEl.offsetWidth;
    wordEl.classList.add('is-speaking');
  });

  /* Record and play back */
  let recorder = null;
  let chunks = [];
  let stopTimer;
  async function startRec() {
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      statusEl.textContent = 'הדפדפן הזה לא תומך בהקלטה';
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      statusEl.textContent = 'צריך לאשר גישה למיקרופון כדי להקליט';
      return;
    }
    chunks = [];
    const at = keyOf(index);
    recorder = new MediaRecorder(stream);
    recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    recorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      if (recordings[at]) URL.revokeObjectURL(recordings[at]);
      recordings[at] = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
      const [ti, si] = at.split('.').map(Number);
      const wasSub = subDone(ti, si);
      const wasTopic = topicDone(ti);
      done[at] = Date.now();
      save();
      // a stage just finished: "כל הכבוד"; the whole topic: the "סיימת את…" popup
      if (!wasTopic && topicDone(ti) && ti === topic) setTimeout(openDone, 600);
      else if (!wasSub && subDone(ti, si)) cheer(TOPICS[ti].subs[si].label);
      recBtn.classList.remove('is-recording');
      recBtn.querySelector('.practice__label').textContent = 'הקלט';
      show(index);
      if (at === keyOf(index)) statusEl.textContent = 'מעולה! לחצו על בדיקה כדי לשמוע';
      recorder = null;
    };
    recorder.start();
    recBtn.classList.add('is-recording');
    recBtn.querySelector('.practice__label').textContent = 'עצור';
    statusEl.textContent = 'מקליטים… אמרו את המילה';
    clearTimeout(stopTimer);
    stopTimer = setTimeout(() => { if (recorder && recorder.state === 'recording') recorder.stop(); }, 5000);
  }
  recBtn.addEventListener('click', () => {
    if (recorder && recorder.state === 'recording') { clearTimeout(stopTimer); recorder.stop(); } else startRec();
  });
  playBtn.addEventListener('click', () => {
    const url = recordings[keyOf(index)];
    if (url) new Audio(url).play().catch(() => {});
  });

  // the dashes get a number at each end: 1 on the right, the count on the left
  const bar = document.createElement('div');
  bar.className = 'rp-progress';
  dotsEl.before(bar);
  const firstNo = document.createElement('span');
  firstNo.className = 'rp-progress__n';
  firstNo.textContent = '1';
  const lastNo = document.createElement('span');
  lastNo.className = 'rp-progress__n';
  bar.append(firstNo, dotsEl, lastNo);

  renderTopic();
  renderSub();
  show(0);
})();

// "הערה להורים": opens and closes the note under the opening line
(function () {
  const btn = document.getElementById('rp-parents');
  const note = document.getElementById('rp-note');
  if (!btn || !note) return;
  const set = (open) => { note.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
  btn.addEventListener('click', (e) => { e.stopPropagation(); set(note.hidden); });
  document.addEventListener('click', (e) => { if (!note.hidden && !note.contains(e.target)) set(false); });
})();

// The zebra's green Play reads the explanation aloud (the browser's Hebrew
// voice) and turns into Stop while it speaks
(function () {
  const btn = document.getElementById('guide-play');
  const restart = document.getElementById('guide-restart');
  const intro = document.querySelector('.rp-bubble__text'); // only what the zebra says, not the parents' note
  if (!btn || !intro) return;
  const guide = document.querySelector('.rp-guide');
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="play-tri" d="M8 5.5v13l10.5-6.5z"/></svg><span>האזינו להסבר</span>';
  const STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect class="play-tri" x="6" y="6" width="12" height="12" rx="3"/></svg><span>עצירה</span>';
  const canSpeak = 'speechSynthesis' in window;
  let speaking = false;
  const set = (on) => {
    speaking = on;
    btn.innerHTML = on ? STOP : PLAY;
    btn.classList.toggle('is-stop', on);
    btn.setAttribute('aria-label', on ? 'עצירת ההסבר' : 'השמעת ההסבר');
    guide.classList.toggle('is-speaking', on);
  };
  // the zebra's recorded explanations (the recordings page), by review number and kind of practice;
  // without one she reads the bubble aloud in the browser's voice
  const R = 'sound/';
  const ZEBRA = {
    '1|תרגול אותיות': '04 אי החזרות - חזרה 1/תרגול 1 - חזרה על הצלילים שלמדנו עד עכשיו/תרגול 1 - חזרה על הצלילים שלמדנו עד עכשיו - זברה.mp3',
    '1|תרגול משפטים': '04 אי החזרות - חזרה 1/תרגול 2 - קריאת משפטים עם הצלילים שלמדנו עד עכשיו/תרגול 2 - קריאת משפטים עם הצלילים שלמדנו עד עכשיו - זברה.mp3',
    '2|תרגול מילים': '06 אי החזרות - חזרה 2/תרגול 2 - קריאת מילים עם הצלילים שלמדנו עד עכשיו/תרגול 2 - קריאת מילים עם הצלילים שלמדנו עד עכשיו - זברה.mp3',
    '3|תרגול משפטים': '08 אי החזרות - חזרה 3/תרגול 2 - קריאת משפטים עם כל הצלילים/תרגול 2 - קריאת משפטים עם כל הצלילים - זברה.mp3',
  };
  let rec = null;
  const stopRec = () => { if (rec) { rec.pause(); rec = null; } };
  const recFor = () => ZEBRA[document.body.dataset.rpReview + '|' + document.body.dataset.rpTopic];
  // another kind of practice: whatever she was saying stops
  document.addEventListener('rp-topic', () => { if (speaking) { stopRec(); if (canSpeak) speechSynthesis.cancel(); set(false); } });
  set(false);
  btn.addEventListener('click', () => {
    if (speaking) { stopRec(); if (canSpeak) speechSynthesis.cancel(); set(false); return; }
    const file = recFor();
    if (file) {
      if (canSpeak) speechSynthesis.cancel();
      rec = new Audio(R + file);
      rec.addEventListener('ended', () => { rec = null; set(false); });
      rec.play().then(() => set(true)).catch(() => { rec = null; set(false); });
      return;
    }
    if (!canSpeak) return;
    if (speaking) { speechSynthesis.cancel(); set(false); return; }
    const u = new SpeechSynthesisUtterance(intro.innerText.replace(/\s+/g, ' '));
    u.lang = 'he-IL';
    u.rate = 0.95;
    const voice = speechSynthesis.getVoices().find((v) => /^he/i.test(v.lang));
    if (voice) u.voice = voice;
    u.onend = () => set(false);
    u.onerror = () => set(false);
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
    set(true);
  });
  // from the start: stop what is playing and read it again from the top
  if (restart) restart.addEventListener('click', () => {
    // (a moment's pause: the stopped voice reports its end before the new one starts)
    if (speaking) { btn.click(); setTimeout(() => btn.click(), 150); } else btn.click();
  });
  window.addEventListener('pagehide', () => { stopRec(); if (canSpeak) speechSynthesis.cancel(); });
})();

// The helper ruler (סרגל עזר): a left tab that opens, on hover or tap, a narrow
// tall panel listing every icon of the review with its name and what it means.
// The panel stays open until its ✕; it can be dragged by its top bar.
(function helperRuler() {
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
    ['sound-chips', 'ch', 'הצליל צ׳, כמו במילה chips'],
    ['sound-shh', 'sh', 'הצליל ש, כמו שששש… שקט'],
    ['review-whistling', 'ph', 'האותיות השורקות: ph נותנות את הצליל פ (f)'],
    ['review-sounds', 'igh', 'צלילים מיוחדים: igh נותנות את הצליל אַיי, כמו high'],
    ['sound-magic', 'magic e', 'e בסוף המילה עושה קסם: האות לפניה אומרת את השם שלה (bike, bake)'],
  ];
  panel.querySelector('.rp-ruler__list').innerHTML = ITEMS.map(([ico, tag, text]) => `
    <li class="rp-ruler__item">
      <img src="assets/icons/cue-${ico}.webp" alt="">
      <span><b class="rp-ruler__tag" lang="en" dir="ltr">${tag}</b><span class="rp-ruler__text">${text}</span></span>
    </li>`).join('');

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
