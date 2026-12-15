/* Keyboard-driven camera engine. One key press = one step. No timers, no auto-play.
   → / Space / Enter next · ← / Backspace previous · I index · pressing next while a step animates finishes it. */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const stage = $('#stage'), cam = $('#cam'), screen = $('#screen'), txt = $('#txt'), badge = $('#badge');
const SW = 1280, SH = 800; let K0 = 856 / SW, label = '';
let sc = 0, st = -1, token = 0, busy = false, fast = false, camera = { s: 1, x: 0, y: 0 }, capT, ctx = null;
const sleep = ms => (fast || !ms) ? Promise.resolve() : new Promise(r => setTimeout(r, ms));

function fit() { const k = Math.min(innerWidth / 1300, (innerHeight - 70) / 740, 1.5); stage.style.transform = `scale(${k})`; stage.style.marginBlock = `${(720 * k - 720) / 2}px`; $('#bar').style.width = `${1280 * k}px`; }
addEventListener('resize', fit); fit();

function rel(el) { let x = 0, y = 0, e = el; while (e && e !== screen) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x, y, w: el.offsetWidth, h: el.offsetHeight }; }
function zoom(el, pad = 60, max = 2.4) {
  if (!el) camera = { s: 1, x: 0, y: 0 };
  else { const r = rel(el), s = Math.max(1, Math.min(max, SW / (r.w + 2 * pad), SH / (r.h + 2 * pad)));
    camera = { s, x: SW / 2 - (r.x + r.w / 2) * s, y: SH / 2 - (r.y + r.h / 2) * s };
    camera.x = Math.min(0, Math.max(SW - SW * s, camera.x)); camera.y = Math.min(0, Math.max(SH - SH * s, camera.y)); }
  cam.style.transform = `scale(${K0}) translate(${camera.x}px,${camera.y}px) scale(${camera.s})`;
}
/* text panel: main sentence + optional detail */
function setCap(t, sub) {
  clearTimeout(capT); if (t === undefined) return;
  const put = () => { $('#tcap').textContent = t; $('#tsub').textContent = sub || ''; txt.classList.toggle('off', !t); };
  if (fast) put(); else { txt.classList.add('off'); capT = setTimeout(put, 300); }
}
function header() {
  const S = SCENES[sc], n = S.steps[0].id.split('.')[0];
  $('#crumb').innerHTML = n === '0' ? '<b>Science Manager</b>' : `<span class="n">${n}</span><b>${S.title}</b>${S.sec ? `<span>›</span><b class="sec">${S.sec}</b>` : ''}${label ? `<span>›</span><span class="l">${label}</span>` : ''}`;
  const chs = [...new Set(SCENES.map(s => s.steps[0].id.split('.')[0]))].filter(c => c !== '0');
  $('#dots').innerHTML = chs.map(c => `<i class="${+c < +n ? 'done' : c === n ? 'cur' : ''}">${c}</i>`).join('');
}
const setFast = v => { fast = v; stage.classList.toggle('fast', v); if (!v) void stage.offsetWidth; };

/* render a scene (no animation) and prepare helpers */
function render(i) {
  sc = i; st = -1; token++;
  const S = SCENES[i];
  screen.innerHTML = S.build() + '<div class="ring"></div><div id="cur"><svg viewBox="0 0 24 24"><path d="M4 2l15 9-6.5 1.8L9.5 19z" fill="#143759" stroke="#fff" stroke-width="1.5"/></svg></div>';
  stage.classList.toggle('full', !!S.full); K0 = S.full ? 1024 / SW : 856 / SW; label = ''; header();
  S.init?.(); zoom(null); setCap(''); lyrReset();
  const t = token, cu = $('#cur'), ring = $('.ring');
  ctx = { cu, ring, h: {
    sleep, q: $,
    show: s => $$(s, screen).forEach(e => { e.classList.remove('hide'); e.classList.add('show'); }),
    hide: s => $$(s, screen).forEach(e => e.classList.add('hide')),
    on: s => $$(s, screen).forEach(e => e.classList.add('on')),
    off: s => $$(s, screen).forEach(e => e.classList.remove('on')),
    html: (s, v) => { $(s, screen).innerHTML = v; },
    fill: (s, txt) => { const e = $(s, screen); e.classList.remove('pre'); e.textContent = txt; },
    bar: (s, v) => { $(s, screen).style.width = v + '%'; },
    async type(s, txt, d = 40) { const e = $(s, screen); e.classList.remove('pre'); e.innerHTML = '<span></span><i class="caret"></i>'; for (const c of txt) { if (t !== token) return; e.firstChild.textContent += c; await sleep(d); } e.querySelector('.caret')?.remove(); },
  } };
  mark();
}

async function exec(step) {
  const t = token, { cu, ring, h } = ctx;
  lyrReset();
  if (step.label !== undefined) { label = step.label; header(); }
  if (step.cap !== undefined) setCap(step.cap, step.sub);
  if (step.zoom !== undefined) { zoom(step.zoom ? $(step.zoom, screen) : null, step.pad, step.max); await sleep(900); }
  if (step.ring) { const r = rel($(step.ring, screen)); Object.assign(ring.style, { left: r.x - 5 + 'px', top: r.y - 5 + 'px', width: r.w + 10 + 'px', height: r.h + 10 + 'px' }); ring.classList.add('on'); } else ring.classList.remove('on');
  if (step.click) { const r = rel($(step.click, screen)); cu.style.opacity = 1; cu.style.left = r.x + r.w / 2 - 4 + 'px'; cu.style.top = r.y + r.h / 2 - 2 + 'px'; await sleep(900);
    if (t !== token) return; cu.classList.add('click'); await sleep(250); cu.classList.remove('click'); }
  if (step.act) await step.act(h);
}

/* go to (scene i, step j). animateLast=false → everything instant (used for going back / jumps by id) */
async function show(i, j, animateLast = true) {
  if (i !== sc || j <= st || st < 0 && j >= 0) { setFast(true); render(i); }
  const t = token; busy = true;
  while (st < j) {
    st++; const last = st === j;
    if (last && animateLast) setFast(false);
    await exec(SCENES[sc].steps[st]);
    if (t !== token) return;
  }
  setFast(false); busy = false; mark();
}

function next() {
  if (busy) { setFast(true); return; }                       // finish the running step instantly
  const S = SCENES[sc];
  if (st + 1 < S.steps.length) show(sc, st + 1);
  else if (sc + 1 < SCENES.length) show(sc + 1, 0);
}
function prev() {
  if (busy) { setFast(true); return; }
  if (st > 0) show(sc, st - 1, false);
  else if (sc > 0) show(sc - 1, SCENES[sc - 1].steps.length - 1, false);
}
function jumpScene(i) { token++; busy = false; show(i, 0); }

/* chrome */
const segs = $('#segs'), list = $('#list');
SCENES.forEach((s, i) => {
  const id = s.steps[0].id.split('.')[0];
  segs.insertAdjacentHTML('beforeend', `<div class="seg" title="${id} · ${s.title}${s.sec ? ' › ' + s.sec : ''}"><i></i></div>`);
});
/* index as a tree: a chapter and, indented under it, its sections (no repeated chapter name) */
(function () {
  let i = 0;
  while (i < SCENES.length) {
    const n = SCENES[i].steps[0].id.split('.')[0]; let j = i;
    while (j + 1 < SCENES.length && SCENES[j + 1].steps[0].id.split('.')[0] === n) j++;
    const S = SCENES[i];
    if (j === i) list.insertAdjacentHTML('beforeend', `<li data-sc="${i}"><b>${n}</b>${S.title}<small>${S.steps.length} pasos</small></li>`);
    else {
      list.insertAdjacentHTML('beforeend', `<li class="ch" data-sc="${i}"><b>${n}</b>${S.title}</li>`);
      for (let k = i; k <= j; k++) list.insertAdjacentHTML('beforeend', `<li class="sub" data-sc="${k}">${SCENES[k].sec || SCENES[k].idx || SCENES[k].title}<small>${SCENES[k].steps[0].id}${SCENES[k].steps.length > 1 ? '–' + SCENES[k].steps[SCENES[k].steps.length - 1].id : ''}</small></li>`);
    }
    i = j + 1;
  }
})();
$$('.seg').forEach((e, i) => e.onclick = () => jumpScene(i));
$$('#list li').forEach(e => e.onclick = () => { $('#index').hidden = true; jumpScene(+e.dataset.sc); });
function mark() {
  $$('.seg').forEach((e, i) => { e.classList.toggle('done', i < sc); e.classList.toggle('cur', i === sc); e.firstElementChild.style.width = i === sc ? ((st + 1) / SCENES[i].steps.length * 100) + '%' : ''; });
  $$('#list li').forEach(e => e.classList.toggle('cur', !e.classList.contains('ch') && +e.dataset.sc === sc));
  const s = SCENES[sc].steps[Math.max(st, 0)]; badge.textContent = `${s.id} · ${SCENES[sc].title}${SCENES[sc].sec ? ' › ' + SCENES[sc].sec : ''}`; history.replaceState(null, '', '#' + s.id);
}
$('#prev').onclick = prev; $('#next').onclick = next; $('#idx').onclick = () => { const x = $('#index'); x.hidden = !x.hidden; };
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(e.key)) { e.preventDefault(); next(); }
  else if (['ArrowLeft', 'Backspace', 'PageUp'].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); jumpScene(Math.min(sc + 1, SCENES.length - 1)); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); jumpScene(Math.max(sc - 1, 0)); }
  else if (e.key.toLowerCase() === 'i') $('#idx').click();
  else if (e.key.toLowerCase() === 'b') badge.hidden = !badge.hidden;
  else if (e.key === 'Escape') $('#index').hidden = true;
});

/* start: #3.4 jumps (instantly) to that step, #3 to the start of chapter 3 */
(function () {
  const h = location.hash.slice(1); let i = 0, j = 0;
  SCENES.forEach((S, a) => S.steps.forEach((s, b) => { if (s.id === h) { i = a; j = b; } else if (!h.includes('.') && s.id === h + '.1' && b === 0) { i = a; } }));
  show(i, j, j === 0);
})();
