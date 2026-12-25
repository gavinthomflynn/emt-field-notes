'use strict';
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const main = $('#main');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('emt.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('emt.' + k, JSON.stringify(v)); return true; } catch { return false; } }
};
const unitOf = id => UNITS.find(u => u.id === id);
const areaOf = id => AREAS.find(a => a.id === id);
const unitsIn = area => UNITS.filter(u => u.area === area);

/* ---------- content loading: each unit is its own script, fetched when needed ---------- */
const NOTES = {}, BANK = {}, loading = {};
function addNotes(unit, data) { NOTES[unit] = data; }
function addQuestions(unit, list) {
  const area = unitOf(unit).area;
  BANK[unit] = list.map(q => ({ ...q, unit, area }));
}
function load(kind, id) {
  const have = kind === 'notes' ? NOTES : BANK;
  if (have[id]) return Promise.resolve(have[id]);
  return loading[kind + id] ??= new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = `content/${kind}/${id}.js`;
    s.onload = () => have[id] ? ok(have[id]) : no(new Error(id));
    s.onerror = () => { delete loading[kind + id]; no(new Error(id)); };
    document.head.append(s);
  });
}

/* ---------- routing: #/tab/part/part ---------- */
const views = {};
let leave = null;
function go(path) { location.hash = '#/' + path; }
async function route() {
  const [tab, ...parts] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (location.hash === '#main') return;
  const name = views[tab] ? tab : 'overview';
  if (leave) { leave(); leave = null; }
  $$('.tabs a').forEach(a => a.getAttribute('href') === '#/' + name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  main.className = 'view view-' + name;
  main.onclick = main.onchange = main.oninput = null;
  try { await views[name](...parts); }
  catch (e) {
    console.error(e);
    main.innerHTML = '<h1>This page did not load</h1><p>Check your connection, then reload.</p>';
  }
  const h = $('h1', main);
  document.title = (h ? h.textContent + ' | ' : '') + 'EMT Field Notes';
}
addEventListener('hashchange', async () => { await route(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
addEventListener('DOMContentLoaded', route);

/* ---------- Notes ---------- */
views.notes = async (id, part) => {
  const u = unitOf(id) || unitOf(store.get('unit')) || unitOf('pediatrics');
  store.set('unit', u.id);
  const pick = `<div class="picker"><label for="unit">Unit</label><select id="unit">${AREAS.map(a =>
    `<optgroup label="${a.name}">${unitsIn(a.id).map(x => `<option value="${x.id}"${x === u ? ' selected' : ''}>${x.name}${x.notes ? '' : ' (Not written yet)'}</option>`).join('')}</optgroup>`).join('')}</select>
    ${u.q ? `<a class="btn" href="#/practice/unit/${u.id}">Take the quiz</a>` : ''}</div>`;
  if (!u.notes) {
    main.innerHTML = `${pick}<h1>${u.name}</h1><p class="empty">Not written yet</p>`;
  } else {
    const n = await load('notes', u.id);
    const slug = i => n.sections[i].id || 's' + (i + 1);
    main.innerHTML = `${pick}<h1>${u.name}</h1>
    <div class="notes"><article>
      ${n.sections.map((s, i) => `<section class="sec" id="${slug(i)}"><h2>${s.h}</h2>${s.html}</section>`).join('')}
      ${u.q ? `<p><a class="btn" href="#/practice/unit/${u.id}">Take the quiz</a></p>` : ''}
    </article>
    <nav class="toc" aria-label="On this page"><b>On this page</b><ol>${n.sections.map((s, i) => `<li><button data-to="${slug(i)}">${s.h}</button></li>`).join('')}</ol></nav></div>`;
    $$('[data-widget]', main).forEach(el => widgets[el.dataset.widget]?.(el));
    main.onclick = e => {
      const b = e.target.closest('[data-to]'); if (!b) return;
      const t = document.getElementById(b.dataset.to), h = $('h2', t);
      t.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' });
      h.tabIndex = -1; h.focus({ preventScroll: true });
    };
    const t = part && document.getElementById(part);
    if (t) setTimeout(() => { const h = $('h2', t); t.scrollIntoView(); h.tabIndex = -1; h.focus({ preventScroll: true }); }, 60);
  }
  $('#unit').onchange = e => go('notes/' + e.target.value);
};
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Pictures for notes. src is the path inside images/ without .jpg */
const img = (src, alt) => { const [w, h] = SIZES[src]; return `<img src="images/${src}.jpg" width="${w}" height="${h}" alt="${alt}" loading="lazy">`; };
const fig = (src, alt, cap, cls = '') => `<figure class="${cls}">${img(src, alt)}<figcaption>${cap}</figcaption></figure>`;
/* A skill in numbered pictures: [[src, alt, step], …] */
const steps = list => `<ol class="steps">${list.map(([src, alt, cap]) => `<li>${img(src, alt)}<p>${cap}</p></li>`).join('')}</ol>`;

/* Interactive pieces that notes can place with <div data-widget="name"></div> */
const widgets = {};

/* Normal vital signs by age */
const VITALS = [
  { stage: 'Newborn', ages: 'birth to 1 month', to: 1 / 12, rr: '30–60', hr: '100–205', bp: '67–84' },
  { stage: 'Infant', ages: '1 month to 1 year', to: 1, rr: '30–53', hr: '100–180', bp: '72–104' },
  { stage: 'Toddler', ages: '1 to 3 years', to: 3, rr: '22–37', hr: '98–140', bp: '86–106' },
  { stage: 'Preschool age', ages: '3 to 6 years', to: 6, rr: '20–28', hr: '80–120', bp: '89–112' },
  { stage: 'School age', ages: '6 to 12 years', to: 12, rr: '18–25', hr: '75–118', bp: '97–115' },
  { stage: 'Adolescent', ages: '12 to 18 years', to: 99, rr: '12–20', hr: '60–100', bp: '110–119' }];
widgets.tape = el => {
  const A = [['New', 0], ['2 mo', 2 / 12], ['6 mo', .5], ['1 yr', 1], ['2', 2], ['3', 3], ['4', 4], ['5', 5], ['6', 6], ['8', 8], ['10', 10], ['12', 12], ['16', 16]], n = A.length;
  el.className = 'tape';
  el.innerHTML = `<p class="tage"><b></b> <span></span></p>
    <div class="ruler"><i class="fill"></i><ol aria-hidden="true">${A.map(a => `<li>${a[0]}</li>`).join('')}</ol><input type="range" min="0" max="${n - 1}" value="6" aria-label="Child's age"></div>
    <dl>${[['rr', 'Breaths per minute'], ['hr', 'Pulse per minute, awake'], ['bp', 'Systolic range'], ['low', 'Too low if under']].map(([k, t]) => `<div><dt>${t}</dt><dd data-k="${k}"></dd></div>`).join('')}</dl>`;
  const r = $('input', el);
  const draw = () => {
    const i = +r.value, a = A[i][1], v = VITALS.find(x => a < x.to);
    const age = a === 0 ? 'Newborn' : a < 1 ? Math.round(a * 12) + ' months old' : a === 1 ? '1 year old' : a + ' years old';
    const low = a === 0 ? 60 : a < 1 ? 70 : a <= 10 ? 70 + 2 * a : 90;
    $('.fill', el).style.width = (i + .5) / n * 100 + '%';
    $$('li', el).forEach((l, j) => l.classList.toggle('on', j === i));
    $('b', el).textContent = age;
    $('span', el).textContent = a ? v.stage : '';
    for (const k of ['rr', 'hr', 'bp']) $(`[data-k=${k}]`, el).textContent = v[k];
    $('[data-k=low]', el).textContent = low;
    r.setAttribute('aria-valuetext', `${age}. Breaths ${v.rr}, pulse ${v.hr}, systolic ${v.bp}, too low under ${low}`);
  };
  r.oninput = draw;
  draw();
};

/* The assessment triangle, with three sides you can choose */
widgets.triangle = el => {
  const T = {
    a: ['Appearance', '188,4 20,295 188,198', '<p>Shows how well the brain is getting blood and oxygen. Check it with <b>TICLS</b>:</p><ul><li><b>Tone</b>: moving well, or limp?</li><li><b>Interactiveness</b>: reaches for a toy, or ignores everyone?</li><li><b>Consolability</b>: can a parent settle the child?</li><li><b>Look or gaze</b>: follows a face, or stares blankly?</li><li><b>Speech or cry</b>: strong, or weak and high-pitched?</li></ul><p>A limp child who will not make eye contact may be critically ill.</p>'],
    b: ['Work of breathing', '188,4 357,295 188,198', '<ul><li>Grunting, wheezing or stridor</li><li>Retractions between the ribs or at the breastbone</li><li>Neck muscles pulling above the collarbones</li><li>Nasal flaring</li><li>Head bobbing</li><li>Fast breathing</li><li>Tripod position, mostly in older children</li></ul><p>If retractions fade while the child gets sleepier, the child is failing, not improving.</p>'],
    c: ['Circulation to the skin', '20,295 357,295 188,198', '<ul><li><b>Pale</b>: an early sign that vessels in the skin have narrowed</li><li><b>Mottled</b>: patchy color from poor perfusion</li><li><b>Blue</b>: a late sign. Do not wait for it before giving oxygen</li></ul><p>In darker skin, look inside the lower eyelid and check capillary refill. The skin may look ashen or gray.</p>']
  };
  el.className = 'pat';
  el.innerHTML = `<div class="patfig">${img('pediatrics/triangle', 'Triangle with three sides: appearance, work of breathing, circulation to skin')}
    <svg viewBox="0 0 363 326" role="group" aria-label="Choose a side of the triangle">${Object.entries(T).map(([k, t]) => `<polygon points="${t[1]}" data-s="${k}" role="button" tabindex="0" aria-label="${t[0]}"/>`).join('')}</svg></div><div class="patsay" aria-live="polite"></div>`;
  const pick = k => {
    $$('polygon', el).forEach(p => p.setAttribute('aria-pressed', p.dataset.s === k));
    $('.patsay', el).innerHTML = `<h3>${T[k][0]}</h3>${T[k][2]}`;
  };
  $$('polygon', el).forEach(p => {
    p.onclick = () => pick(p.dataset.s);
    p.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(p.dataset.s); } };
  });
  pick('a');
};

/* ---------- saved results: the one record that Practice, Overview and Calendar all read ----------
   { id, ts, date, type: unit|section|full|retry, unit, area, score, total, secs,
     missed: [question ids], asked: [question ids], byUnit: { unit: [right, total] } } */
const LIMIT = 7200;
const results = () => store.get('results', []);
const iso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const at = s => new Date(s + 'T12:00');
const shortDate = s => at(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const pct = r => Math.round(r.score / r.total * 100);
const clock = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const keyOf = r => r.type === 'unit' ? 'unit/' + r.unit : r.type === 'section' ? 'section/' + r.area : r.type;
const unitOfQ = qid => qid.slice(0, qid.lastIndexOf('-'));
const runName = r => ({ unit: () => unitOf(r.unit).name + ' quiz', section: () => areaOf(r.area).name + ' section test', full: () => 'Full practice exam', retry: () => 'Missed questions' })[r.type]();

/* last outcome of every question asked so far: true if it was right the last time */
function outcomes() {
  const h = {};
  for (const r of [...results()].sort((a, b) => a.ts - b.ts)) for (const q of r.asked || []) h[q] = !r.missed.includes(q);
  return h;
}
const missedNow = () => Object.entries(outcomes()).filter(([q, ok]) => !ok && unitOf(unitOfQ(q))?.q).map(([q]) => q);
const areaCount = a => unitsIn(a).reduce((s, u) => s + u.q, 0);
const canSection = a => areaCount(a) >= 25;
const canFull = () => AREAS.every(a => areaCount(a.id) >= a.n);

const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* New questions first, then ones missed last time, then the ones not asked for the longest. */
function choose(list, n) {
  const h = outcomes(), last = {};
  results().forEach(r => (r.asked || []).forEach(q => { last[q] = Math.max(last[q] || 0, r.ts); }));
  const rank = q => h[q.id] === undefined ? 0 : h[q.id] ? last[q.id] : 1;
  return shuffle(list).sort((a, b) => rank(a) - rank(b)).slice(0, n);
}
/* Take turns between units so one large unit cannot fill a test. */
function spread(units, n) {
  const piles = shuffle(units).map(u => choose(BANK[u.id], n)), out = [];
  while (out.length < n && piles.some(p => p.length)) for (const p of piles) if (p.length && out.length < n) out.push(p.shift());
  return shuffle(out);
}

async function buildRun(type, id) {
  const bank = units => Promise.all(units.filter(u => u.q).map(u => load('questions', u.id)));
  let qs;
  if (type === 'unit') { await bank([unitOf(id)]); qs = choose(BANK[id], 10); }
  else if (type === 'section') { const us = unitsIn(id).filter(u => u.q); await bank(us); qs = spread(us, 25); }
  else if (type === 'full') { await bank(UNITS); qs = shuffle(AREAS.flatMap(a => spread(unitsIn(a.id).filter(u => u.q), a.n))); }
  else {
    const ids = shuffle(missedNow()).slice(0, 25);
    await bank([...new Set(ids.map(unitOfQ))].map(unitOf));
    qs = ids.map(findQ).filter(Boolean);
  }
  return {
    type, unit: type === 'unit' ? id : null, area: type === 'unit' ? unitOf(id).area : type === 'section' ? id : null,
    ids: qs.map(q => q.id), i: 0, secs: 0, picks: {}, checked: false,
    show: Object.fromEntries(qs.map(q => { let o = shuffle(q.o.map((_, i) => i)); while (q.t === 'order' && o.every((x, i) => x === i)) o = shuffle(o); return [q.id, o]; }))
  };
}
const findQ = id => BANK[unitOfQ(id)]?.find(q => q.id === id);
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
/* For 'order', options are written in the correct order, so the answer is 0, 1, 2... */
const isRight = (q, pick) => !!pick && (q.t === 'order' ? pick.every((x, i) => x === i) : same([...pick].sort(), [...q.a].sort()));

/* ---------- Practice ---------- */
views.practice = async (type, id) => {
  if (!type) return practiceList();
  if (type === 'result') return resultPage(+id);
  const key = type + (id ? '/' + id : '');
  const open = store.get('run', null);
  if (open && keyOf(open) !== key) {
    main.innerHTML = `<h1>Unfinished: ${runName(open)}</h1><p>You stopped at question ${open.i + 1} of ${open.ids.length}.</p>
      <p class="acts"><a class="btn" href="#/practice/${keyOf(open)}">Continue it</a><button class="btn plain" id="drop">Discard it and start the new one</button></p>`;
    $('#drop').onclick = () => { store.set('run', null); route(); };
    return;
  }
  const ok = type === 'unit' ? unitOf(id)?.q : type === 'section' ? areaOf(id) && canSection(id) : type === 'full' ? canFull() : type === 'retry' ? open || missedNow().length : false;
  if (!ok) {
    main.innerHTML = `<h1>${type === 'retry' ? 'No missed questions' : 'No questions here yet'}</h1><p><a class="btn" href="#/practice">Back to Practice</a></p>`;
    return;
  }
  const run = open || await buildRun(type, id);
  await Promise.all([...new Set(run.ids.map(unitOfQ))].map(u => load('questions', u)));
  store.set('run', run);
  play(run);
};

function practiceList() {
  const all = results(), open = store.get('run', null), miss = missedNow().length;
  const row = (key, name, meta, ready, why) => {
    const rs = all.filter(r => keyOf(r) === key), last = rs[rs.length - 1];
    const best = rs.length ? Math.max(...rs.map(pct)) : null;
    return `<li class="prow"><div class="pname"><b>${name}</b><span>${meta}</span></div>
      ${last ? `<dl><div><dt>Last</dt><dd>${pct(last)}%</dd></div><div><dt>Best</dt><dd>${best}%</dd></div><div><dt>Date</dt><dd>${shortDate(last.date)}</dd></div></dl>` : `<span class="none">${ready ? 'Not taken yet' : why}</span>`}
      ${ready ? `<a class="btn plain" href="#/practice/${key}" aria-label="${last ? 'Take again' : 'Start'}: ${name}">${last ? 'Take again' : 'Start'}</a>` : ''}</li>`;
  };
  main.innerHTML = `<h1>Practice</h1>
    ${open ? `<section class="active"><div><b>${runName(open)}</b><span>Question ${open.i + 1} of ${open.ids.length}</span></div><a class="btn" href="#/practice/${keyOf(open)}">Continue</a></section>` : ''}
    <ul class="rows top-rows">
      ${row('full', 'Full practice exam', '100 questions, 2 hours', canFull(), 'Opens when every area has enough questions')}
      ${row('retry', 'Retry missed questions', miss ? plural(miss, 'question') + ' to go back over' : 'Questions you miss collect here', miss > 0, 'None to retry')}
    </ul>
    ${AREAS.map(a => `<section class="parea"><h2>${a.name}</h2><ul class="rows">
      ${row('section/' + a.id, 'Section test', '25 questions from this area', canSection(a.id), 'Opens at 25 questions')}
      ${unitsIn(a.id).map(u => row('unit/' + u.id, u.name, 'Unit quiz, 10 questions', u.q > 0, 'Not written yet')).join('')}</ul></section>`).join('')}
    <section class="parea"><h2>Your saved scores</h2><p>Scores are kept in this browser only. Export a copy now and then, or to move to another device.</p>
      <p class="acts"><button class="btn" id="exp">Export scores</button><label class="btn plain">Import scores<input type="file" id="imp" accept=".json,application/json"></label></p><p id="msg" role="status"></p></section>`;
  $('#exp').onclick = exportAll;
  $('#imp').onchange = importAll;
}

function exportAll() {
  const data = { app: 'emt-field-notes', version: 1, exported: new Date().toISOString(), results: results(), tasks: store.get('tasks', {}) };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' }));
  a.download = `emt-field-notes-${iso()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  $('#msg').textContent = `Exported ${plural(data.results.length, 'result')}.`;
}
const isIds = x => Array.isArray(x) && x.every(q => typeof q === 'string');
const validResult = r => r && ['unit', 'section', 'full', 'retry'].includes(r.type) && Number.isFinite(r.ts) && /^\d{4}-\d\d-\d\d$/.test(r.date)
  && Number.isInteger(r.score) && Number.isInteger(r.total) && r.total > 0 && r.score >= 0 && r.score <= r.total && Number.isFinite(r.secs)
  && isIds(r.missed) && isIds(r.asked) && r.byUnit && Object.entries(r.byUnit).every(([u, v]) => unitOf(u) && Array.isArray(v) && v.length === 2 && v.every(Number.isInteger))
  && (r.type !== 'unit' || unitOf(r.unit)) && (r.type !== 'section' || areaOf(r.area));
async function importAll(e) {
  const f = e.target.files[0]; if (!f) return;
  let text;
  try {
    const d = JSON.parse(await f.text());
    if (d.app !== 'emt-field-notes' || !Array.isArray(d.results)) throw 0;
    const mine = results(), have = new Set(mine.map(r => r.ts)), add = d.results.filter(r => validResult(r) && !have.has(r.ts));
    const saved = store.set('results', [...mine, ...add].sort((a, b) => a.ts - b.ts));
    const tasks = Object.fromEntries(Object.entries(d.tasks || {}).filter(([k, v]) => typeof v === 'boolean'));
    store.set('tasks', { ...tasks, ...store.get('tasks', {}) });
    text = saved ? `Imported ${plural(add.length, 'new result')}.` : 'This browser would not save the scores. Check that storage is allowed.';
  } catch { text = 'That file is not an EMT Field Notes export.'; }
  practiceList();
  $('#msg').textContent = text;
}

/* one question at a time */
function play(run) {
  const learn = run.type === 'unit' || run.type === 'retry';
  let last = Date.now();
  const spend = () => { const n = Date.now(); run.secs += (n - last) / 1000; last = n; };
  const timer = setInterval(() => {
    spend();
    const el = $('#clock'); if (el) el.textContent = run.type === 'full' ? clock(LIMIT - run.secs) + ' left' : clock(run.secs);
    if (run.type === 'full' && run.secs >= LIMIT) finish();
    else if (Math.round(run.secs) % 5 === 0) store.set('run', run);
  }, 1000);
  const stop = () => { clearInterval(timer); removeEventListener('keydown', keys); };
  leave = () => { stop(); if (store.get('run', null)) { spend(); store.set('run', run); } };

  function finish() {
    stop(); leave = null;
    run.secs = run.type === 'full' ? Math.min(run.secs, LIMIT) : run.secs;
    const byUnit = {}, missed = [];
    for (const id of run.ids) {
      const q = findQ(id), ok = isRight(q, run.picks[id]), b = byUnit[q.unit] ??= [0, 0];
      b[1]++; ok ? b[0]++ : missed.push(id);
    }
    const ts = Date.now();
    const r = { id: 'r' + ts, ts, date: iso(), type: run.type, unit: run.unit, area: run.area, score: run.ids.length - missed.length, total: run.ids.length, secs: Math.round(run.secs), missed, asked: run.ids, byUnit, picks: run.picks };
    /* answers are kept only for the newest result, to show the review page */
    const saved = store.set('results', [...results().map(({ picks, ...x }) => x), r]);
    store.set('run', null);
    if (!saved) alertSave();
    swapTo('practice/result/' + ts);
  }
  const swapTo = p => location.replace('#/' + p);

  function draw(focus) {
    const q = findQ(run.ids[run.i]), order = run.show[q.id], end = run.i === run.ids.length - 1;
    const done = run.checked;
    main.innerHTML = `<div class="q">
      <div class="qhead"><span>${runName(run)}</span><span id="clock" class="num">${run.type === 'full' ? clock(LIMIT - run.secs) + ' left' : clock(run.secs)}</span></div>
      <progress max="${run.ids.length}" value="${run.i + (done ? 1 : 0)}" aria-label="Progress"></progress>
      <h1 class="qn">Question ${run.i + 1} of ${run.ids.length}</h1>
      <p class="stem" id="stem">${q.q}</p>
      <div id="opts"></div>
      <div class="acts" id="acts"></div><div id="why" aria-live="polite"></div>
      <p class="leave"><a href="#/practice">Save and leave</a></p></div>`;
    const box = $('#opts'), acts = $('#acts');
    const btn = (t, fn) => { acts.innerHTML = `<button class="btn" id="next">${t}</button>`; $('#next').onclick = fn; return $('#next'); };
    const advance = () => { if (end) return finish(); run.i++; run.checked = false; store.set('run', run); draw(true); scrollTo(0, 0); };
    const check = () => {
      if (!learn) return advance();
      run.checked = true; spend(); store.set('run', run); draw(); $('#next').focus({ preventScroll: true });
      const w = $('#why').getBoundingClientRect(); if (w.bottom > innerHeight) $('#next').scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
    };
    if (done) {
      const ok = isRight(q, run.picks[q.id]);
      box.innerHTML = answerHTML(q, run.picks[q.id], order);
      $('#why').innerHTML = `<div class="why ${ok ? 'ok' : 'no'}"><h2>${ok ? 'Correct' : 'Not quite'}</h2><p>${q.w}</p></div>`;
      $('#why').after(acts);
      btn(end ? 'See results' : 'Next question', advance);
    } else if (q.t === 'order') {
      run.picks[q.id] ??= [...order];
      const list = foc => {
        const p = run.picks[q.id];
        box.innerHTML = `<p class="hint">Put these in order, first step at the top</p><ol class="ord" aria-labelledby="stem">${p.map((o, i) => `<li draggable="true" tabindex="0" data-i="${i}" aria-label="${i + 1}. ${esc(plain(q.o[o]))}. Use the up and down arrow keys to move."><b>${i + 1}</b><span>${q.o[o]}</span><span class="mv"><button tabindex="-1" data-d="-1" aria-label="Move up" ${i ? '' : 'disabled'}>↑</button><button tabindex="-1" data-d="1" aria-label="Move down" ${i < p.length - 1 ? '' : 'disabled'}>↓</button></span></li>`).join('')}</ol>`;
        if (foc != null) $$('li', box)[foc].focus();
      };
      const move = (i, j) => { const p = run.picks[q.id]; if (j < 0 || j >= p.length || i === j) return; p.splice(j, 0, p.splice(i, 1)[0]); store.set('run', run); list(j); };
      list();
      let from = null;
      box.onclick = e => { const b = e.target.closest('[data-d]'); if (b) { const i = +b.closest('li').dataset.i; move(i, i + +b.dataset.d); } };
      box.onkeydown = e => { const li = e.target.closest('li'); if (li && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); move(+li.dataset.i, +li.dataset.i + (e.key === 'ArrowUp' ? -1 : 1)); } };
      box.ondragstart = e => { from = +e.target.closest('li').dataset.i; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', ''); };
      box.ondragover = e => { if (from !== null) e.preventDefault(); };
      box.ondrop = e => { e.preventDefault(); const li = e.target.closest('li'); if (li && from !== null) move(from, +li.dataset.i); from = null; };
      btn(learn ? 'Check answer' : end ? 'Finish' : 'Next question', check);
    } else {
      const many = q.t === 'many', pick = run.picks[q.id] || [];
      box.innerHTML = `${many ? `<p class="hint">Choose ${['', 'one', 'two', 'three', 'four', 'five'][q.a.length]}</p>` : ''}<fieldset aria-labelledby="stem">${order.map((o, n) => `<label class="opt"><input type="${many ? 'checkbox' : 'radio'}" name="o" value="${o}" ${pick.includes(o) ? 'checked' : ''}><kbd>${n + 1}</kbd><span>${q.o[o]}</span></label>`).join('')}</fieldset>`;
      const go = btn(learn ? 'Check answer' : end ? 'Finish' : 'Next question', check);
      const upd = () => { const c = $$('input:checked', box).map(x => +x.value); run.picks[q.id] = c; go.disabled = c.length !== q.a.length; store.set('run', run); };
      box.onchange = upd; upd();
    }
    if (focus) { const h = $('h1', main); h.tabIndex = -1; h.focus({ preventScroll: true }); }
  }
  function keys(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^[1-9]$/.test(e.key)) { const x = $$('#opts input')[e.key - 1]; if (x) { x.click(); x.focus(); } }
    else if (e.key === 'Enter' && !e.target.closest('button,a')) { const b = $('#next'); if (b && !b.disabled) { e.preventDefault(); b.click(); } }
  }
  addEventListener('keydown', keys);
  draw();
}
const plain = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
const alertSave = () => { const p = document.createElement('p'); p.className = 'toast'; p.setAttribute('role', 'alert'); p.textContent = 'This browser would not save your score. Check that storage is allowed.'; document.body.append(p); setTimeout(() => p.remove(), 9000); };

/* a question with its right answer marked, used after checking and on the results page */
function answerHTML(q, pick, order = q.o.map((_, i) => i)) {
  if (q.t === 'order') return `<p class="hint">Correct order</p><ol class="ord done">${q.o.map((o, i) => { const was = pick ? pick.indexOf(i) : -1; return `<li class="${was === i ? 'right' : 'miss'}"><b>${i + 1}</b><span>${o}</span><small>${was === i ? 'Correct' : was < 0 ? '' : 'You put this ' + ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth'][was]}</small></li>`; }).join('')}</ol>`;
  return `<ul class="ans">${order.map(o => { const good = q.a.includes(o), mine = pick?.includes(o); return `<li class="${good ? 'right' : mine ? 'miss' : ''}"><span>${q.o[o]}</span>${good || mine ? `<small>${good ? (mine ? 'Correct, your answer' : 'Correct answer') : 'Your answer'}</small>` : ''}</li>`; }).join('')}</ul>`;
}

async function resultPage(ts) {
  const r = results().find(x => x.ts === ts);
  if (!r) return practiceList();
  await Promise.all([...new Set(r.asked.map(unitOfQ))].filter(u => unitOf(u)?.q).map(u => load('questions', u)));
  const areas = AREAS.map(a => [a, Object.entries(r.byUnit).filter(([u]) => unitOf(u).area === a.id).reduce((s, [, v]) => [s[0] + v[0], s[1] + v[1]], [0, 0])]).filter(([, v]) => v[1]);
  const split = r.type === 'full' ? areas.map(([a, v]) => [a.name, v]) : r.type === 'unit' ? [] : Object.entries(r.byUnit).map(([u, v]) => [unitOf(u).name, v]);
  const item = id => { const q = findQ(id); return q ? `<details class="rev" ${r.missed.includes(id) ? 'open' : ''}><summary>${q.q}</summary>${answerHTML(q, r.picks?.[id])}<p>${q.w}</p></details>` : ''; };
  const right = r.asked.filter(q => !r.missed.includes(q));
  main.innerHTML = `<h1>${r.score} of ${r.total} correct</h1>
    <dl class="tiles"><div><dt>Score</dt><dd>${pct(r)}%</dd></div><div><dt>Time taken</dt><dd>${clock(r.secs)}</dd></div><div><dt>${{ unit: 'Unit quiz', section: 'Section test', full: 'Exam', retry: 'Retry' }[r.type]}</dt><dd class="words">${r.unit ? unitOf(r.unit).name : r.area ? areaOf(r.area).name : r.type === 'full' ? 'Full practice exam' : 'Missed questions'}</dd></div></dl>
    <p class="acts">${r.missed.length ? '<a class="btn" href="#/practice/retry">Retry missed questions</a>' : ''}${r.unit && unitOf(r.unit).notes ? `<a class="btn plain" href="#/notes/${r.unit}">Read the notes</a>` : ''}<a class="btn plain" href="#/practice">Back to Practice</a></p>
    ${split.length > 1 ? `<section class="parea"><h2>${r.type === 'full' ? 'By exam area' : 'By unit'}</h2><table class="split"><tbody>${split.map(([n, v]) => `<tr><th>${n}</th><td>${v[0]} of ${v[1]}</td><td>${Math.round(v[0] / v[1] * 100)}%</td></tr>`).join('')}</tbody></table></section>` : ''}
    ${r.missed.length ? `<section class="parea"><h2>Missed</h2>${r.missed.map(item).join('')}</section>` : ''}
    ${right.length ? `<section class="parea"><h2>Correct</h2>${right.map(item).join('')}</section>` : ''}`;
}

/* ---------- plan tasks, shared by Overview and Calendar ---------- */
const TASKS = Object.entries(PLAN).flatMap(([date, list]) => list.map(([kind, ref = '', label], i) => {
  const key = kind === 'quiz' ? 'unit/' + ref : kind === 'section' ? 'section/' + ref : ['full', 'retry'].includes(kind) ? kind : null;
  const name = label || ({ notes: () => unitOf(ref).name, quiz: () => unitOf(ref).name + ' quiz', section: () => areaOf(ref).name + ' section test', full: () => 'Full practice exam', retry: () => 'Retry missed questions' })[kind]();
  const href = { notes: 'notes/' + ref, quiz: 'practice/' + key, section: 'practice/' + key, full: 'practice/full', retry: 'practice/retry', drugs: 'drugs/' + ref, overview: 'overview' }[kind];
  return { id: `${date}:${kind}:${ref || i}`, date, kind, key, name, href };
}));
/* A quiz or test checks itself off. If it is planned twice, a result counts for the latest planned day it falls on or after. */
function taskDone(t, all = results(), ticks = store.get('tasks', {})) {
  if (!t.key) return !!ticks[t.id];
  const days = TASKS.filter(x => x.key === t.key).map(x => x.date), i = days.indexOf(t.date);
  return all.some(r => keyOf(r) === t.key && (i === 0 || r.date >= days[i]) && (i === days.length - 1 || r.date < days[i + 1]));
}
function taskHTML(t) {
  const done = taskDone(t);
  const mark = t.key ? `<span class="auto${done ? ' on' : ''}" role="img" aria-label="${done ? 'Finished' : 'Checks itself off when finished'}">${done ? '✓' : ''}</span>`
    : `<input type="checkbox" data-task="${t.id}" aria-label="Done: ${t.name}"${done ? ' checked' : ''}>`;
  return `<li class="task${done ? ' done' : ''}">${mark}${t.href ? `<a href="#/${t.href}">${t.name}</a>` : `<span>${t.name}</span>`}</li>`;
}
function tick(e) {
  const id = e.target.dataset?.task; if (!id) return false;
  store.set('tasks', { ...store.get('tasks', {}), [id]: e.target.checked });
  e.target.closest('li').classList.toggle('done', e.target.checked);
  return true;
}
const daysLeft = () => Math.round((at(DEADLINE) - at(iso())) / 864e5);

/* ---------- Overview ---------- */
const addDays = (s, n) => { const d = at(s); d.setDate(d.getDate() + n); return iso(d); };
views.overview = () => {
  const all = results(), left = daysLeft(), now = iso();
  const list = TASKS.filter(t => t.date === now), next = Object.keys(PLAN).find(d => d > now && PLAN[d].length);
  const show = list.length ? list : next ? TASKS.filter(t => t.date === next) : [];
  const head = left > 1 ? `${left} days left` : left === 1 ? '1 day left' : left === 0 ? 'Exam deadline today' : 'The deadline has passed';
  const tasks = show.length ? `<section><h2>${list.length ? 'Today' : 'Starts ' + at(next).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</h2><ul class="tasks">${show.map(taskHTML).join('')}</ul></section>` : '';
  if (!all.length) {
    const first = [unitOf(show.find(t => t.kind === 'quiz')?.key.slice(5)), unitOf('pediatrics'), ...UNITS].find(u => u?.q);
    main.innerHTML = `<h1>${head}</h1><div class="two">${tasks}<section><h2>Your scores</h2><p class="empty">No results yet</p>${first ? `<p><a class="btn" href="#/practice/unit/${first.id}">Take your first quiz</a></p>` : ''}</section></div>`;
    main.onchange = tick;
    return;
  }
  const span = store.get('span', 'all');
  main.innerHTML = `<h1>${head}</h1>
    <div class="two">${tasks}<section><h2>Questions answered per day</h2><p class="unit">Last 14 days</p>${dayChart(all)}</section></div>
    <div class="scope"><h2>Scores</h2><fieldset class="seg"><legend class="vh">Time range for the score graphs</legend>
      ${[['week', 'Last 7 days'], ['all', 'All time']].map(([v, t]) => `<label><input type="radio" name="span" value="${v}"${span === v ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset></div>
    <div id="graphs"></div>`;
  const draw = () => {
    const w = store.get('span', 'all') === 'week';
    const rs = all.filter(r => r.type !== 'retry' && (!w || r.date >= addDays(now, -6)));
    $('#graphs').innerHTML = rs.length ? graphs(rs) : '<p class="empty">No quizzes or tests in the last 7 days</p>';
    if (rs.length) lineChart($('#line'), rs);
  };
  main.onchange = e => { if (tick(e)) return; if (e.target.name === 'span') { store.set('span', e.target.value); draw(); } };
  draw(); hoverBars($('.days'));
  const ro = new ResizeObserver(() => { const el = $('#line'); if (el && el.clientWidth !== +el.dataset.w) draw(); });
  ro.observe(main);
  leave = () => { ro.disconnect(); tip(); };
};

function tally(rs, group) {
  const t = {};
  for (const r of rs) for (const [u, [a, b]] of Object.entries(r.byUnit)) { const k = group(u), x = t[k] ??= [0, 0]; x[0] += a; x[1] += b; }
  return t;
}
function graphs(rs) {
  const byArea = tally(rs, u => unitOf(u).area), byUnit = tally(rs, u => u);
  const p = ([a, b]) => Math.round(a / b * 100);
  const units = Object.entries(byUnit).map(([u, v]) => [unitOf(u), p(v), v[1]]).sort((a, b) => a[1] - b[1] || b[2] - a[2]);
  return `<section class="chart"><h3>Score over time</h3><p class="unit">Each point is one quiz or test</p><div id="line"></div>
      <details class="astable"><summary>Show as a table</summary><table><thead><tr><th>Date</th><th>Quiz or test</th><th>Score</th></tr></thead><tbody>${rs.map(r => `<tr><td>${shortDate(r.date)}</td><td><a href="#/practice/result/${r.ts}">${runName(r)}</a></td><td>${pct(r)}%</td></tr>`).join('')}</tbody></table></details></section>
    <section class="chart"><h3>Exam areas</h3><div class="arows"><div class="ahead" aria-hidden="true"><span></span><span>Your average score</span><span>Share of the real exam</span></div><ul>
      ${AREAS.map(a => { const v = byArea[a.id], s = v && p(v); return `<li><a href="#/practice/section/${a.id}"><b>${a.name}</b>
        <span class="track" role="img" aria-label="Your average score: ${v ? s + '%' : 'no results yet'}">${v ? `<i style="width:${s}%"></i>` : ''}<em>${v ? s + '%' : 'No results yet'}</em></span>
        <span class="track share" role="img" aria-label="Share of the real exam: ${a.lo} to ${a.hi}%"><i style="width:${a.hi}%"></i><em>${a.lo}–${a.hi}%</em></span></a></li>`; }).join('')}</ul></div></section>
    <section class="chart"><h3>Units, weakest to strongest</h3><ul class="urows">
      ${units.map(([u, s, n]) => `<li><a href="#/practice/unit/${u.id}"><b>${u.name}</b><span class="track"><i style="width:${s}%"></i><em>${s}%</em></span><small>${plural(n, 'question')}</small></a></li>`).join('')}</ul></section>`;
}

/* small tooltip shared by the graphs */
let tipEl;
function tip(html, x, y) {
  if (!html) { if (tipEl) tipEl.hidden = true; return; }
  if (!tipEl) { tipEl = document.createElement('div'); tipEl.className = 'tip'; tipEl.setAttribute('aria-hidden', 'true'); document.body.append(tipEl); }
  tipEl.innerHTML = html; tipEl.hidden = false;
  const w = tipEl.offsetWidth;
  tipEl.style.left = Math.min(innerWidth - w - 8, Math.max(8, x - w / 2)) + 'px';
  tipEl.style.top = Math.max(8, y - tipEl.offsetHeight - 12) + 'px';
}

function dayChart(all) {
  const now = iso(), days = Array.from({ length: 14 }, (_, i) => addDays(now, i - 13));
  const n = days.map(d => all.filter(r => r.date === d).reduce((s, r) => s + r.total, 0)), max = Math.max(...n, 10);
  return `<ol class="days">${days.map((d, i) => `<li data-tip="<b>${plural(n[i], 'question')}</b><br>${shortDate(d)}"><span class="vh">${shortDate(d)}: ${plural(n[i], 'question')}</span><em aria-hidden="true">${n[i] && (n[i] === Math.max(...n) || i === 13) ? n[i] : ''}</em><i style="height:${n[i] / max * 150}px"></i><small aria-hidden="true">${i === 13 ? 'Today' : (13 - i) % 3 === 0 ? shortDate(d) : ''}</small></li>`).join('')}</ol>`;
}
function hoverBars(el) {
  el.onpointermove = e => { const li = e.target.closest('li'); if (!li) return tip(); const b = $('i', li).getBoundingClientRect(); tip(li.dataset.tip, b.left + b.width / 2, b.top); };
  el.onpointerleave = () => tip();
}

function lineChart(el, rs) {
  const W = el.clientWidth, H = 290, L = 48, R = 56, T = 18, B = 34;
  el.dataset.w = W;
  const x = i => rs.length === 1 ? (L + W - R) / 2 : L + 10 + i * (W - L - R - 20) / (rs.length - 1), y = v => T + (100 - v) / 100 * (H - T - B);
  const pts = rs.map((r, i) => [x(i), y(pct(r))]);
  let lastX = -99, lastD = '';
  const ticks = rs.map((r, i) => { if (r.date === lastD || x(i) - lastX < 62) return ''; lastD = r.date; lastX = x(i); return `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${shortDate(r.date)}</text>`; }).join('');
  const dot = rs.length > 60 ? 3 : 5;
  el.innerHTML = `<svg width="${W}" height="${H}" role="group" aria-label="Score over time, ${plural(rs.length, 'result')}">
    ${[0, 25, 50, 75, 100].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="grid"/><text x="${L - 10}" y="${y(v) + 5}" text-anchor="end">${v}%</text>`).join('')}${ticks}
    <line class="cross" y1="${T}" y2="${H - B}" hidden/>
    <polyline points="${pts.map(p => p.join()).join(' ')}"/>
    ${rs.map((r, i) => `<a href="#/practice/result/${r.ts}" aria-label="${shortDate(r.date)}, ${runName(r)}, ${pct(r)}%" data-i="${i}"><circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="${dot}"/></a>`).join('')}
    <text class="end" x="${pts.at(-1)[0] + 12}" y="${pts.at(-1)[1] + 6}">${pct(rs.at(-1))}%</text></svg>`;
  const svg = $('svg', el), cross = $('.cross', el);
  let cur = -1;
  const on = i => {
    cur = i; const b = svg.getBoundingClientRect();
    $$('circle', svg).forEach((c, j) => c.setAttribute('r', j === i ? dot + 3 : dot));
    if (i < 0) { cross.style.display = 'none'; return tip(); }
    cross.style.display = ''; cross.setAttribute('x1', pts[i][0]); cross.setAttribute('x2', pts[i][0]);
    tip(`<b>${pct(rs[i])}%</b> ${runName(rs[i])}<br>${shortDate(rs[i].date)}, ${rs[i].score} of ${rs[i].total}`, b.left + pts[i][0], b.top + pts[i][1]);
  };
  on(-1);
  svg.onpointermove = e => { const px = e.clientX - svg.getBoundingClientRect().left; on(pts.reduce((m, p, i) => Math.abs(p[0] - px) < Math.abs(pts[m][0] - px) ? i : m, 0)); };
  svg.onpointerleave = () => on(-1);
  svg.onclick = e => { if (!e.target.closest('a') && cur >= 0) go('practice/result/' + rs[cur].ts); };
  $$('a', svg).forEach(a => { a.onfocus = () => on(+a.dataset.i); a.onblur = () => on(-1); });
}

/* ---------- Drugs ---------- */
/* #/drugs/read shows everything, #/drugs/all hides everything, #/drugs/dose,route hides just those columns */
views.drugs = set => {
  const ids = DRUG_COLS.map(c => c[0]);
  let hide = new Set(set === 'read' ? [] : set === 'all' ? ids : set ? set.split(',').filter(x => ids.includes(x)) : store.get('hide', []));
  const shown = new Set();
  main.innerHTML = `<h1>Drugs</h1>
    <div class="dtools"><input type="search" placeholder="Drug or symptom" aria-label="Search drugs by name or symptom">
      <fieldset class="sw"><legend>Hide</legend>${DRUG_COLS.map(([k, t]) => `<label><input type="checkbox" role="switch" value="${k}"><span>${t}</span></label>`).join('')}</fieldset>
      <button class="btn plain" id="showall">Show all</button></div>
    <div class="tw drugs"><table><thead><tr><th>Drug</th>${DRUG_COLS.map(c => `<th>${c[1]}</th>`).join('')}</tr></thead><tbody></tbody></table></div>
    <div class="conflict"><h3>Lowest systolic for nitroglycerin</h3><p><b>On the exam:</b> do not give it under 90.</p><p class="other">You may also see 100.</p></div>
    <p>EMTs may also give over-the-counter pain and fever medicine by mouth, and antidote auto-injectors after a chemical exposure.</p>
    <p class="src">For study only. With patients, follow your local protocol.</p>`;
  const find = $('[type=search]'), body = $('tbody');
  const draw = () => {
    const f = find.value.trim().toLowerCase();
    const list = DRUGS.filter(d => plain(Object.values(d).join(' ')).toLowerCase().includes(f));
    body.innerHTML = list.length ? list.map(d => `<tr><th scope="row">${d.name}</th>${DRUG_COLS.map(([k, t]) => `<td data-label="${t}">${hide.has(k) && !shown.has(d.name + k) ? `<button class="cover" data-cell="${d.name + k}" aria-label="Show ${t.toLowerCase()} for ${d.name}">Show</button>` : `<div${hide.has(k) ? ' class="shown" tabindex="-1"' : ''}>${d[k]}</div>`}</td>`).join('')}</tr>`).join('')
      : '<tr><td colspan="6">No drug matches that. Try a symptom such as wheezing.</td></tr>';
    $$('.sw input').forEach(x => { x.checked = hide.has(x.value); });
    $('#showall').disabled = !hide.size;
    store.set('hide', [...hide]);
  };
  main.onclick = e => {
    const c = e.target.closest('[data-cell]');
    if (c) { const td = c.closest('td'); shown.add(c.dataset.cell); const d = DRUGS.find(x => c.dataset.cell.startsWith(x.name)), k = c.dataset.cell.slice(d.name.length); td.innerHTML = `<div class="shown" tabindex="-1">${d[k]}</div>`; td.firstChild.focus({ preventScroll: true }); }
    if (e.target.id === 'showall') { hide.clear(); shown.clear(); draw(); }
  };
  main.onchange = e => {
    if (e.target.role !== 'switch' && e.target.getAttribute('role') !== 'switch') return;
    const k = e.target.value;
    e.target.checked ? hide.add(k) : hide.delete(k);
    DRUGS.forEach(d => shown.delete(d.name + k));
    draw();
  };
  find.oninput = draw;
  draw();
};

/* ---------- Calendar ---------- */
views.calendar = () => {
  const now = iso(), days = [];
  for (let d = '2026-12-20'; d <= '2027-01-09'; d = addDays(d, 1)) days.push(d);
  const week = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  main.innerHTML = `<h1>Calendar</h1><div class="week" aria-hidden="true">${week.map(w => `<span>${w}</span>`).join('')}</div>
    <ol class="cal">${days.map((d, i) => {
      const list = TASKS.filter(t => t.date === d), dt = at(d), end = d === DEADLINE;
      const month = i === 0 || dt.getDate() === 1 ? dt.toLocaleDateString('en-US', { month: 'short' }) + ' ' : '';
      return `<li class="day${d === now ? ' today' : ''}${end ? ' deadline' : ''}${!list.length && !end && d !== now ? ' blank' : ''}"${d === now ? ' aria-current="date"' : ''}>
        <h2><span class="vh">${dt.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span><span class="big" aria-hidden="true">${month}${dt.getDate()}</span><span class="long" aria-hidden="true">${dt.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>${d === now ? '<em>Today</em>' : ''}</h2>
        ${end ? '<p class="dl">Exam deadline</p>' : ''}${list.length ? `<ul class="tasks">${list.map(taskHTML).join('')}</ul>` : ''}</li>`;
    }).join('')}</ol>`;
  main.onchange = tick;
};

/* ---------- offline: the installed app saves every picture, a browser tab only the ones it shows ---------- */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('sw.js');
      const reg = await navigator.serviceWorker.ready;
      if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) reg.active.postMessage('save pictures');
    } catch (e) { console.warn('Offline use is not available here', e); }
  });
}
