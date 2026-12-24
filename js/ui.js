import { profile, about, skills, projects, moreRepos, experience, leadership, education, contact } from './content.js';

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const SECTIONS = [
  { id: 'gateway', route: '/', span: 'gateway', ms: 12 },
  { id: 'about', route: '/about', span: 'architecture', ms: 34 },
  { id: 'skills', route: '/skills', span: 'services', ms: 51 },
  { id: 'work', route: '/work', span: 'deployments', ms: 88 },
  { id: 'history', route: '/history', span: 'git log', ms: 41 },
  { id: 'community', route: '/community', span: 'community', ms: 37 },
  { id: 'education', route: '/education', span: 'education', ms: 29 },
  { id: 'contact', route: '/contact', span: 'response', ms: 9 },
];

/* ---------- render content ---------- */
const heading = (i, title) => `
  <p class="eyebrow mono">${String(i).padStart(2, '0')} · ${SECTIONS[i].span}</p>
  <h2>${esc(title)}</h2>`;

const linkButtons = profile.links
  .map((l) => `<a class="btn ghost" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`)
  .join('');

// Organisations with one or more roles, used by work history and leadership.
const timeline = (items, highlight) => items.map((o, i) => `
  <li tabindex="0"${highlight ? ` data-hl="${i}"` : ''}>
    <b>${esc(o.company)}</b>
    <span>${esc(o.place)}</span>
    ${o.roles.map(([role, period]) => `<p class="role"><strong>${esc(role)}</strong><small class="mono">${esc(period)}</small></p>`).join('')}
    ${o.note ? `<span>${esc(o.note)}</span>` : ''}
  </li>`).join('');

$('#brand-name').textContent = profile.shortName;
document.title = `${profile.name} — ${profile.role}`;

$('#main').innerHTML = `
<section id="gateway" class="left">
  <div class="panel bare">
    <p class="eyebrow mono"><span class="pulse"></span>${esc(profile.location)}</p>
    <h1>${profile.headline.map((l) => `<span>${esc(l)}</span>`).join(' ')}</h1>
    <p class="lead"><strong>${esc(profile.name)}</strong>, ${esc(profile.role)} at ${esc(profile.company)}. ${esc(profile.intro)}</p>
    <div class="actions">
      <a class="btn" href="#work">View work</a>
      <a class="btn ghost" href="#contact">Get in touch</a>
    </div>
    <p class="hint mono">Scroll to send the request ↓</p>
  </div>
</section>

<section id="about" class="right">
  <div class="panel">
    ${heading(1, about.title)}
    <p>${esc(about.summary[0])}</p>
    <details class="more"><summary class="mono">Read the full summary</summary>
      ${about.summary.slice(1).map((t) => `<p>${esc(t)}</p>`).join('')}
    </details>
    <ul class="rows">
      ${about.layers.map(([n, d], i) => `<li tabindex="0" data-hl="${i}"><b>${esc(n)}</b><span>${esc(d)}</span></li>`).join('')}
    </ul>
    <dl class="stats">
      ${about.stats.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}
    </dl>
  </div>
</section>

<section id="skills" class="left">
  <div class="panel">
    ${heading(2, skills.title)}
    <p>${esc(skills.body)}</p>
    <ul class="rows">
      ${skills.groups.map((g, i) => `<li tabindex="0" data-hl="${i}"><b>${esc(g.name)}</b><span>${g.items.map(esc).join(' · ')}</span></li>`).join('')}
    </ul>
  </div>
</section>

<section id="work" class="right">
  <div class="panel">
    ${heading(3, 'Selected projects.')}
    <p>Hover to reshape the system. Open one for details and code.</p>
    <ul class="rows projects">
      ${projects.map((p, i) => `
      <li><button type="button" data-project="${i}">
        <b>${esc(p.name)}</b>
        <span>${esc(p.kind)}</span>
      </button></li>`).join('')}
    </ul>
    <details class="more"><summary class="mono">${moreRepos.length} more repositories</summary>
      <ul class="tags mono">${moreRepos.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}</a></li>`).join('')}</ul>
    </details>
  </div>
</section>

<section id="history" class="left">
  <div class="panel">
    ${heading(4, experience.title)}
    <ol class="rows">${timeline(experience.jobs, true)}</ol>
  </div>
</section>

<section id="community" class="right">
  <div class="panel">
    ${heading(5, leadership.title)}
    <ol class="rows">${timeline(leadership.orgs, false)}</ol>
  </div>
</section>

<section id="education" class="left">
  <div class="panel">
    ${heading(6, education.title)}
    <ol class="rows">
      ${education.schools.map(([school, degree, period], i) => `
      <li tabindex="0" data-hl="${i}">
        <b>${esc(school)}</b>
        <span>${esc(degree)}</span>
        <small class="mono">${esc(period)}</small>
      </li>`).join('')}
    </ol>
    <h4>Certifications</h4>
    <ul class="certs">${education.certifications.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
  </div>
</section>

<section id="contact" class="centre">
  <div class="panel">
    ${heading(7, contact.title)}
    <p>${esc(contact.body)}</p>
    <div class="actions">
      <a class="btn" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
      <button class="btn ghost" type="button" id="copy-email">Copy</button>
      ${profile.phone ? `<a class="btn ghost" href="tel:${esc(profile.phone)}">${esc(profile.phone)}</a>` : ''}
      ${profile.resumeUrl ? `<a class="btn ghost" href="${esc(profile.resumeUrl)}" download>Résumé</a>` : ''}
      ${linkButtons}
    </div>
  </div>
</section>`;

$('#spans').innerHTML = SECTIONS.map((s, i) => {
  const before = SECTIONS.slice(0, i).reduce((t, x) => t + x.ms, 0);
  const total = SECTIONS.reduce((t, x) => t + x.ms, 0);
  return `<li><a href="#${s.id}" style="--start:${before / total};--len:${s.ms / total}">
    <span class="name">${s.span}</span><span class="bar"><i></i></span></a></li>`;
}).join('');

/* ---------- 3D (loaded separately so the text still works if it fails) ---------- */
let scene = null;
const labels = $('#labels');
labels.innerHTML = skills.groups.map((g) => `<span class="mono">${esc(g.name)}</span>`).join('');

async function start3d() {
  try {
    const { createScene, clusterCentres } = await import('./scene.js');
    scene = createScene($('#scene'), { reducedMotion });
    scene.setTheme(document.documentElement.dataset.theme);
    scene.setRunning(!document.body.classList.contains('reader'));
    const spots = $$('span', labels);
    scene.onFrame(({ camera, group, progress }) => {
      const show = Math.max(0, 1 - Math.abs(progress - 2) * 3);
      labels.style.opacity = show;
      if (!show) return;
      clusterCentres.forEach((c, i) => {
        const v = group.localToWorld(c.clone()).project(camera);
        spots[i].style.transform =
          `translate(-50%, -50%) translate(${(v.x + 1) * innerWidth / 2}px, ${(1 - v.y) * innerHeight / 2}px)`;
      });
    });
    onScroll();
  } catch (err) {
    console.warn('3D scene unavailable:', err);
    document.body.classList.add('no-3d');
  }
}

/* ---------- scroll → progress, trace, route ---------- */
const sections = SECTIONS.map((s) => document.getElementById(s.id));
let active = -1;

function onScroll() {
  const mid = scrollY + innerHeight / 2;
  const centres = sections.map((el) => el.offsetTop + el.offsetHeight / 2);
  let p = 0;
  if (mid >= centres.at(-1)) p = centres.length - 1;
  else if (mid > centres[0]) {
    const i = centres.findIndex((c, k) => mid >= c && mid < centres[k + 1]);
    p = i + (mid - centres[i]) / (centres[i + 1] - centres[i]);
  }
  // The last section can be too short to reach its centre; finish at the page bottom.
  const max = document.documentElement.scrollHeight - innerHeight;
  if (max > 0 && scrollY >= max - 2) p = sections.length - 1;
  scene?.setProgress(p);

  const total = SECTIONS.reduce((t, x) => t + x.ms, 0);
  $('#trace-time').textContent = `${Math.round((p / (sections.length - 1)) * total)} ms`;

  const next = Math.round(p);
  if (next === active) return;
  active = next;
  scene?.setHighlight(-1);
  $('#route').textContent = SECTIONS[active].route;
  $$('#spans a').forEach((a, i) => {
    a.classList.toggle('done', i < active);
    if (i === active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);

// Headings "decode" from binary the first time their section appears.
function decode(el) {
  const text = el.textContent;
  const start = performance.now();
  const step = (now) => {
    const done = Math.floor(((now - start) / 800) * text.length);
    el.textContent = [...text]
      .map((ch, i) => (i < done || ch === ' ' ? ch : Math.random() > 0.5 ? '1' : '0'))
      .join('');
    if (done < text.length) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// Screen readers get the real words while the letters are still scrambled.
for (const h of $$('#main h1, #main h2')) h.setAttribute('aria-label', h.textContent.trim().replace(/\s+/g, ' '));

const seen = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting || e.target.classList.contains('in')) return;
    e.target.classList.add('in');
    if (!reducedMotion) $$('h1 span, h2', e.target).forEach(decode);
  }),
  { threshold: 0.15 },
);
sections.forEach((el) => seen.observe(el));

/* ---------- highlights ---------- */
for (const row of $$('[data-hl]')) {
  const on = () => scene?.setHighlight(Number(row.dataset.hl));
  const off = () => scene?.setHighlight(-1);
  row.addEventListener('pointerenter', on);
  row.addEventListener('focus', on);
  row.addEventListener('pointerleave', off);
  row.addEventListener('blur', off);
}

/* ---------- project drawer ---------- */
const drawer = $('#project');

function openProject(i) {
  const p = projects[i];
  scene?.setProject(p.shape);
  drawer.innerHTML = `
    <button type="button" class="chip mono close" aria-label="Close">Esc ✕</button>
    <p class="eyebrow mono">${esc(p.kind)}</p>
    <h3 id="project-title">${esc(p.name)}</h3>
    <p class="lead">${esc(p.summary)}</p>
    ${p.flow ? `<ol class="flow mono" aria-label="Data flow">${p.flow.map((n) => `<li>${esc(n)}</li>`).join('')}</ol>` : ''}
    <h4>Built with</h4>
    <ul class="tags mono">${p.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    <div class="actions">${p.links.map(([label, url]) => `<a class="btn ghost" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join('')}</div>`;
  $('.close', drawer).onclick = () => drawer.close();
  drawer.showModal();
}

for (const btn of $$('[data-project]')) {
  const i = Number(btn.dataset.project);
  const preview = () => scene?.setProject(projects[i].shape);
  btn.addEventListener('pointerenter', preview);
  btn.addEventListener('focus', preview);
  btn.addEventListener('click', () => openProject(i));
}

/* ---------- theme, reader mode, clipboard ---------- */
const store = {
  get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } },
};

function setTheme(name) {
  document.documentElement.dataset.theme = name;
  scene?.setTheme(name);
  store.set('rain-theme', name);
}
const toggleTheme = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

function setReader(on) {
  const keep = sections[Math.max(active, 0)];
  document.body.classList.toggle('reader', on);
  // Reader mode is the full document, so nothing stays folded away.
  $$('details.more').forEach((d) => { d.open = on; });
  $('#btn-reader').setAttribute('aria-pressed', on);
  scene?.setRunning(!on);
  keep.scrollIntoView({ behavior: 'instant' });
  onScroll();
}
const toggleReader = () => setReader(!document.body.classList.contains('reader'));

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email);
    toast('Email copied');
  } catch {
    toast(profile.email);
  }
}

$('#btn-theme').onclick = toggleTheme;
$('#btn-reader').onclick = toggleReader;
$('#copy-email').onclick = copyEmail;

/* ---------- command palette ---------- */
const palette = $('#palette');
const input = $('#palette-input');
const list = $('#palette-list');
const go = (id) => document.getElementById(id).scrollIntoView();
const commands = [
  ...SECTIONS.map((s) => ({ label: `Go to ${s.route}`, hint: s.span, run: () => go(s.id) })),
  ...projects.map((p, i) => ({ label: `Open ${p.name}`, hint: p.kind, run: () => {
    // Jump instantly: a smooth scroll can be cut short by the dialog opening.
    document.getElementById('work').scrollIntoView({ behavior: 'instant' });
    openProject(i);
  } })),
  { label: 'Toggle theme', hint: 'dark / light', run: toggleTheme },
  { label: 'Toggle reader mode', hint: 'text only, no 3D', run: toggleReader },
  { label: 'Copy email', hint: profile.email, run: copyEmail },
];
let matches = commands, cursor = 0;

function drawPalette() {
  list.innerHTML = matches.length
    ? matches.map((c, i) => `<li><button type="button" data-i="${i}" class="${i === cursor ? 'sel' : ''}">
        <span>${esc(c.label)}</span><small class="mono">${esc(c.hint)}</small></button></li>`).join('')
    : '<li class="empty">No matching command</li>';
  $('.sel', list)?.scrollIntoView({ block: 'nearest' });
}

function openPalette() {
  if (palette.open || drawer.open) return;
  input.value = '';
  matches = commands;
  cursor = 0;
  drawPalette();
  palette.showModal();
}

function run(i) {
  const cmd = matches[i];
  if (!cmd) return;
  palette.close();
  cmd.run();
}

input.addEventListener('input', () => {
  const q = input.value.trim().toLowerCase();
  matches = commands.filter((c) => `${c.label} ${c.hint}`.toLowerCase().includes(q));
  cursor = 0;
  drawPalette();
});
input.addEventListener('keydown', (e) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (step && matches.length) {
    e.preventDefault();
    cursor = (cursor + step + matches.length) % matches.length;
    drawPalette();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    run(cursor);
  }
});
list.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-i]');
  if (btn) run(Number(btn.dataset.i));
});
$('#btn-palette').onclick = openPalette;
addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (palette.open) palette.close();
    else openPalette();
  }
});
// Click on the backdrop closes either dialog.
for (const d of [drawer, palette]) {
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
}

/* ---------- boot ---------- */
const saved = store.get('rain-theme');
setTheme(saved ?? 'dark');
onScroll();
start3d();
