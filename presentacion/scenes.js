/* Chapters 0-4. Each step = one keypress. Step: { id, cap, zoom, pad, max, ring, click, act(h) }. Ids match docs/SCENES_*.md */
const SCENES = [
{ title: 'Portada', full: true, build: () => `<div class="vec"><div class="cover"><img class="logo" src="assets/logo-sciencemanager.webp" alt="Science Manager"><p>Toda la producción científica del grupo de investigación<br>en un solo lugar</p></div></div>`, steps: [{ id: '0.1' }] },

{ title: 'El núcleo', build: () => core(false).replace('<div class="vec">', '<div class="vec lg">'), steps: [
  { id: '1.1', label: 'El grupo', cap: 'Todo parte del grupo de investigación', sub: 'Catedráticos, titulares, postdocs, predocs y técnicos.', act: seq(0) },
  { id: '1.2', label: 'Los proyectos', cap: 'El grupo solicita proyectos', sub: 'Solicitados, activos o finalizados.', act: seq(1) },
  { id: '1.3', label: 'Los resultados', cap: 'Los proyectos generan resultados', sub: 'Publicaciones, tesis, eventos, patentes…', act: seq(2) },
  { id: '1.4', label: 'Los informes', cap: 'Y los resultados se convierten en informes', sub: 'En el formato que pida cada entidad financiadora.', act: seq(3) },
  { id: '1.5', label: 'Una sola vez', cap: 'Se registra una vez. Se vincula. Se reutiliza.', sub: 'Todo el recorrido queda conectado.' }] },

{ title: 'Crear el equipo', build: () => shotHtml([['Ld', '2d-equipo.jpg'], ['Lf', '2f-nueva-vinculacion.jpg']], { 'hs-vc': [319, 249, 676, 137] }), steps: [
  { id: '2.1', label: 'El equipo', cap: 'Primer paso: construir el equipo', sub: 'Todas las personas del grupo, dadas de alta una sola vez: predoctorales, postdoctorales, titulares, técnicos…' },
  { id: '2.2', label: 'Vinculación', cap: 'La categoría depende de la vinculación', sub: 'Se elige el tipo de vinculación y, según él, las categorías disponibles.', zoom: '#hs-vc', pad: 60, max: 1.4, act: h => swap(h, 'Ld', 'Lf') }] },

{ title: 'Proyectos', build: () => shotHtml([['La','3a-proyectos-lista.jpg'],['Lb','3b-proyecto-detalle.jpg'],['Lc','3c-proyecto-equipo.jpg']],
      { 'hs-chips':[662,151,284,39], 'hs-datos':[295,220,636,360], 'hs-tabla':[319,301,910,499], 'hs-func':[758,307,160,490], 'hs-ult':[516,452,150,48], 'hs-rev':[944,220,310,340] }), steps: [
      { id:'3.1', label:'Los proyectos del grupo', cap:'Ahora, los proyectos del grupo', sub:'Activos, pendientes de resolución y finalizados, cada uno con su IP, fechas e importe.', ring:'#hs-chips' },
      { id:'3.2', label:'Datos del proyecto', cap:'Cada proyecto guarda sus datos clave', sub:'Código, orgánica, entidad financiadora, importe y fechas de inicio y fin: con ellos se vinculan los resultados al proyecto.', zoom:'#hs-datos', pad:30, max:1.4, act:h=>swap(h,'La','Lb') },
      { id:'3.3', label:'Equipo del proyecto', cap:'Cada persona, con su papel en el proyecto', sub:'IP, Co-IP, responsables de paquete de trabajo, investigadores… Esa estructura es la que después atribuye los resultados.', zoom:'#hs-tabla', pad:30, max:1.3, ring:'#hs-func', act:h=>swap(h,'Lb','Lc') },
      { id:'3.4', label:'Revisión de datos', cap:'Y siempre se sabe cuándo se revisaron los datos', sub:'«Última revisión» indica la fecha de la última comprobación del proyecto.', zoom:'#hs-datos', pad:30, max:1.4, ring:'#hs-ult', act:h=>swap(h,'Lc','Lb') },
      { id:'3.5', label:'Revisión de datos', cap:'Quién lo revisó, y cuándo', sub:'Quien consulte el proyecto, a cualquier hora, sabe que los datos están al día y quién los comprobó por última vez.', zoom:'#hs-rev', pad:40, max:1.8 }] }
    ];
