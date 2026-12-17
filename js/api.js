// Consumo de la API externa (Overpass / OpenStreetMap)
const API_URLS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.private.coffee/api/interpreter'
];
// Bares, pubs y restaurantes a menos de 8 km del centro de Alcalá de Henares
const CONSULTA = '[out:json][timeout:25];nwr["amenity"~"^(restaurant|bar|pub)$"]["name"](around:8000,40.4818,-3.3643);out center tags;';
const COCINAS = {
  spanish: 'Española', regional: 'Regional', tapas: 'Tapas', italian: 'Italiana', pizza: 'Pizza',
  chinese: 'China', japanese: 'Japonesa', sushi: 'Sushi', asian: 'Asiática', indian: 'India',
  mexican: 'Mexicana', burger: 'Hamburguesas', kebab: 'Kebab', mediterranean: 'Mediterránea',
  seafood: 'Marisco', american: 'Americana', peruvian: 'Peruana', chicken: 'Pollo', coffee_shop: 'Cafetería',
  french: 'Francesa', greek: 'Griega', ice_cream: 'Helados', vegetarian: 'Vegetariana'
};
const TIPOS = { restaurant: 'Restaurante', bar: 'Bar', pub: 'Pub' };

function convertir({ tags, lat, lon, center }) {
  const cocinas = (tags.cuisine || '').split(';').map((c) => c.trim()).filter(Boolean)
    .map((c) => COCINAS[c] || c.replace(/_/g, ' '));
  return {
    nombre: tags.name,
    tipo: TIPOS[tags.amenity],
    cocinas,
    direccion: [tags['addr:street'], tags['addr:housenumber']].filter(Boolean).join(', '),
    telefono: tags.phone || tags['contact:phone'],
    horario: tags.opening_hours,
    web: tags.website || tags['contact:website'],
    lat: lat ?? center.lat,
    lon: lon ?? center.lon
  };
}

async function obtenerLocales() {
  for (const url of API_URLS) {
    try {
      const respuesta = await fetch(url, {
        method: 'POST',
        body: new URLSearchParams({ data: CONSULTA }),
        signal: AbortSignal.timeout(30000)
      });
      if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
      const datos = await respuesta.json();
      if (!datos.elements?.length) throw new Error(datos.remark || 'Sin resultados');
      return datos.elements.map(convertir).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    } catch (error) {
      console.warn('Ha fallado ' + url, error);
    }
  }
   const copia = await fetch('assets/locales.json');
  if (!copia.ok) throw new Error('Ningún servidor ha respondido');
  const guardados = await copia.json();
  return guardados.elements.map(convertir).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
}
