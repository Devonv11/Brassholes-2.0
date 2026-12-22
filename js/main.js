// The Brassholes – interactie (geen frameworks nodig)

// ALBUMS en HOME_ALBUMS staan in js/albums.js
const findAlbum = (id) => ALBUMS.find((a) => a.id === id);

const $ = (sel, root = document) => root.querySelector(sel);
const photo = (album, n, thumb = false) => `img/${album.dir}/${thumb ? 'thumbs/' : ''}${n}.jpg`;

/* ---------- Header & navigatie ---------- */
const header = $('[data-header]');
const toTop = $('[data-to-top]');
const toggle = $('[data-nav-toggle]');
const menu = $('[data-nav-menu]');

const onScroll = () => {
  header.classList.toggle('is-scrolled', scrollY > 40);
  toTop.classList.toggle('is-visible', scrollY > innerHeight * 0.8);
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
  menu.classList.toggle('is-open', open);
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Actieve sectie markeren in het menu
const navLinks = [...menu.querySelectorAll('a:not(.btn)')];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((a) => a.classList.toggle('is-active', a.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach((a) => {
  const s = a.pathname === location.pathname && a.hash ? $(a.hash) : null;
  if (s) sectionObserver.observe(s);
});

/* ---------- Albums ---------- */
// data-albums="home" toont alleen de nieuwste optredens, data-albums zonder waarde toont ze allemaal
document.querySelectorAll('[data-albums]').forEach((albumGrid) => {
  const list = albumGrid.dataset.albums === 'home' ? ALBUMS.slice(0, HOME_ALBUMS) : ALBUMS;
  albumGrid.innerHTML = list.map((a) => `
  <button class="album reveal" data-album="${a.id}" aria-label="Bekijk foto's: ${a.title}">
    <img src="${photo(a, a.cover)}" alt="" loading="lazy">
    ${a.prize ? `<span class="album__prize"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v2h4v3a5 5 0 0 1-4.6 5A5 5 0 0 1 13 15.9V18h3v3H8v-3h3v-2.1A5 5 0 0 1 7.6 13 5 5 0 0 1 3 8V5h4V3Zm0 4H5v1a3 3 0 0 0 2 2.8V7Zm10 0v3.8A3 3 0 0 0 19 8V7h-2Z"/></svg>${a.prize}</span>` : ''}
    <span class="album__caption">
      <span class="album__meta">${a.year} · ${a.count} foto's</span>
      <span class="album__title">${a.title}</span>
      <span class="album__desc">${a.desc.replace(/&/g, '&amp;')}</span>
    </span>
  </button>`).join('');
  albumGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-album]');
    if (btn) openAlbum(btn.dataset.album);
  });
});

/* ---------- Fotoviewer ---------- */
const lb = $('[data-lightbox]');
const lbImg = $('[data-lb-img]');
const lbThumbs = $('[data-lb-thumbs]');
let current = { album: null, index: 0 };

function openAlbum(id, index = 0) {
  const album = findAlbum(id);
  if (!album) return;
  current = { album, index };
  $('[data-lb-title]').textContent = album.title;
  lbThumbs.innerHTML = Array.from({ length: album.count }, (_, i) => `
    <button data-index="${i}" aria-label="Foto ${i + 1}"><img src="${photo(album, i + 1, true)}" alt="" loading="lazy"></button>`).join('');
  show(index);
  if (!lb.open) lb.showModal();
  history.replaceState(null, '', `#album/${id}`);
}

function show(index) {
  const { album } = current;
  current.index = (index + album.count) % album.count;
  const n = current.index + 1;
  lbImg.classList.add('is-loading');
  lbImg.onload = () => lbImg.classList.remove('is-loading');
  lbImg.src = photo(album, n);
  lbImg.alt = `${album.title} – foto ${n} van ${album.count}`;
  $('[data-lb-count]').textContent = `Foto ${n} van ${album.count}`;
  lbThumbs.querySelectorAll('button').forEach((b, i) => {
    b.setAttribute('aria-current', i === current.index);
    if (i === current.index) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  });
  // volgende foto alvast laden
  new Image().src = photo(album, (current.index + 1) % album.count + 1);
}

$('[data-lb-prev]').addEventListener('click', () => show(current.index - 1));
$('[data-lb-next]').addEventListener('click', () => show(current.index + 1));
$('[data-lb-close]').addEventListener('click', () => lb.close());
lbThumbs.addEventListener('click', (e) => {
  const b = e.target.closest('[data-index]');
  if (b) show(+b.dataset.index);
});
lb.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') show(current.index - 1);
  if (e.key === 'ArrowRight') show(current.index + 1);
});
lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lightbox__stage')) lb.close(); });
lb.addEventListener('close', () => {
  lbImg.removeAttribute('src');
  history.replaceState(null, '', location.pathname + location.search);
});

// Swipen op touchscreens
let touchX = null;
lb.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) show(current.index + (dx < 0 ? 1 : -1));
  touchX = null;
});

// Directe link naar een album, bv. optredens.html#album/bruiloft-2019
const match = location.hash.match(/^#album\/(.+)$/);
if (match) openAlbum(match[1]);

/* ---------- Video: YouTube pas laden na klik ---------- */
document.querySelectorAll('[data-video]').forEach((el) => {
  $('.video__play', el).addEventListener('click', () => {
    el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.video}?autoplay=1&rel=0"
      title="Video van The Brassholes" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  });
});

/* ---------- Spotify en Google Maps: pas laden na klik ---------- */
document.querySelectorAll('[data-embed]').forEach((el) => {
  $('[data-embed-load]', el).addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.title = el.dataset.embedTitle;
    if (el.dataset.embedAllow) frame.allow = el.dataset.embedAllow;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = el.dataset.embed;
    el.classList.add('is-loaded');
    el.replaceChildren(frame);
    frame.focus();
  });
});

/* ---------- E-mailadres kopiëren ---------- */
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const label = btn.textContent;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Gekopieerd!';
    } catch {
      btn.textContent = btn.dataset.copy;
    }
    setTimeout(() => { btn.textContent = label; }, 2000);
  });
});

/* ---------- Inloggen (nog niet beschikbaar) ---------- */
const toast = $('[data-toast]');
let toastTimer;
const showToast = (text) => {
  toast.textContent = text;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2500);
};
document.querySelectorAll('[data-login]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setMenu(false);
    showToast('Inloggen: coming soon!');
  });
});

/* ---------- Scroll-animaties ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

const year = $('[data-year]');
if (year) year.textContent = new Date().getFullYear();
