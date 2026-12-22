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
}
