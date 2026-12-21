// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Click-to-enlarge for gallery images
const box = document.createElement('div');
box.className = 'lightbox';
box.innerHTML = '<img alt="">';
document.body.appendChild(box);
document.querySelectorAll('.gallery img, .hero-fig img, .press-card img, .inline-fig img, .award-callout img, .sw-stack img, .cm-layout img, .cm-proto img, .cm-dev img, .cm-team-side img').forEach(img => {
  img.addEventListener('click', () => {
    box.querySelector('img').src = img.src;
    box.querySelector('img').alt = img.alt;
    box.classList.add('open');
  });
});
box.addEventListener('click', () => box.classList.remove('open'));
document.addEventListener('keydown', e => { if (e.key === 'Escape') box.classList.remove('open'); });

// Footer year
document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

// Portfolio filter: pills (.filters button[data-f]) and focus-area buttons (.focus button[data-f])
{
  const grid = document.querySelector('.grid');
  const pills = [...document.querySelectorAll('.filters button')];
  const count = document.querySelector('.count');
  const apply = f => {
    if (!grid) return;
    let n = 0;
    grid.querySelectorAll('.tile').forEach(t => {
      const show = f === 'all' || t.dataset.area.split(' ').includes(f);
      t.hidden = !show; if (show) n++;
    });
    pills.forEach(p => p.setAttribute('aria-pressed', p.dataset.f === f));
    if (count) count.textContent = n + (n === 1 ? ' project' : ' projects');
  };
  pills.forEach(p => p.addEventListener('click', () => apply(p.dataset.f)));
  document.querySelectorAll('.focus button').forEach(b => b.addEventListener('click', () => {
    apply(b.dataset.f);
    document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
  }));
  document.querySelectorAll('a.kw[data-f]').forEach(a => a.addEventListener('click', e => {
    if (!grid) return;
    e.preventDefault();
    apply(a.dataset.f);
    document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
  }));
  apply('all');
}

// Video cards: swap the thumbnail for the YouTube player on click.
// Inside a sandboxed preview frame, fall through and open YouTube instead.
document.querySelectorAll('.video[data-yt]').forEach(v => v.addEventListener('click', e => {
  if (window.self !== window.top) return;
  e.preventDefault();
  const f = v.querySelector('.video-frame');
  f.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.dataset.yt)}?autoplay=1&rel=0" title="${v.querySelector('.video-title').textContent.replace(/"/g,'&quot;')}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
}));

// Auto-size the AgriPulse interactive architecture iframe
window.addEventListener('message', e => {
  const f = document.querySelector('iframe.ap-embed');
  if (f && e.source === f.contentWindow && e.data && typeof e.data.apH === 'number') f.style.height = Math.ceil(e.data.apH) + 'px';
});

// Auto-size the CropMinder interactive stack iframe
window.addEventListener('message', e => {
  const f = document.querySelector('iframe.cm-embed');
  if (f && e.source === f.contentWindow && e.data && typeof e.data.cmH === 'number') f.style.height = Math.ceil(e.data.cmH) + 'px';
});

// Auto-size the CropMinder system layout iframe
window.addEventListener('message', e => {
  const f = document.querySelector('iframe.ly-embed');
  if (f && e.source === f.contentWindow && e.data && typeof e.data.lyH === 'number') f.style.height = Math.ceil(e.data.lyH) + 'px';
});
