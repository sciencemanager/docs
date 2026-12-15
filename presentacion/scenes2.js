const TR = flowOverlay('tr');
const TP = flowOverlay('tp', true);
/* Chapters 5-10 (results, report, annex, close). Appended to SCENES from scenes.js */
SCENES.push(
{ title: 'Resultados', idx: 'Qué son los resultados', build: () => {
    const E = [['Publicaciones', 'artículos, con su DOI'], ['Eventos', 'congresos: póster, charla, plenaria'], ['Dirección académica', 'tesis, TFM y TFG'], ['Patentes', 'solicitadas y concedidas'], ['Capítulos de libro', 'y libros'], ['Estancias', 'de investigación'], ['Infraestructura', 'equipamiento del grupo']];
    const P = E.map((_, k) => { const a = (-90 + k * 360 / E.length) * Math.PI / 180; return [640 + 440 * Math.cos(a), 400 + 285 * Math.sin(a)]; });
    return `<div class="rs"><svg viewBox="0 0 1280 800" width="1280" height="800">${P.map(([x, y], k) => `<line class="ln" id="l${k}" x1="640" y1="400" x2="${x}" y2="${y}"/>`).join('')}</svg>
    <div class="en pj on" id="ep" style="left:${640 - 120}px;top:${400 - 48}px"><b>Proyecto</b><span>PID2023-150894OB-I00</span></div>
    ${E.map(([t, sub], k) => `<div class="en" id="e${k}" style="left:${P[k][0] - 125}px;top:${P[k][1] - 42}px"><b>${t}</b><span>${sub}</span></div>`).join('')}</div>`;
  }, steps: [
  { id: '4.1', label: 'De los proyectos salen resultados', cap: 'Del trabajo en los proyectos salen los resultados', sub: 'Cada proyecto produce resultados de muy distintos tipos.', act: h => h.on('#ep') },
  { id: '4.2', label: 'Tipos de resultados', cap: 'Y los resultados pueden ser muy variados', sub: 'Publicaciones, congresos, tesis, TFM y TFG, patentes, capítulos de libro, estancias e infraestructura.', act: async h => { for (let k = 0; k < 7; k++) { h.on('#e' + k); await h.sleep(260); } } },
  { id: '4.3', label: 'Relacionados con el proyecto', cap: 'Todos se relacionan con el proyecto', sub: 'Así se sabe qué proyecto ha dado lugar a cada resultado.', act: async h => { for (let k = 0; k < 7; k++) { h.on('#l' + k); await h.sleep(160); } } },
  { id: '4.4', label: 'Una a una', cap: 'Vamos a ver cada uno de ellos, empezando por las publicaciones', sub: 'Entran solo por su DOI.', zoom: '#e0', pad: 260, max: 1.8, ring: '#e0' }] },

{ title: 'Resultados', sec: 'Publicaciones', build: () => shotHtml([['La','5a-publicaciones-lista.jpg'],['Lc','5c-doi-escrito.jpg'],['Ld','5d-doi-importado.jpg'],['Le','5e-doi-autores.jpg'],['Lg','5g-publicacion-detalle.jpg']], {}), steps: [
  { id: '4.5', label: 'Carga por DOI', cap: 'Las publicaciones se cargan solo con el DOI', sub: 'Crossref rellena los datos de la publicación.\nSe asocia a los proyectos de los que sale.\nLos autores del grupo se vinculan automáticamente por su ORCID.\nOpenAlex aporta las citas.', act: async h => { await h.sleep(1600); swap(h, 'La', 'Lc'); await h.sleep(1700); swap(h, 'Lc', 'Ld'); await h.sleep(1700); swap(h, 'Ld', 'Le'); await h.sleep(1700); swap(h, 'Le', 'Lg'); } }] },

{ title: 'Resultados', sec: 'Eventos', build: () => shotHtml([['La','6a-eventos-lista.jpg'],['Lc','6c-evento-detalle.jpg'],['Lb','6b-contribuciones.jpg']], {}), steps: [
  { id: '4.6', label: 'Contribuciones', cap: 'Eventos y contribuciones ligados a proyectos', sub: 'Se registra cada congreso o jornada, pasado o futuro.\nSe le añaden las contribuciones: charla invitada, comunicación oral, póster o asistencia.\nCada una indica el proyecto que la financia.', act: async h => { await h.sleep(1600); swap(h, 'La', 'Lc'); await h.sleep(1900); swap(h, 'Lc', 'Lb'); } }] },

{ title: 'Resultados', sec: 'Dirección académica', build: () => shotHtml([['La','7a-direccion-lista.jpg'],['Lc','7c-estudio-proyectos.jpg']], {}), steps: [
  { id: '4.7', label: 'Tesis, TFM y TFG', cap: 'Tesis, TFM y TFG dirigidos por el grupo', sub: 'Se registran con sus directores, elegidos entre las personas del grupo.\nY se asocian a los proyectos con los que se justifican.', act: async h => { await h.sleep(1600); swap(h, 'La', 'Lc'); } }] },

{ title: 'Informes', build: () => TR + shotHtml([['La','8a-proyecto-informes.jpg'],['Lb','8b-informe-nuevo.jpg'],['Lc','8c-informe-datos.jpg'],['Ld','8d-informe-secciones.jpg'],['Le','8e-informe-publicaciones.jpg'],['Lf','8f-grupo-informes.jpg'],['Lg','8g-grupo-nuevo.jpg'],['Lh','8h-grupo-resumen.jpg'],['Li','8i-grupo-miembros.jpg']],
    { 'hs-new':[1111,224,143,35], 'hs-dates':[319,246,911,65], 'hs-exp':[295,656,960,114], 'hs-gen':[1100,154,155,36], 'hs-gdates':[319,180,680,62], 'hs-kpi':[319,267,911,265], 'hs-mem':[340,95,620,380] }), steps: [
  { id: '5.1', label: 'De los resultados a los informes', cap: 'Con los resultados registrados, llega la justificación', sub: 'Cada entidad financiadora pide cuentas en un momento concreto.\nEl trabajo de cada día ya está guardado.', zoom: null, act: h => flowRun(h, 'tr', 3) },
  { id: '5.2', label: 'El informe de cada proyecto', cap: 'Cada proyecto tiene su pestaña de informes', sub: 'Desde aquí se crean y se guardan los informes de justificación de ese proyecto.', ring: '#hs-new', act: h => h.off('#tr') },
  { id: '5.3', label: 'Se fija el periodo', cap: 'Basta con fijar la fecha de inicio y la de fin', sub: 'Las que pida la entidad. Por defecto, las del proyecto.', zoom: '#hs-dates', pad: 80, max: 1.6, ring: '#hs-dates', click: '#hs-new', act: h => swap(h, 'La', 'Lb') },
  { id: '5.4', label: 'Informe preliminar', cap: 'Y se genera el informe preliminar del periodo', sub: 'Datos del proyecto, equipo, publicaciones, eventos, tesis y patentes, ya vinculados.\nLo único que queda por escribir es la ciencia.', zoom: null, act: async h => { swap(h, 'Lb', 'Lc'); await h.sleep(1800); swap(h, 'Lc', 'Ld'); await h.sleep(1800); swap(h, 'Ld', 'Le'); } },
  { id: '5.5', label: 'Exportación', cap: 'En el formato que la entidad financiadora lo requiera', sub: 'Con vista previa y descarga en Word.', zoom: '#hs-exp', pad: 60, max: 1.5, ring: '#hs-exp', act: h => swap(h, 'Le', 'Ld') },
  { id: '5.6', label: 'La memoria del grupo', cap: 'Lo mismo para toda la memoria del grupo', sub: 'Se eligen las fechas, y si se quiere, una sola persona.', zoom: null, click: '#hs-gen', act: async h => { swap(h, 'Ld', 'Lf'); await h.sleep(1500); swap(h, 'Lf', 'Lg'); } },
  { id: '5.7', label: 'La foto del grupo', cap: 'Cómo era el grupo en cada momento', sub: 'Cuántos proyectos, publicaciones, eventos, tesis y estancias hubo en el periodo.', zoom: '#hs-kpi', pad: 40, max: 1.3, ring: '#hs-kpi', act: h => swap(h, 'Lg', 'Lh') },
  { id: '5.8', label: 'Quiénes eran', cap: 'Y quiénes estaban, con su categoría', sub: 'La plantilla del grupo tal como era en ese tramo de fechas.', zoom: '#hs-mem', pad: 20, max: 1.6, act: h => swap(h, 'Lh', 'Li') }] },

{ title: 'Perfiles de los miembros', build: () => TP + shotHtml([['La','2d-equipo.jpg'],['Lb','6b-perfil-resumen.jpg'],['Lc','6c-perfil-publicaciones.jpg'],['Ld','6e-cv-lista.jpg'],['Le','6f-cv-formulario.jpg'],['Lf','6g-cv-secciones.jpg']],
    { 'hs-cnt':[889,159,354,180], 'hs-oa':[889,360,354,245], 'hs-pubs':[294,106,570,574], 'hs-cvrows':[319,245,911,305], 'hs-gencv':[1070,165,160,40], 'hs-a1':[311,270,927,150], 'hs-sec':[294,450,961,340] }), steps: [
  { id: '6.1', label: 'Del trabajo al equipo', cap: 'Con todo registrado, los perfiles se nutren solos', sub: 'Volvemos al equipo, ahora actualizado.\nCada perfil recoge los proyectos y los resultados que ya hemos conectado.', zoom: null, act: async h => { await flowRun(h, 'tp', undefined, true); await h.sleep(500); h.q('#n0').classList.add('hl'); h.q('#n0 text').textContent = 'Equipo actualizado'; [...h.q('#n0').querySelectorAll('.s')].forEach((e, k) => { e.textContent = k ? '' : 'se alimenta solo'; }); } },
  { id: '6.2', label: 'Del grupo a su perfil', cap: 'De cada miembro del grupo, su perfil', sub: 'Cada persona ya está asociada a sus proyectos y a todo lo que el grupo registra.', zoom: null, act: async h => { h.off('#tp'); await h.sleep(1800); swap(h, 'La', 'Lb'); } },
  { id: '6.3', label: 'Producción ya asociada', cap: 'Su producción científica, ya asociada', sub: 'Publicaciones, proyectos y eventos registrados en el grupo llegan solos a su perfil.', zoom: '#hs-cnt', pad: 70, max: 1.7, ring: '#hs-cnt' },
  { id: '6.4', label: 'Asociado a OpenAlex', cap: 'Asociado a OpenAlex, con sus citas', sub: 'Citas, índice H y publicaciones por año, actualizados desde OpenAlex.', zoom: '#hs-oa', pad: 50, max: 1.6, ring: '#hs-oa' },
  { id: '6.5', label: 'Sus publicaciones', cap: 'Sus publicaciones, con cuartil y factor de impacto', sub: 'Se ordenan por citas, año o tipo.', zoom: '#hs-pubs', pad: 20, max: 1.3, act: h => swap(h, 'Lb', 'Lc') },
  { id: '6.6', label: 'Su CV', cap: 'Y con todo esto, su CV sale solo', sub: 'Cada persona genera y descarga el suyo, siempre con los datos al día.', zoom: null, ring: '#hs-cvrows', act: h => swap(h, 'Lc', 'Ld') },
  { id: '6.7', label: 'Datos ya en el sistema', cap: 'Los datos del CV ya están en el sistema', sub: 'Situación profesional, publicaciones, congresos, proyectos y patentes se rellenan desde el perfil.', zoom: '#hs-a1', pad: 40, max: 1.5, ring: '#hs-a1', click: '#hs-gencv', act: h => swap(h, 'Ld', 'Le') },
  { id: '6.8', label: 'Formato del CV', cap: 'En el formato que se requiera', sub: 'Se eligen los méritos de cada apartado y se descarga en Word.', zoom: '#hs-sec', pad: 30, max: 1.4, ring: '#hs-sec', act: h => swap(h, 'Le', 'Lf') }] },

{ title: 'Cierre', full: true, build: () => '<img class="logo top" src="assets/logo-sciencemanager.webp" alt="Science Manager">' + core(true).replace('</svg></div>', '<text x="550" y="440" text-anchor="middle" style="font:700 34px \'DM Sans\';fill:#143759">Menos hojas de cálculo. Más ciencia.</text></svg></div>'), steps: [{ id: '7.1' }] }
);

