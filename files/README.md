# freshCo Taxco — Menú Digital

App móvil (HTML/CSS/JS puro, sin dependencias de build) para consultar el
menú de **freshCo Taxco** desde un código QR.

## Cómo abrirla
Abre `index.html` en cualquier navegador, o súbela a un hosting (Netlify,
Vercel, GitHub Pages, etc.) para generar el código QR hacia esa URL.

## Estructura
```
index.html      → estructura de la app (secciones y navegación inferior)
style.css       → estilos (neumorphism, paleta café/verde/crema)
script.js       → lógica: navegación, render de menú, búsqueda, modal, reseñas
data.js         → TODOS los datos editables (ver abajo)
manifest.json   → configuración PWA (instalar en pantalla de inicio)
sw.js           → service worker básico para carga offline
assets/         → ícono de la app
images/         → coloca aquí las fotos reales de los productos
```

## Qué es real y qué falta por configurar
Con base en la información pública de Google Maps e Instagram
(`@freshco_taxco`) al día de hoy, ya están cargados en `data.js`:

- Nombre, dirección y coordenadas (Google Maps).
- Horarios (bio de Instagram): Mar-Jue 7:30am-6pm, Vie-Dom 7:30am-10pm.
- Teléfono / WhatsApp.
- Usuario, seguidores y enlace de Instagram.

**Pendiente de configurar** (no se inventó ningún dato):

1. **Menú (`PRODUCTS` en `data.js`)** — no existe un menú público
   estructurado con nombres y precios verificables, así que la lista
   está vacía. Agrega cada platillo real siguiendo el formato indicado
   en los comentarios del archivo. La interfaz ya soporta categorías,
   búsqueda, precios, fotos y opciones/extras — solo falta el contenido.
2. **Reseñas de Google** — la sección está lista para conectarse a la
   Google Places API (u otra fuente autorizada) estableciendo
   `googleReviews.connected = true` y completando `rating`,
   `totalReviews` y `reviews` en `data.js`. Mientras tanto, el botón
   "Ver todas las reseñas en Google" enlaza directamente al perfil real.
3. **Fotografías de productos** — usa íconos de referencia hasta que
   agregues las fotos reales en la carpeta `images/` y las enlaces desde
   `data.js` (`image: "images/nombre.jpg"`).

## Personalización rápida
Todo el contenido (nombre, dirección, horarios, teléfono, menú) vive en
`data.js`. No es necesario tocar HTML/CSS/JS para actualizarlo.
