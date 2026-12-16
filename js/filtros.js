const POR_PAGINA = 10;
const $ = (id) => document.getElementById(id);
let locales = [];
let visibles = POR_PAGINA;

const normalizar = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function crear(etiqueta, texto) {
  const el = document.createElement(etiqueta);
  if (texto) el.textContent = texto;
  return el;
}

function enlace(texto, url) {
  const a = crear('a', texto);
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

function tarjeta(local) {
  const art = crear('article');
  art.append(crear('h3', local.nombre), crear('p', [local.tipo, ...local.cocinas].join(' · ')));
  const info = crear('details');
  info.append(
    crear('summary', 'Ver información'),
    crear('p', 'Dirección: ' + (local.direccion || 'no disponible')),
    crear('p', 'Teléfono: ' + (local.telefono || 'no disponible')),
  );
  if (/^https?:\/\//i.test(local.web || '')) info.append(enlace('Web', local.web), ' · ');
  info.append(enlace('Ver en el mapa', `https://www.openstreetmap.org/?mlat=${local.lat}&mlon=${local.lon}#map=18/${local.lat}/${local.lon}`));
  art.append(info);
  return art;
}

function mostrar() {
  const texto = normalizar($('buscador').value.trim());
  const tipo = $('tipo').value;
  const filtrados = locales.filter((l) =>
    normalizar(l.nombre).includes(texto) && (!tipo || l.cocinas.includes(tipo)));
  $('lista').replaceChildren(...filtrados.slice(0, visibles).map(tarjeta));
  $('estado').textContent = filtrados.length
    ? `Locales encontrados: ${filtrados.length}`
    : 'No hay resultados con esa búsqueda.';
  $('mas').hidden = filtrados.length <= visibles;
}

function rellenarTipos() {
  const cocinas = [...new Set(locales.flatMap((l) => l.cocinas))].sort((a, b) => a.localeCompare(b, 'es'));
  $('tipo').replaceChildren(new Option('Todos', ''), ...cocinas.map((c) => new Option(c, c)));
}

function filtrar() {
  visibles = POR_PAGINA;
  if (locales.length) mostrar();
}
