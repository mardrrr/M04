# GastroAlcalá
 
Blog gastronómico de Alcalá de Henares y alrededores. Hecho con HTML, CSS y JavaScript Vanilla, sin librerías ni frameworks.
 
## Planificación
 
| Requisito | Respuesta |
|---|---|
| Temática | Blog gastronómico de Alcalá de Henares |
| Objetivo | Dar a conocer bares y restaurantes de Alcalá de Henares y alrededores, permitiendo al usuario buscarlos por nombre, filtrarlos por tipo de comida y consultar su información. |
| Target | Hombres y mujeres de 20 a 45 años residentes en Alcalá de Henares o alrededores, con nivel socioeconómico medio-alto |
| Alcance | Local |
| Nombre del sitio | GastroAlcalá |
| Logo del sitio | [assets/logo.svg](assets/logo.svg) |
| Paleta de colores | Primario oscuro `#FFA000`, Primario `#FFC107`, Primario claro `#FFECB3`, Texto/iconos `#212121`, Acento `#795548`, Texto primario `#212121`, Texto secundario `#757575`, Divisor `#BDBDBD` |
| Nombre y URL API externa | Overpass API (OpenStreetMap): `https://overpass-api.de/api/interpreter` (servidor alternativo: `https://overpass.private.coffee/api/interpreter`) |
| Tipografía principal | Montserrat. H1: 32px, H2: 30px, H3: 24px |
| Tipografía secundaria | Arial. Párrafo: 1rem (16px) |
| Repositorio GitHub | https://github.com/mardrrr/M04 |
| Despliegue Vercel | [https://m04-gilt.vercel.app](https://m04-gilt.vercel.app/) |
 
## Bocetos
 
### Móvil
![Boceto móvil](assets/boceto-mobile.jpg)
 
### Escritorio
![Boceto escritorio](assets/boceto-desktop.jpg)
 
## Funcionamiento
 
- **Inicio:** presentación del blog y menú de navegación.
- **Restaurantes:** listado de bares y restaurantes obtenido de la API.
- **Buscador y filtros:** búsqueda por nombre y filtro por tipo de comida, con mensajes de carga, error y "sin resultados".
- **Información:** cada tarjeta despliega dirección, teléfono, horario y enlace al mapa, si están disponibles.
- **Controles:** modo oscuro/claro, tamaño del texto y botones para ocultar el menú y los filtros.
- **API:** `fetch` con `async/await` y `try...catch`, indicador de carga y botón de reintento. Si ningún servidor de Overpass responde, se muestran datos de OpenStreetMap guardados el 17/12/2026 en `assets/locales.json`.
- **Contacto:** formulario de demostración para recomendar un local (no guarda los datos).
 
## Capturas de pantalla
 
![Listado de locales](assets/captura-listado.jpg)
![Búsqueda y filtro](assets/captura-filtro.jpg)
![Modo oscuro](assets/captura-oscuro.jpg)
 
## Estructura del proyecto
 
```
├── index.html
├── README.md
├── css/styles.css
├── js/
│   ├── api.js       (petición a la API)
│   ├── filtros.js   (buscador y tarjetas)
│   ├── ui.js        (modo oscuro, texto y colapso)
│   └── main.js      (arranque y estados)
└── assets/
    ├── logo.svg
    ├── locales.json  (copia de datos si falla la API)
    ├── boceto-mobile.jpg
    └── boceto-desktop.jpg
```
 
## Declaración Transparente de IA
 
| Herramienta | Tarea |
|---|---|
| Claude | Revisión de la tabla de planificación, revisión y consulta código de la web (CSS, JavaScript) y ayuda para resolver errores de la API|
| Gemini | Información sobre restauración en Alcalá de Henares y transformación del logo hecho en Canva a vector |
