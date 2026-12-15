/* UI helpers: production-look shell and small components. Data are fictitious. */
const IC = { grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', folder: 'M3 6h7l2 2h9v11H3z', doc: 'M6 3h9l3 3v15H6zM9 11h6M9 15h6', mic: 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4', cap: 'M2 9l10-5 10 5-10 5zM6 12v5c3 2 9 2 12 0v-5', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', flask: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3', shield: 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z', book: 'M3 5c4-1 7 0 9 2 2-2 5-3 9-2v14c-4-1-7 0-9 2-2-2-5-3-9-2z', users: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-4 3-6 6-6s6 2 6 6M17 11a3 3 0 1 0-1-6M17 14c3 0 5 2 5 6' };
const ico = k => `<svg viewBox="0 0 24 24"><path d="${IC[k]}"/></svg>`;
const NAV = [['Inicio', [['Panel', 'grid']]], ['Investigación', [['Proyectos', 'folder'], ['Publicaciones', 'doc'], ['Eventos', 'mic'], ['Dirección académica', 'cap'], ['Estancias', 'globe'], ['Infraestructura', 'flask'], ['Patentes', 'shield'], ['Capítulos de Libro', 'book']]], ['Equipo', [['Equipo', 'users']]], ['Consulta', [['Informes del grupo', 'doc']]]];
const shell = (crumb, active, body) => `<div class="app"><aside class="sb"><div class="logo">✺ SCIENCE <b>MANAGER</b></div>${NAV.map(([g, its]) => `<p class="grp">${g}</p>${its.map(([n, i]) => `<div class="it ${n === active ? 'on' : ''}">${ico(i)}${n}</div>`).join('')}`).join('')}</aside><div class="main"><div class="top">☰ <span class="sp">${crumb}</span> 🔔 ◯</div><div class="pg">${body}</div></div></div>`;
const person = (ini, name, role, pill, cls = 'hide') => `<div class="row ${cls}"><span class="av">${ini}</span><div class="grow"><b>${name}</b><div class="sm mut">${role}</div></div><span class="pill ${pill[0]}">${pill[1]}</span></div>`;
const fld = (id, label, key, val = '', pre = false, hide = false) => `<div class="fld ${hide ? 'hide' : ''} ${key ? 'key' : ''}"><label>${label}</label><div class="inp ${pre ? 'pre' : ''}" id="${id}">${val}</div></div>`;
const NODES = [['Equipo', 'catedráticos, titulares, postdocs, predocs, técnicos', 20], ['Proyectos', 'solicitados, activos, finalizados', 300], ['Resultados', 'publicaciones, tesis, eventos, patentes…', 580], ['Informes', 'en el formato que se pida', 860]];
const core = all => `<div class="vec"><svg viewBox="0 0 1100 560">
 ${NODES.map(([t, s, x], i) => `<g class="nd ${all ? 'on' : ''}" id="n${i}"><rect x="${x}" y="220" width="220" height="110"/><text x="${x + 110}" y="272">${t}</text><text class="s" x="${x + 110}" y="300">${s.length > 30 ? s.slice(0, s.lastIndexOf(' ', 28)) : s}</text><text class="s" x="${x + 110}" y="318">${s.length > 30 ? s.slice(s.lastIndexOf(' ', 28) + 1) : ''}</text></g>`).join('')}
 ${[240, 520, 800].map((x, i) => `<path class="lk ${all ? 'on' : ''}" id="l${i}" d="M${x} 275 L${x + 60} 275" marker-end="url(#a)"/>`).join('')}
 <defs><marker id="a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#1e8688"/></marker></defs></svg></div>`;

/* v0.15: transition overlay reusing the exact «núcleo» structure (Equipo → Proyectos → Resultados → Informes); back=true adds the return arrow to the team */
const flowOverlay = (id, back) => `<div class="tr tf" id="${id}">${core(false).replace('</svg>', (back ? '<path d="M970 340 C970 480 130 480 130 350" fill="none" stroke="#1e8688" stroke-width="3" stroke-dasharray="9 7" class="rt" id="' + id + 'ret"/><path d="M119 362 L130 339 L142 362" fill="none" stroke="#1e8688" stroke-width="3" class="rt" id="' + id + 'hd"/><text x="550" y="520" class="rl" id="' + id + 'lab">Los perfiles se nutren de todo lo registrado</text>' : '') + '</svg>')}</div>`;
const flowRun = async (h, id, hi, back) => {
  h.on('#' + id);
  for (let i = 0; i < 4; i++) { await h.sleep(i ? 450 : 150); if (i) h.on('#l' + (i - 1)); h.on('#n' + i); }
  await h.sleep(500);
  if (hi !== undefined) h.q('#n' + hi).classList.add('hl');
  if (back) { await h.sleep(300); h.on('#' + id + 'ret'); h.on('#' + id + 'hd'); h.on('#' + id + 'lab'); }
};
const seq = (...n) => async h => { for (const i of n) { h.on('#n' + i); if (i > 0) h.on('#l' + (i - 1)); await h.sleep(500); } };

/* real capture scene: layers (stacked screenshots, crossfaded with .on) + invisible hotspots (zoom / ring / click targets) */
const shotHtml = (layers, hots) => layers.map(([id, src], i) => `<img class="lyr ${i ? '' : 'on'}" id="${id}" src="shots/${src}" alt="">`).join('') + Object.entries(hots).map(([id, [x, y, w, h]]) => `<div class="hs" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`).join('');
/* ---- layer bar (v0.10): go back to / hold the capture shown by a beat's image sequence ---- */
const LY = { nat: null, cur: null, vis: [], pin: false };
const lyrEls = () => [...document.querySelectorAll('#screen .lyr')];
function lyrBar() {
  const b = document.getElementById('lyrbar'); if (!b) return;
  b.classList.toggle('has', LY.vis.length > 1); b.classList.toggle('pin', LY.pin);
  b.innerHTML = '<i data-a="-1" title="Captura anterior">‹</i>' + LY.vis.map(id => `<u data-id="${id}" class="${id === LY.cur ? 'c' : ''}"></u>`).join('') + '<i data-a="1" title="Captura siguiente">›</i><span class="lyr-n">' + (LY.vis.indexOf(LY.cur) + 1) + '/' + LY.vis.length + '</span>' + (LY.pin ? '<i data-a="0" class="lyr-resume" title="Reanudar la animación del paso">▶ continuar</i>' : '');
}
function lyrShow(id) { lyrEls().forEach(e => e.classList.toggle('on', e.id === id)); LY.cur = id; lyrBar(); }
function lyrReset() { /* called at the start of every beat */
  if (LY.pin && LY.nat) lyrShow(LY.nat);
  LY.pin = false; const on = document.querySelector('#screen .lyr.on');
  LY.nat = LY.cur = on ? on.id : null; LY.vis = on ? [on.id] : []; lyrBar();
}
const swap = (h, from, to) => {
  LY.nat = to; if (!LY.vis.includes(to)) LY.vis.push(to);
  if (LY.pin) { lyrBar(); return; }
  lyrEls().forEach(e => e.classList.remove('on')); h.on('#' + to); LY.cur = to; lyrBar();
};
document.addEventListener('click', e => {
  const t = e.target.closest && e.target.closest('#lyrbar [data-a],#lyrbar [data-id]'); if (!t) return;
  if (t.dataset.a === '0') { LY.pin = false; lyrShow(LY.nat); return; }
  let id = t.dataset.id;
  if (t.dataset.a) id = LY.vis[Math.max(0, Math.min(LY.vis.length - 1, LY.vis.indexOf(LY.cur) + +t.dataset.a))];
  LY.pin = id !== LY.nat; lyrShow(id);
});
