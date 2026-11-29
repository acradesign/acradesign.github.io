/* Renders everything from data.js. You normally don't need to edit this file. */
(() => {
'use strict';
const D = window.SITE;
if (!D) { console.error('data.js not found'); return; }
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const P = D.projects || [];
const byId = id => P.find(p => p.id === id);
const paras = d => [].concat(d || []).map(t => `<p>${esc(t)}</p>`).join('');
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Warm placeholder for missing images */
const ph = seed => {
  let h = 0; for (const c of String(seed)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const r = n => (h = (h * 1664525 + 1013904223) >>> 0, h % n);
  let s = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'><rect width='800' height='1000' fill='#e3c995'/>";
  for (let i = 0; i < 6; i++) { const y = 100 + r(500); s += `<rect x='${r(500)}' y='${y}' width='${80 + r(200)}' height='${1000 - y}' fill='${['#d9b98a','#b4532a','#c9824a','#8a5a3a'][r(4)]}'/>`; }
  s += `<path d='M0 ${600 + r(200)}L800 ${300 + r(200)}' stroke='#5e1a17' stroke-width='2' fill='none'/></svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(s);
};
document.addEventListener('error', e => {
  const t = e.target;
  if (t.tagName === 'IMG' && !t.dataset.fb) { t.dataset.fb = 1; t.removeAttribute('srcset'); t.src = ph(t.getAttribute('src')); }
}, true);
const img = (i, sizes, eager) => `<img src="${esc(i.src)}"${i.srcset ? ` srcset="${esc(i.srcset)}"` : ''} sizes="${sizes}" alt="${esc(i.alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
const cover = p => (p.images && p.images[0]) || { src: '', alt: p.title };

const S = D.site || {};
document.title = `${S.name} — Architecture`;
$('meta[name=description]').content = S.description || '';
$$('[data-bind=name]').forEach(e => e.textContent = S.name);
$('#copy').textContent = `© ${new Date().getFullYear()} ${S.name}. All rights reserved.`;

/* ---------- Lotus mandala ornament (drawn in code, inherits text colour) ---------- */
const mandala = () => {
  const ring = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const petal = (n, r, l, w) => ring(n, i => `<path transform="rotate(${i * 360 / n}) translate(0 -${r})" d="M0 -${l}Q${w} 0 0 ${l}Q-${w} 0 0 -${l}"/>`);
  return '<svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">'
    + `<g class="m1"><circle r="96"/><circle r="90"/>${ring(48, i => `<circle r=".8" cy="-93" transform="rotate(${i * 7.5})" fill="currentColor"/>`)}</g>`
    + `<g class="m2"><circle r="60"/>${petal(24, 75, 15, 9)}</g>`
    + `<g class="m3"><circle r="38"/>${petal(12, 49, 11, 7)}</g>`
    + `<g class="m4"><circle r="16"/>${petal(8, 27, 11, 6)}</g></svg>`;
};
const fillMandalas = () => $$('[data-mandala]:empty').forEach(e => e.innerHTML = mandala());

/* ---------- Scroll reveal (+ stagger, count-up) ---------- */
const countUp = el => $$('dt', el).forEach(d => {
  const m = d.textContent.match(/^(\d+)(.*)$/); if (!m || reduce) return;
  const n = +m[1], t0 = performance.now();
  const f = t => { const k = Math.min((t - t0) / 1400, 1); d.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))) + m[2]; if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
});
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
  if (e.target.classList.contains('stats')) countUp(e.target);
}), { threshold: .15 });
const watch = root => {
  $$('[data-stagger]', root).forEach(p => [...p.children].forEach((c, i) => { c.dataset.reveal = c.dataset.reveal || 'up'; c.style.setProperty('--d', (i * .12) + 's'); }));
  $$('[data-reveal]', root).forEach(el => io.observe(el));
};
let pl = [];
const collect = () => pl = $$('[data-speed],[data-spin]');

/* ---------- Hero slider ---------- */
const feat = P.filter(p => p.featured);
const slides = feat.length ? feat : P.slice(0, 5);
const stage = $('.hero__stage');
const split = t => { const w = t.split(' '); if (w.length < 2) return [t]; const m = Math.ceil(w.length / 2); return [w.slice(0, m).join(' '), w.slice(m).join(' ')]; };
stage.innerHTML = slides.map((p, i) => `
  <article class="slide" data-v="${i % 2 ? 'b' : 'a'}" aria-label="${i + 1} of ${slides.length}">
    <div class="slide__in">
      <div class="slide__imgwrap"><a class="slide__img" href="#/project/${esc(p.id)}" tabindex="-1" aria-hidden="true">${img(cover(p), '(max-width:760px) 60vw, 26vw', i === 0)}</a></div>
      <p class="slide__cat">${esc(p.category)}</p>
      <div class="slide__main">
        <h2 class="slide__title">${split(p.title).map(l => `<span>${esc(l)}</span>`).join('')}</h2>
        <div class="slide__txt"><strong>${esc(p.location)} — ${esc(p.year)}</strong>${esc(p.short)}<br><a class="link" href="#/project/${esc(p.id)}">View project</a></div>
      </div>
    </div>
  </article>`).join('');
$('.hero__social').innerHTML = (S.social || []).map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join('');
$('.hero__count small').textContent = '/' + pad(slides.length);

const sl = $$('.slide', stage), land = $('.land');
let cur = 0, timer;
const setLand = () => {   /* landscape drifts sideways with slide progress; sun moves left-down on slides 2, 4… */
  land.style.setProperty('--p', sl.length > 1 ? cur / (sl.length - 1) : 0);
  land.dataset.v = sl[cur].dataset.v;
};
const go = (n, dir) => {
  const next = (n + sl.length) % sl.length;
  if (next === cur && sl[cur].classList.contains('is-active')) return;
  stage.style.setProperty('--dir', dir ?? (next > cur ? 1 : -1));
  const prev = sl[cur];
  prev.classList.remove('is-active'); prev.classList.add('is-leaving');
  setTimeout(() => prev.classList.remove('is-leaving'), 900);
  cur = next; sl[cur].classList.add('is-active');
  setLand();
  $('.hero__count span').textContent = pad(cur + 1);
  $('.hero__bar i').style.width = ((cur + 1) / sl.length * 100) + '%';
};
if (sl.length) requestAnimationFrame(() => { sl[0].classList.add('is-active'); setLand(); $('.hero__bar i').style.width = (100 / sl.length) + '%'; });
const step = d => { go(cur + d, d); restart(); };
$$('.arrow').forEach(b => b.addEventListener('click', () => step(+b.dataset.dir)));
const restart = () => { clearInterval(timer); if (S.heroAutoplayMs > 0 && !reduce) timer = setInterval(() => go(cur + 1, 1), S.heroAutoplayMs); };
restart();
const hero = $('#home'); let tx = 0, heroVisible = true;
hero.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
hero.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); }, { passive: true });
new IntersectionObserver(([e]) => heroVisible = e.isIntersecting).observe(hero);

/* ---------- Projects grid + filters ---------- */
const grid = $('#grid'), filters = $('.filters');
const cats = ['All', ...new Set(P.map(p => p.category))];
filters.innerHTML = cats.map((c, i) => `<button class="${i ? '' : 'on'}" data-c="${esc(c)}" aria-pressed="${!i}">${esc(c)}</button>`).join('');
const renderGrid = c => {
  grid.innerHTML = P.filter(p => c === 'All' || p.category === c).map((p, i) => `
    <a class="card" href="#/project/${esc(p.id)}" data-reveal="up" style="--d:${(i % 3) * .12}s">
      <figure>${img(cover(p), '(max-width:640px) 90vw, (max-width:1000px) 45vw, 30vw').replace('<img', '<img data-speed=".07"')}</figure>
      <div class="card__meta"><h3>${esc(p.title)}</h3><p>${esc(p.category)} · ${esc(p.location)}, ${esc(p.year)}</p></div>
    </a>`).join('');
  watch(grid); collect();
};
filters.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('button', filters).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
  renderGrid(b.dataset.c);
});

/* ---------- About / Services / Contact ---------- */
const A = D.about || {};
$('#aboutHead').textContent = A.heading || '';
$('#aboutText').innerHTML = paras(A.text);
if (A.image) $('.about__fig').innerHTML = `<div class="mandala" data-mandala data-speed=".1" data-spin=".05"></div>` + img(A.image, '(max-width:900px) 90vw, 440px');
$('#stats').innerHTML = (A.stats || []).map(s => `<div><dt>${esc(s.n)}</dt><dd>${esc(s.l)}</dd></div>`).join('');
$('#stats').dataset.reveal = 'up';
if (D.services && D.services.length) {
  $('#serviceList').innerHTML = D.services.map(s => `<li><div class="mandala" data-mandala></div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('');
} else { $('#services').remove(); $('.nav a[href="#services"]').remove(); }
const C = D.contact || {};
$('#contactHead').textContent = C.heading || '';
$('#contactInfo').innerHTML = `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a><br>${esc(C.phone)}<br>${esc(C.address)}`;
const form = $('#form');
if (C.formAction && C.formAction !== 'netlify') form.action = C.formAction;
form.addEventListener('submit', e => {
  if (C.formAction) return;
  e.preventDefault();
  const f = new FormData(form);
  location.href = `mailto:${C.email}?subject=${encodeURIComponent('Enquiry from ' + f.get('name'))}&body=${encodeURIComponent(f.get('message') + '\n\n' + f.get('email'))}`;
});

/* ---------- Project detail view (#/project/ID) ---------- */
const dt = $('#detail'), lb = $('#lb');
let gallery = [], gi = 0;
const openProject = id => {
  const p = byId(id); if (!p) return closeProject();
  const nx = P[(P.indexOf(p) + 1) % P.length];
  gallery = p.images || [];
  dt.innerHTML = `
    <div class="detail__top"><a class="link" href="#projects" id="back">← All projects</a><span class="eyebrow">${esc(p.category)}</span></div>
    <div class="detail__body">
      <p class="eyebrow">${esc(p.location)} — ${esc(p.year)}</p>
      <h1 class="display">${esc(p.title)}</h1>
      <dl class="meta">
        <div><dt>Location</dt><dd>${esc(p.location)}</dd></div><div><dt>Year</dt><dd>${esc(p.year)}</dd></div><div><dt>Category</dt><dd>${esc(p.category)}</dd></div>
        ${Object.entries(p.details || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>
      <div class="detail__desc">${paras(p.description)}</div>
      <div class="gal">${gallery.map((g, i) => `<button data-i="${i}" aria-label="Open image ${i + 1}">${img(g, i ? '(max-width:760px) 100vw, 48vw' : '100vw', i === 0)}</button>`).join('')}</div>
      <a class="next" href="#/project/${esc(nx.id)}"><span class="eyebrow">Next project</span><div class="display">${esc(nx.title)}</div></a>
    </div>`;
  dt.inert = false; dt.classList.add('open'); dt.scrollTop = 0;
  document.body.classList.add('lock');
  document.title = `${p.title} — ${S.name}`;
  $('#back', dt).focus({ preventScroll: true });
};
const closeProject = () => {
  dt.classList.remove('open'); dt.inert = true; document.body.classList.remove('lock');
  document.title = `${S.name} — Architecture`; closeLb();
};
const route = () => { const m = location.hash.match(/^#\/project\/([\w-]+)/); m ? openProject(m[1]) : closeProject(); };
addEventListener('hashchange', route);

/* Lightbox */
const showLb = i => {
  gi = (i + gallery.length) % gallery.length;
  const g = gallery[gi], im = $('img', lb);
  delete im.dataset.fb; im.srcset = g.srcset || ''; im.sizes = '100vw'; im.src = g.src; im.alt = g.alt || '';
  $('.lb__cap').textContent = `${gi + 1} / ${gallery.length}${g.alt ? ' — ' + g.alt : ''}`;
};
const closeLb = () => { lb.hidden = true; };
dt.addEventListener('click', e => { const b = e.target.closest('.gal button'); if (b) { lb.hidden = false; showLb(+b.dataset.i); } });
$('.lb__x').onclick = closeLb;
$('.lb__n--p').onclick = () => showLb(gi - 1);
$('.lb__n--n').onclick = () => showLb(gi + 1);
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
let lx = 0;
lb.addEventListener('touchstart', e => lx = e.touches[0].clientX, { passive: true });
lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 50) showLb(gi + (dx < 0 ? 1 : -1)); }, { passive: true });
addEventListener('keydown', e => {
  if (!lb.hidden) { if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') showLb(gi + 1); if (e.key === 'ArrowLeft') showLb(gi - 1); return; }
  if (dt.classList.contains('open')) { if (e.key === 'Escape') location.hash = '#projects'; return; }
  if (heroVisible && e.key === 'ArrowRight') step(1);
  if (heroVisible && e.key === 'ArrowLeft') step(-1);
});

/* ---------- Mobile menu + active nav link ---------- */
const burger = $('.burger');
const setMenu = on => { document.body.classList.toggle('menu', on); burger.setAttribute('aria-expanded', on); };
burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu')));
$('#nav').addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
const navLinks = $$('.nav a');
const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => so.observe(s));

/* ---------- Scroll engine: progress bar, header state, parallax, spinning mandalas ----------
   data-speed=".3"  -> element drifts vertically as you scroll (bigger = slower/farther)
   data-spin=".05"  -> element rotates as you scroll (degrees per px)                      */
const hdr = $('.hdr'), bar = $('.progress'); let busy = false;
const frame = () => {
  busy = false;
  const y = scrollY, vh = innerHeight, max = document.documentElement.scrollHeight - vh;
  bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  hdr.classList.toggle('scrolled', y > 30);
  if (reduce) return;
  pl.forEach(el => {
    const p = el.parentElement, r = p.getBoundingClientRect();
    if (r.bottom < -300 || r.top > vh + 300) return;
    if (el.dataset.speed) {
      let py = (r.top + r.height / 2 - vh / 2) * -parseFloat(el.dataset.speed);
      if (p.classList.contains('land')) py = Math.max(0, py);
      el.style.setProperty('--py', py.toFixed(1) + 'px');
    }
    if (el.dataset.spin) el.style.setProperty('--rot', ((y * el.dataset.spin) % 360).toFixed(1) + 'deg');
  });
};
addEventListener('scroll', () => { if (!busy) { busy = true; requestAnimationFrame(frame); } }, { passive: true });
addEventListener('resize', frame);

/* ---------- Init ---------- */
fillMandalas();
renderGrid('All');
watch(document);
fillMandalas();
collect();
frame();
route();
})();
