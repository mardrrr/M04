async function cargar() {
  $('estado').textContent = 'Cargando locales…';
  $('cargador').hidden = false;
  $('reintentar').hidden = true;
  try {
    locales = await obtenerLocales();
    rellenarTipos();
    mostrar();
  } catch (error) {
    console.error(error);
    $('estado').textContent = 'No se han podido cargar los locales. Comprueba tu conexión e inténtalo de nuevo.';
    $('reintentar').hidden = false;
  } finally {
    $('cargador').hidden = true;
  }
}

$('buscador').addEventListener('input', filtrar);
$('tipo').addEventListener('change', filtrar);
$('filtros').addEventListener('submit', (e) => e.preventDefault());
$('mas').addEventListener('click', () => { visibles += POR_PAGINA; mostrar(); });
$('reintentar').addEventListener('click', cargar);
$('recomendar').addEventListener('submit', (e) => {
  e.preventDefault();
  $('gracias').textContent = 'Gracias! (Demostración: la recomendación todavía no se guarda hasta revisión.)';
  e.target.reset();
});

iniciarControles();
cargar();
