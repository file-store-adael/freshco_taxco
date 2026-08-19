/* =====================================================================
   FRESHCO TAXCO — DATOS DEL NEGOCIO
   ---------------------------------------------------------------------
   Este archivo concentra TODA la información editable de la app:
   datos del negocio, categorías y productos del menú.

   Para actualizar el menú, precios, fotos u horarios, edita únicamente
   este archivo — no es necesario tocar index.html ni script.js.

   Los campos marcados como needsConfig:true todavía no tienen un dato
   público confirmado (precio, foto, etc). Se muestran en la interfaz
   como "Próximamente" / "Por confirmar" hasta que se complete el dato.
   ===================================================================== */

const BUSINESS = {
  name: "freshCo",
  tagline: "Café & Restaurante",
  shortPitch: "Bowls, brunch y bebidas frescas en el corazón de Taxco.",
  bioQuote: "Alegramos tus momentos", // texto público de la bio de Instagram

  address: {
    street: "C. Benito Juárez 27, Centro",
    city: "Taxco de Alarcón, Guerrero",
    mapsUrl: "https://maps.app.goo.gl/Lv23gSFvDNa3wtYU6",
    lat: 18.5588934,
    lng: -99.6037848
  },

  // Horarios publicados en la biografía de Instagram (@freshco_taxco)
  hours: [
    { days: "Martes a Jueves", time: "7:30 AM – 6:00 PM" },
    { days: "Viernes a Domingo", time: "7:30 AM – 10:00 PM" },
    { days: "Lunes", time: "Cerrado" }
  ],

  phone: {
    display: "762 122 3833",
    whatsapp: "527621223833", // formato internacional sin signos, para wa.me
    needsConfig: false
  },

  instagram: {
    handle: "@freshco_taxco",
    url: "https://www.instagram.com/freshco_taxco/",
    followers: 1419,
    posts: 136
  },

  // FreshCo no publica sus reseñas de Google de forma estructurada/API.
  // Este bloque queda preparado para conectarse a la Google Places API
  // (o a un feed autorizado) más adelante. No se inventan calificaciones,
  // conteos ni comentarios.
  googleReviews: {
    connected: false,
    rating: null,
    totalReviews: null,
    reviews: [], // se llenará automáticamente al conectar la API
    profileUrl: "https://maps.app.goo.gl/Lv23gSFvDNa3wtYU6"
  }
};

/* ---------------------------------------------------------------------
   CATEGORÍAS Y PRODUCTOS
   ---------------------------------------------------------------------
   FreshCo se identifica públicamente como un restaurante de bowls,
   brunch y opciones vegetarianas/veganas ("Bowls & más"). No existe
   un menú público con nombres de platillos y precios verificables,
   así que las categorías reales quedan creadas y listas, pero cada
   producto debe agregarse aquí con su información real (nombre,
   descripción, precio, foto) antes de publicar la app.

   Cómo agregar un producto:
   {
     id: "identificador-unico",
     category: "bowls" | "desayunos" | "bebidas",
     name: "Nombre real del platillo",
     description: "Descripción corta y real",
     price: 120,            // número, o null si aún no se define
     image: "images/xxx.jpg",
     options: []             // opcional: tamaños/extras reales, si existen
   }
   --------------------------------------------------------------------- */

const CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "bowls", label: "Bowls" },
  { id: "desayunos", label: "Desayunos" },
  { id: "bebidas", label: "Bebidas" }
];

// Sin productos verificados públicamente todavía: el dueño del negocio
// debe completar esta lista con su menú real (nombre, precio, foto).
// La interfaz muestra un estado "menú por configurar" mientras esté vacía.
const PRODUCTS = [];
