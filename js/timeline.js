// The Brassholes – tijdlijn opbouwen uit TIMELINE (timeline-data.js)
{
  const base = document.documentElement.dataset.base || '';
  const root = document.querySelector('[data-tl]');
  const years = document.querySelector('[data-tl-years]');
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };

  // Medaille met ster, voor het label van ereleden en de knop
  const MEDAL = 'M4.5 .5h4.8L11 4.9a10 10 0 0 0-3.4 1ZM19.5 .5h-4.8L13 4.9a10 10 0 0 1 3.4 1ZM12 7a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12.0 9.2L13.6 12.8L17.5 13.2L14.6 15.8L15.4 19.7L12.0 17.7L8.6 19.7L9.4 15.8L6.5 13.2L10.4 12.8Z';
  const icon = (d) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill-rule', 'evenodd');
    svg.append(path);
    return svg;
  };
  const medal = () => icon(MEDAL);
  // Grafsteen met kruis, voor de knop met gestopte leden
  const GRAVE = 'M5 19V9a7 7 0 0 1 14 0v10ZM11 6v2.5H8.5v2H11V16h2v-5.5h2.5v-2H13V6ZM2.5 20.5h19v2h-19Z';

  let list = null;
  let current = '';
  TIMELINE.forEach((item) => {
    const [d, m, y] = item.date.split('-').map(Number);
    if (String(y) !== current) {
      current = String(y);
      const head = make('h2', 'tl__year', current);
      head.id = `jaar-${y}`;
      list = make('ol', 'tl__list');
      root.append(head, list);
      const link = make('a', '', current);
      link.href = `#jaar-${y}`;
      years.append(link);
    }

    const li = make('li', 'tl__item');
    if (item.win) li.classList.add('tl__item--win');
    const body = make('div', 'tl__body');
    const time = make('time', 'tl__date', item.dateText || new Date(y, m - 1, d).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' }));
    time.dateTime = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    body.append(time, make('h3', 'tl__title', item.title));
    if (item.text) body.append(make('p', 'tl__text', item.text));
    const album = item.album && ALBUMS.find((a) => a.id === item.album);
    if (album) {
      const btn = make('button', 'tl__album', `Bekijk ${album.count} foto's`);
      btn.type = 'button';
      btn.addEventListener('click', () => openAlbum(album.id));
      body.append(btn);
    }
    li.append(body);

    if (item.photo) {
      const fig = make('div', 'tl__media');
      const img = make('img');
      img.src = base + item.photo;
      img.alt = '';
      img.loading = 'lazy';
      if (item.size) {
        // Ruimte alvast vrijhouden; staande foto's worden hoogstens 560 pixels hoog
        const scale = Math.min(1, 560 / item.size[1]);
        [img.width, img.height] = item.size.map((n) => Math.round(n * scale));
      }
      fig.append(img);
      li.append(fig);
    } else {
      li.classList.add('tl__item--text');
    }
    if (item.badge) {
      // Op de foto, of boven de titel als er geen foto is
      const badge = make('span', 'tl__badge');
      badge.append(medal(), item.badge);
      (li.querySelector('.tl__media') || body).prepend(badge);
    }
    list.append(li);
  });

  // De foto van het moment in beeld schemert door op de achtergrond, net als op de oude tijdlijn
  const layers = [...document.querySelectorAll('[data-tl-bg] img')];
  let front = 0;
  const setBackground = (src) => {
    if (layers[front].getAttribute('src') === src) return;
    front = 1 - front;
    layers[front].src = src;
    layers.forEach((l, i) => l.classList.toggle('is-visible', i === front));
  };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-current', entry.isIntersecting);
      const img = entry.isIntersecting && entry.target.querySelector('.tl__media img');
      if (img) setBackground(img.getAttribute('src'));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  root.querySelectorAll('.tl__item').forEach((li) => observer.observe(li));

  // Podium met ereleden
  const podium = document.querySelector('[data-honor]');
  const steps = podium.querySelector('[data-honor-steps]');
  HONORARY.forEach((step) => {
    const li = make('li', `podium__step podium__step--${step.place}`);
    const heads = make('ul', 'podium__heads');
    step.members.forEach((m) => {
      const head = make('li', 'podium__head');
      if (m.photo) {
        const img = make('img', 'podium__photo');
        img.src = base + m.photo;
        img.alt = '';
        img.loading = 'lazy';
        head.append(img);
      } else {
        head.append(make('span', 'podium__photo podium__photo--none', '?'));
      }
      head.append(make('span', 'podium__name', m.name));
      heads.append(head);
    });
    const block = make('div', 'podium__block');
    block.append(make('span', 'podium__place', String(step.place)), make('span', 'podium__label', `${step.label} ${step.since}`));
    li.append(heads, block);
    steps.append(li);
  });
  const openHonor = document.querySelector('[data-honor-open]');
  openHonor.prepend(medal());
  openHonor.addEventListener('click', () => podium.showModal());
  podium.addEventListener('click', (e) => {
    if (e.target === podium || e.target.closest('[data-honor-close]')) podium.close();
  });

  // Gestopte leden
  const former = document.querySelector('[data-former]');
  FORMER.forEach((m) => {
    const stone = make('li', 'former__stone');
    stone.append(make('span', 'former__name', m.name));
    if (m.second) stone.append(make('span', 'former__second', m.second));
    stone.append(make('span', 'former__years', m.years), make('span', 'former__role', m.role));
    if (m.note) stone.append(make('span', 'former__note', m.note));
    former.querySelector('[data-former-list]').append(stone);
  });
  const openFormer = document.querySelector('[data-former-open]');
  openFormer.append(icon(GRAVE));
  openFormer.addEventListener('click', () => former.showModal());
  former.addEventListener('click', (e) => {
    if (e.target === former || e.target.closest('[data-former-close]')) former.close();
  });
}
