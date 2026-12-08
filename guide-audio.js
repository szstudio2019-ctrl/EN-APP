// Practice pages: the zebra's recorded explanation under her – the green "האזינו להסבר"
// (Stop while it plays) and "מההתחלה" beside it, as on the lesson pages. The recording is the
// Play's data-audio.
(function () {
  const btn = document.getElementById('guide-play');
  const again = document.getElementById('guide-restart');
  if (!btn || !btn.dataset.audio) return;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="play-tri" d="M8 5.5v13l10.5-6.5z"/></svg><span>האזינו להסבר</span>';
  const STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect class="play-tri" x="6" y="6" width="12" height="12" rx="3"/></svg><span>עצירה</span>';
  const guide = document.querySelector('.lesson__guide, .sm-companion');
  const rec = new Audio(btn.dataset.audio);
  rec.preload = 'auto';
  const set = (on) => {
    btn.innerHTML = on ? STOP : PLAY;
    btn.classList.toggle('is-stop', on);
    btn.setAttribute('aria-label', on ? 'עצירת ההסבר' : 'השמעת ההסבר');
    if (guide) guide.classList.toggle('is-speaking', on);
  };
  const start = () => {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    rec.currentTime = 0;
    rec.play().then(() => set(true)).catch(() => set(false));
  };
  set(false);
  rec.addEventListener('ended', () => set(false));
  btn.addEventListener('click', () => {
    if (!rec.paused) { rec.pause(); rec.currentTime = 0; set(false); return; }
    start();
  });
  if (again) again.addEventListener('click', start);
  window.addEventListener('pagehide', () => rec.pause());
})();
