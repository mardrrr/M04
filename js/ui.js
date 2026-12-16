function leer(clave) {
  try { return localStorage.getItem(clave); } catch { return null; }
}

function guardar(clave, valor) {
  try { localStorage.setItem(clave, valor); } catch { /* almacenamiento no disponible */ }
}

function aplicarTema(oscuro) {
  document.body.classList.toggle('oscuro', oscuro);
  $('tema').textContent = oscuro ? 'Modo claro' : 'Modo oscuro';
}

let escala = Number(leer('escala')) || 100;
function aplicarEscala(valor) {
  escala = Math.min(150, Math.max(100, valor));
  document.documentElement.style.fontSize = escala + '%';
  $('menos').disabled = escala === 100;
  $('mas-texto').disabled = escala === 150;
  guardar('escala', escala);
}

function alternar(boton, nombre) {
  const panel = $(boton.getAttribute('aria-controls'));
  panel.hidden = !panel.hidden;
  boton.setAttribute('aria-expanded', String(!panel.hidden));
  boton.textContent = (panel.hidden ? 'Mostrar ' : 'Ocultar ') + nombre;
}

function iniciarControles() {
  aplicarTema(leer('tema') === 'oscuro');
  aplicarEscala(escala);
  $('tema').addEventListener('click', () => {
    const oscuro = !document.body.classList.contains('oscuro');
    aplicarTema(oscuro);
    guardar('tema', oscuro ? 'oscuro' : 'claro');
  });
  $('menos').addEventListener('click', () => aplicarEscala(escala - 10));
  $('mas-texto').addEventListener('click', () => aplicarEscala(escala + 10));
  $('ver-menu').addEventListener('click', (e) => alternar(e.currentTarget, 'menú'));
  $('ver-filtros').addEventListener('click', (e) => alternar(e.currentTarget, 'filtros'));
}
