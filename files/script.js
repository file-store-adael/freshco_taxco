/* =====================================================================
   FRESHCO TAXCO — LÓGICA DE LA APP
   ===================================================================== */

(function(){
  "use strict";

  const $  = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));

  const state = {
    view: "home",
    category: "todos",
    query: ""
  };

  /* ---------------------------------------------------------------
     ICONOS por categoría (placeholders elegantes mientras no haya
     fotografías reales configuradas en data.js)
     --------------------------------------------------------------- */
  const CATEGORY_ICON = {
    bowls: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16l-1.2 8.4A2 2 0 0 1 17 20H7a2 2 0 0 1-2-1.6L4 10Z"/><path d="M4 10a8 8 0 0 1 16 0"/></svg>',
    desayunos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>',
    bebidas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l-1.5 15.5A2 2 0 0 1 14.5 20h-5a2 2 0 0 1-2-1.5L6 3Z"/><path d="M6 8h12"/></svg>',
    default: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2C9 2 6.5 4 6.5 7.5c0 4 3 6 3 6"/><path d="M12 2c3 0 5.5 2 5.5 5.5 0 4-3 6-3 6"/><path d="M12 22V13"/></svg>'
  };

  /* =================================================================
     NAVEGACIÓN
     ================================================================= */
  function goTo(view){
    state.view = view;
    $$(".view").forEach(v => v.classList.remove("active"));
    $("#view-" + view).classList.add("active");

    $$(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.nav === view));

    const titles = {
      home: "freshCo",
      menu: "Menú",
      resenas: "Reseñas",
      ubicacion: "Ubicación",
      contacto: "Contacto"
    };
    $("#topbarTitle span").textContent = titles[view] || "freshCo";
    $("#btnBack").style.visibility = view === "home" ? "hidden" : "visible";
    $("#btnSearchTop").style.visibility = view === "menu" ? "visible" : "hidden";

    document.getElementById("app").scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    window.scrollTo(0, 0);
  }

  $$("[data-nav]").forEach(el => {
    el.addEventListener("click", () => goTo(el.dataset.nav));
  });
  $("#btnBack").addEventListener("click", () => goTo("home"));
  $("#btnVerMenu").addEventListener("click", () => goTo("menu"));
  $("#btnSearchTop").addEventListener("click", () => { $("#searchInput").focus(); });

  /* =================================================================
     HOME — datos del negocio
     ================================================================= */
  function renderHome(){
    $("#infoAddress").textContent = BUSINESS.address.street;
    $("#fullAddress").textContent = BUSINESS.address.street + ", " + BUSINESS.address.city;
    $("#qcInstaHandle").textContent = BUSINESS.instagram.handle;
    $("#igHandle2").textContent = BUSINESS.instagram.handle;
    $("#igFollowers").textContent = BUSINESS.instagram.followers.toLocaleString("es-MX");

    // horario de hoy
    const todayIdx = new Date().getDay(); // 0=domingo
    const map = { 1:"Lunes", 2:"Martes a Jueves", 3:"Martes a Jueves", 4:"Martes a Jueves", 5:"Viernes a Domingo", 6:"Viernes a Domingo", 0:"Viernes a Domingo" };
    const label = map[todayIdx];
    const entry = BUSINESS.hours.find(h => h.days === label) || BUSINESS.hours[0];
    $("#infoHoursToday").textContent = entry.time;

    $("#qcInstagram").addEventListener("click", () => window.open(BUSINESS.instagram.url, "_blank"));
  }

  /* =================================================================
     MENÚ — categorías, búsqueda, listado de productos
     ================================================================= */
  function renderChips(){
    const row = $("#chipRow");
    row.innerHTML = "";
    CATEGORIES.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = "chip" + (cat.id === state.category ? " active" : "");
      btn.textContent = cat.label;
      btn.addEventListener("click", () => {
        state.category = cat.id;
        renderChips();
        renderMenu();
      });
      row.appendChild(btn);
    });
  }

  function filteredProducts(){
    return PRODUCTS.filter(p => {
      const matchCat = state.category === "todos" || p.category === state.category;
      const matchQuery = !state.query || (p.name + " " + p.description).toLowerCase().includes(state.query.toLowerCase());
      return matchCat && matchQuery;
    });
  }

  function productCard(p){
    const btn = document.createElement("button");
    btn.className = "product-card";
    const iconSvg = CATEGORY_ICON[p.category] || CATEGORY_ICON.default;
    btn.innerHTML = `
      <div class="product-thumb">${ p.image ? `<img src="${p.image}" alt="${p.name}">` : iconSvg }</div>
      <div class="product-info">
        <h4>${p.name}</h4>
        <p>${p.description || ""}</p>
      </div>
      <div class="product-price">${ p.price != null ? "$" + p.price : "—" }</div>
      <svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
    `;
    btn.addEventListener("click", () => openProduct(p));
    return btn;
  }

  function renderMenu(){
    const container = $("#menuContent");
    container.innerHTML = "";
    const items = filteredProducts();

    if (PRODUCTS.length === 0){
      container.appendChild(emptyState(
        "Menú por configurar",
        "Todavía no se han cargado los productos reales de freshCo. Agrega cada platillo con su nombre, precio y foto en el archivo data.js para que aparezca aquí automáticamente.",
        "const PRODUCTS = [ { id, category, name, description, price, image } ]"
      ));
      return;
    }

    if (items.length === 0){
      container.appendChild(emptyState("Sin resultados", "No encontramos productos que coincidan con tu búsqueda o categoría."));
      return;
    }

    if (state.category === "todos"){
      CATEGORIES.filter(c => c.id !== "todos").forEach(cat => {
        const inCat = items.filter(p => p.category === cat.id);
        if (inCat.length === 0) return;
        const h = document.createElement("div");
        h.className = "cat-heading";
        h.textContent = cat.label;
        container.appendChild(h);
        const list = document.createElement("div");
        list.className = "product-list";
        inCat.forEach(p => list.appendChild(productCard(p)));
        container.appendChild(list);
      });
    } else {
      const list = document.createElement("div");
      list.className = "product-list";
      items.forEach(p => list.appendChild(productCard(p)));
      container.appendChild(list);
    }
  }

  function emptyState(title, text, code){
    const div = document.createElement("div");
    div.className = "empty-state";
    div.innerHTML = `
      <svg class="es-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h16l-1.2 8.4A2 2 0 0 1 17 20H7a2 2 0 0 1-2-1.6L4 10Z"/><path d="M4 10a8 8 0 0 1 16 0"/></svg>
      <h4>${title}</h4>
      <p>${text}</p>
      ${ code ? `<code>${code}</code>` : "" }
    `;
    return div;
  }

  $("#searchInput").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderMenu();
  });

  /* =================================================================
     MODAL DE PRODUCTO
     ================================================================= */
  let selectedOptions = {};

  function openProduct(p){
    selectedOptions = {};
    const iconSvg = CATEGORY_ICON[p.category] || CATEGORY_ICON.default;
    $("#modalImage").innerHTML = p.image ? `<img src="${p.image}" alt="${p.name}">` : iconSvg;
    $("#modalName").textContent = p.name;
    $("#modalPrice").textContent = p.price != null ? "$" + p.price + " MXN" : "Precio por confirmar";
    $("#modalDesc").textContent = p.description || "Descripción no disponible por el momento.";

    const optWrap = $("#modalOptions");
    optWrap.innerHTML = "";
    (p.options || []).forEach(group => {
      const g = document.createElement("div");
      g.className = "opt-group";
      const h = document.createElement("h5");
      h.textContent = group.name;
      g.appendChild(h);
      const pills = document.createElement("div");
      pills.className = "opt-pills";
      group.choices.forEach((choice, i) => {
        const pill = document.createElement("button");
        pill.className = "opt-pill" + (i === 0 ? " active" : "");
        pill.textContent = choice.label + (choice.extra ? ` +$${choice.extra}` : "");
        pill.addEventListener("click", () => {
          Array.from(pills.children).forEach(c => c.classList.remove("active"));
          pill.classList.add("active");
          selectedOptions[group.name] = choice.label;
        });
        pills.appendChild(pill);
      });
      g.appendChild(pills);
      optWrap.appendChild(g);
    });

    $("#modalOverlay").classList.add("open");
  }

  function closeModal(){ $("#modalOverlay").classList.remove("open"); }
  $("#modalCloseBtn").addEventListener("click", closeModal);
  $("#modalOverlay").addEventListener("click", (e) => { if (e.target.id === "modalOverlay") closeModal(); });

  /* =================================================================
     RESEÑAS
     ================================================================= */
  function renderReviews(){
    const card = $("#ratingCard");
    const gr = BUSINESS.googleReviews;

    if (!gr.connected || gr.rating == null){
      card.innerHTML = `
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" style="color:var(--brown-soft); margin:0 auto 10px;"><path d="m12 2 3 6.5 7 .9-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-.9Z"/></svg>
        <h4 style="font-family:var(--font-display); margin:0 0 6px;">Reseñas por conectar</h4>
        <p style="color:var(--ink-soft); font-size:0.85rem; line-height:1.5; margin:0;">
          Esta sección está lista para mostrar automáticamente la calificación real y las reseñas de Google de freshCo
          en cuanto se conecte la Google Places API (o fuente autorizada). Mientras tanto, consulta las reseñas
          directamente en el perfil de Google.
        </p>
        <span class="google-badge">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12s3.36-7.27 7.19-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.19 2C6.42 2 2.03 6.8 2.03 12s4.39 10 10.16 10c5.52 0 9.55-3.87 9.55-9.6 0-1.13-.17-1.9-.39-2.3Z"/></svg>
          Reseñas de Google
        </span>
      `;
    } else {
      card.innerHTML = `
        <div class="big">${gr.rating}</div>
        <div class="stars">${"★".repeat(Math.round(gr.rating))}${"☆".repeat(5-Math.round(gr.rating))}</div>
        <div class="rating-count">${gr.totalReviews} reseñas</div>
        <span class="google-badge">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12s3.36-7.27 7.19-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.19 2C6.42 2 2.03 6.8 2.03 12s4.39 10 10.16 10c5.52 0 9.55-3.87 9.55-9.6 0-1.13-.17-1.9-.39-2.3Z"/></svg>
          Reseñas de Google
        </span>
      `;
    }

    const list = $("#reviewsList");
    list.innerHTML = "";
    gr.reviews.forEach(r => {
      const div = document.createElement("div");
      div.className = "review-card";
      div.innerHTML = `
        <div class="review-head">
          <span class="review-user">${r.user}</span>
          <span class="review-date">${r.date}</span>
        </div>
        <div class="stars" style="font-size:0.8rem; margin:0 0 4px;">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div>
        <p class="review-text">${r.text}</p>
      `;
      list.appendChild(div);
    });
  }

  $("#btnGoogleProfile").addEventListener("click", () => window.open(BUSINESS.googleReviews.profileUrl, "_blank"));

  /* =================================================================
     UBICACIÓN
     ================================================================= */
  function renderLocation(){
    const list = $("#hoursList");
    list.innerHTML = "";
    BUSINESS.hours.forEach(h => {
      const row = document.createElement("div");
      row.className = "info-row";
      row.innerHTML = `<span>${h.days}</span><span>${h.time}</span>`;
      list.appendChild(row);
    });
  }
  $("#btnOpenMaps").addEventListener("click", () => window.open(BUSINESS.address.mapsUrl, "_blank"));

  /* =================================================================
     CONTACTO
     ================================================================= */
  function renderContact(){
    const list = $("#contactList");
    list.innerHTML = "";

    const items = [];

    if (BUSINESS.phone && !BUSINESS.phone.needsConfig){
      items.push({
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16.5v2.4a1.6 1.6 0 0 1-1.75 1.6 15.7 15.7 0 0 1-6.85-2.44 15.5 15.5 0 0 1-4.76-4.76A15.7 15.7 0 0 1 5.2 6.45 1.6 1.6 0 0 1 6.79 4.7h2.4a1.6 1.6 0 0 1 1.6 1.38c.1.78.28 1.55.53 2.29a1.6 1.6 0 0 1-.4 1.68l-1 1a12.7 12.7 0 0 0 4.76 4.76l1-1a1.6 1.6 0 0 1 1.68-.4c.74.25 1.5.42 2.29.53a1.6 1.6 0 0 1 1.36 1.62Z"/></svg>',
        title: "WhatsApp",
        sub: BUSINESS.phone.display,
        action: () => window.open("https://wa.me/" + BUSINESS.phone.whatsapp, "_blank")
      });
      items.push({
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16.5v2.4a1.6 1.6 0 0 1-1.75 1.6 15.7 15.7 0 0 1-6.85-2.44 15.5 15.5 0 0 1-4.76-4.76A15.7 15.7 0 0 1 5.2 6.45 1.6 1.6 0 0 1 6.79 4.7h2.4a1.6 1.6 0 0 1 1.6 1.38c.1.78.28 1.55.53 2.29a1.6 1.6 0 0 1-.4 1.68l-1 1a12.7 12.7 0 0 0 4.76 4.76l1-1a1.6 1.6 0 0 1 1.68-.4c.74.25 1.5.42 2.29.53a1.6 1.6 0 0 1 1.36 1.62Z"/></svg>',
        title: "Llamar",
        sub: BUSINESS.phone.display,
        action: () => window.location.href = "tel:+" + BUSINESS.phone.whatsapp
      });
    } else {
      items.push({
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16.5v2.4a1.6 1.6 0 0 1-1.75 1.6 15.7 15.7 0 0 1-6.85-2.44 15.5 15.5 0 0 1-4.76-4.76A15.7 15.7 0 0 1 5.2 6.45 1.6 1.6 0 0 1 6.79 4.7h2.4a1.6 1.6 0 0 1 1.6 1.38c.1.78.28 1.55.53 2.29a1.6 1.6 0 0 1-.4 1.68l-1 1a12.7 12.7 0 0 0 4.76 4.76l1-1a1.6 1.6 0 0 1 1.68-.4c.74.25 1.5.42 2.29.53a1.6 1.6 0 0 1 1.36 1.62Z"/></svg>',
        title: "WhatsApp / Teléfono",
        sub: "Número por configurar",
        action: () => showToast("Agrega el número en data.js")
      });
    }

    items.push({
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1"/></svg>',
      title: "Instagram",
      sub: BUSINESS.instagram.handle,
      action: () => window.open(BUSINESS.instagram.url, "_blank")
    });
    items.push({
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6.5 7-11.5A7 7 0 0 0 5 9.5C5 14.5 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.3"/></svg>',
      title: "Google Maps",
      sub: "Cómo llegar",
      action: () => window.open(BUSINESS.address.mapsUrl, "_blank")
    });

    items.forEach(it => {
      const btn = document.createElement("button");
      btn.className = "contact-item";
      btn.innerHTML = `<div class="ci-icon">${it.icon}</div><div><b>${it.title}</b><small>${it.sub}</small></div>`;
      btn.addEventListener("click", it.action);
      list.appendChild(btn);
    });
  }

  $("#btnOpenInstagram").addEventListener("click", () => window.open(BUSINESS.instagram.url, "_blank"));

  /* =================================================================
     BACK TO TOP
     ================================================================= */
  window.addEventListener("scroll", () => {
    $("#topFab").classList.toggle("show", window.scrollY > 320);
  });
  $("#topFab").addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

  /* =================================================================
     TOAST
     ================================================================= */
  let toastTimer;
  function showToast(msg){
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* =================================================================
     INIT
     ================================================================= */
  function init(){
    renderHome();
    renderChips();
    renderMenu();
    renderReviews();
    renderLocation();
    renderContact();
    goTo("home");

    if ("serviceWorker" in navigator){
      // Registro best-effort de PWA; si falla (p.ej. abierto como archivo local), se ignora.
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
