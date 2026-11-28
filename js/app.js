/* ============================================================
   SALTATU · Lógica de la web
   Carrito, catálogo, formulario, email y animaciones.
   ============================================================ */
(() => {
  "use strict";

  const CFG = window.SALTATU_CONFIG || {
    email: "saltatueventos@gmail.com",
    formsubmitEndpoint: "https://formsubmit.co/ajax/saltatueventos@gmail.com",
    area: "Villagarcía de Arousa y alrededores"
  };
  const PRODUCTS = window.SALTATU_PRODUCTS || [];
  const CATEGORIES = window.SALTATU_CATEGORIES || [];
  const CART_KEY = "saltatu_cart_v1";
  const MAX_QTY = 99;
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const money = new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0
  });
  const dateLong = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const state = {
    cart: {},
    filter: "todo",
    step: 1,
    productQty: 1,
    activeProduct: null,
    galleryIndex: 0,
    lastOrder: null,
    orderSent: false,
    cartOpen: false,
    productOpen: false,
    checkoutOpen: false,
    lastFocus: null
  };

  const els = {
    header: $("#siteHeader"),
    progress: $("#scrollProgressBar"),
    nav: $("#navLinks"),
    mobileToggle: $("#mobileToggle"),
    cartButton: $("#cartButton"),
    cartCount: $("#cartCount"),
    cartDrawer: $("#cartDrawer"),
    cartBackdrop: $("#cartBackdrop"),
    cartItems: $("#cartItems"),
    cartEmpty: $("#cartEmpty"),
    cartFooter: $("#cartFooter"),
    cartTotal: $("#cartTotal"),
    cartNote: $("#cartNote"),
    cartCountLabel: $("#cartCountLabel"),
    checkoutBtn: $("#checkoutBtn"),
    clearCartBtn: $("#clearCartBtn"),
    filters: $("#catalogFilters"),
    catalogGrid: $("#catalogGrid"),
    resultsCount: $("#resultsCount"),
    productModal: $("#productModal"),
    productModalContent: $("#productModalContent"),
    checkoutModal: $("#checkoutModal"),
    checkoutForm: $("#checkoutForm"),
    checkoutSteps: $("#checkoutSteps"),
    checkoutMain: $("#checkoutMain"),
    checkoutSuccess: $("#checkoutSuccess"),
    checkoutError: $("#checkoutError"),
    checkoutErrorDetail: $("#checkoutErrorDetail"),
    checkoutSummaryItems: $("#checkoutSummaryItems"),
    checkoutTotal: $("#checkoutTotal"),
    checkoutSummaryNote: $("#checkoutSummaryNote"),
    mobileSummary: $("#mobileSummary"),
    prevStepBtn: $("#prevStepBtn"),
    nextStepBtn: $("#nextStepBtn"),
    submitOrderBtn: $("#submitOrderBtn"),
    successText: $("#successText"),
    successRef: $("#successRef"),
    successEvent: $("#successEvent"),
    successTotal: $("#successTotal"),
    downloadSummaryBtn: $("#downloadSummaryBtn"),
    mailtoFallback: $("#mailtoFallback"),
    copySummaryBtn: $("#copySummaryBtn"),
    toastRegion: $("#toastRegion"),
    confettiCanvas: $("#confettiCanvas"),
    lightbox: $("#lightbox"),
    lightboxImage: $("#lightboxImage"),
    lightboxCaption: $("#lightboxCaption"),
    lightboxAddBtn: $("#lightboxAddBtn"),
    galleryItems: $$(".gallery-item")
  };

  /* ---------- HELPERS ---------- */
  function formatPrice(value) {
    return money.format(Number(value) || 0);
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[char]));
  }

  function getProduct(id) {
    return PRODUCTS.find((product) => product.id === id);
  }

  function categoryLabel(id) {
    const category = CATEGORIES.find((item) => item.id === id);
    return category ? category.label : "";
  }

  function todayISO() {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().slice(0, 10);
  }

  function formatDate(iso) {
    if (!iso) return "—";
    const date = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(date.getTime())) return iso;
    const text = dateLong.format(date);
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function qtyLabel(product, qty) {
    const map = {
      unidad: ["unidad", "unidades"],
      hora: ["hora", "horas"],
      persona: ["persona", "personas"],
      monitor: ["monitor", "monitores"],
      pack: ["pack", "packs"]
    };
    const pair = map[product.qtyUnit] || ["unidad", "unidades"];
    return qty === 1 ? pair[0] : pair[1];
  }

  function priceText(product) {
    if (product.priceText) return `${product.priceText}${product.unit ? ` ${product.unit}` : ""}`;
    return `${formatPrice(product.price)}${product.unit ? ` ${product.unit}` : ""}`;
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return {};
      const clean = {};
      Object.keys(parsed).forEach((id) => {
        const product = getProduct(id);
        const qty = Math.floor(Number(parsed[id]));
        if (product && qty > 0) clean[id] = Math.min(MAX_QTY, qty);
      });
      return clean;
    } catch {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch {
      /* El carro funciona igualmente en memoria. */
    }
  }

  function cartEntries() {
    return Object.entries(state.cart)
      .map(([id, qty]) => ({ product: getProduct(id), qty }))
      .filter((entry) => entry.product);
  }

  function cartCount() {
    return cartEntries().reduce((sum, entry) => sum + entry.qty, 0);
  }

  function cartTotal() {
    return cartEntries().reduce((sum, entry) => {
      if (entry.product.consult) return sum;
      return sum + entry.product.price * entry.qty;
    }, 0);
  }

  function cartHasConsult() {
    return cartEntries().some((entry) => entry.product.consult);
  }

  function cartHasComingSoon() {
    return cartEntries().some((entry) => entry.product.comingSoon);
  }

  function totalLabel() {
    const total = cartTotal();
    if (!total && cartHasConsult()) return "A consultar";
    return formatPrice(total);
  }

  /* ---------- CONFIGURACIÓN VISIBLE ---------- */
  function initConfig() {
    $$('[data-config="email"]').forEach((el) => {
      el.textContent = CFG.email;
      if (el.tagName === "A") el.setAttribute("href", `mailto:${CFG.email}`);
    });
    $$('[data-config="area"]').forEach((el) => {
      el.textContent = CFG.area;
    });
    $$('[data-config="phone"]').forEach((el) => {
      el.textContent = CFG.phone || "";
      if (el.tagName === "A") el.setAttribute("href", `tel:${String(CFG.phone || "").replace(/\s+/g, "")}`);
    });
    $$("[data-email-link]").forEach((el) => {
      const href = el.getAttribute("href") || "";
      if (!href || href.startsWith("mailto:")) {
        el.setAttribute("href", `mailto:${CFG.email}`);
      }
    });
    $$("[data-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ---------- CATÁLOGO ---------- */
  function artHTML(product) {
    return `
      <span class="art-blob" aria-hidden="true"></span>
      <span class="art-ring" aria-hidden="true"></span>
      <span class="art-emoji" aria-hidden="true">${escapeHTML(product.emoji || "🎉")}</span>
      <span class="art-spark art-spark--1" aria-hidden="true">✦</span>
      <span class="art-spark art-spark--2" aria-hidden="true">✧</span>
      <span class="art-spark art-spark--3" aria-hidden="true">✦</span>
      <span class="art-spark art-spark--4" aria-hidden="true">✧</span>
      <span class="art-label">${escapeHTML(product.artLabel || "Diversión Saltatu")}</span>
    `;
  }

  function mediaHTML(product) {
    if (product.image) {
      return `<img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}" loading="lazy" decoding="async">`;
    }
    return artHTML(product);
  }

  function priceHTML(product) {
    if (product.priceText) {
      return `<span class="price-value">${escapeHTML(product.priceText)}</span>`;
    }
    return `
      ${product.pricePrefix ? `<span class="price-prefix">${escapeHTML(product.pricePrefix)}</span>` : ""}
      <span class="price-value">${formatPrice(product.price)}</span>
      <span class="price-unit">${escapeHTML(product.unit || "")}</span>
    `;
  }

  function plusIcon() {
    return `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>`;
  }

  function productCard(product, index) {
    const artClass = product.image ? "" : ` art art--${product.art || "play"}`;
    const badge = product.badge
      ? `<span class="product-badge product-badge--${product.badgeTone || "pink"}">${escapeHTML(product.badge)}</span>`
      : "";
    const meta = (product.meta || [])
      .map((item) => `<li>${escapeHTML(item)}</li>`)
      .join("");
    const addClass = product.consult ? "add-btn add-btn--wide" : "add-btn";
    const addLabel = product.consult ? "Presupuestar" : "Añadir";

    return `
      <article class="product-card" data-id="${escapeHTML(product.id)}" data-category="${escapeHTML(product.category)}" style="animation-delay:${Math.min(index * 18, 260)}ms">
        <div class="product-media${artClass}">
          ${mediaHTML(product)}
          ${badge}
          <button class="media-open" type="button" data-view="${escapeHTML(product.id)}" aria-label="Ver detalles de ${escapeHTML(product.name)}"></button>
        </div>
        <div class="product-body">
          <span class="product-cat">${escapeHTML(categoryLabel(product.category))}</span>
          <h3 class="product-title"><button type="button" data-view="${escapeHTML(product.id)}">${escapeHTML(product.name)}</button></h3>
          <p class="product-desc">${escapeHTML(product.short)}</p>
          <ul class="product-meta">${meta}</ul>
          <div class="product-bottom">
            <div class="product-price">${priceHTML(product)}</div>
            <button class="${addClass}" type="button" data-add="${escapeHTML(product.id)}" aria-label="${addLabel} ${escapeHTML(product.name)}">
              ${plusIcon()}
              ${product.consult ? `<span>${addLabel}</span>` : ""}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderFilters() {
    els.filters.innerHTML = CATEGORIES.map((category) => `
      <button class="filter-btn${category.id === "todo" ? " is-active" : ""}" type="button" data-filter="${escapeHTML(category.id)}" aria-pressed="${category.id === "todo" ? "true" : "false"}">
        <span aria-hidden="true">${escapeHTML(category.emoji)}</span> ${escapeHTML(category.label)}
      </button>
    `).join("");
  }

  function renderCatalog() {
    els.catalogGrid.innerHTML = PRODUCTS.map(productCard).join("");
    applyFilter("todo", false);
  }

  function applyFilter(filter, animate = true) {
    state.filter = filter;
    let visible = 0;
    $$(".filter-btn", els.filters).forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    $$(".product-card", els.catalogGrid).forEach((card) => {
      const show = filter === "todo" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !show);
      if (show) {
        visible += 1;
        if (animate) {
          card.style.animation = "none";
          void card.offsetWidth;
          card.style.animation = "";
        }
      }
    });
    els.resultsCount.textContent = `${visible} ${visible === 1 ? "servicio" : "servicios"}`;
  }

  /* ---------- CARRITO ---------- */
  function renderCart() {
    const entries = cartEntries();
    const count = cartCount();
    const total = cartTotal();
    const hasConsult = cartHasConsult();
    const hasComing = cartHasComingSoon();

    els.cartCount.textContent = String(count);
    els.cartCountLabel.textContent = `(${count})`;
    els.cartEmpty.hidden = entries.length > 0;
    els.cartFooter.hidden = entries.length === 0;
    els.cartItems.hidden = entries.length === 0;

    if (!entries.length) {
      els.cartItems.innerHTML = "";
      return;
    }

    els.cartItems.innerHTML = entries.map(({ product, qty }) => {
      const consult = Boolean(product.consult);
      const lineTotal = consult ? "A consultar" : formatPrice(product.price * qty);
      const thumb = product.image
        ? `<img src="${escapeHTML(product.image)}" alt="" loading="lazy">`
        : `<span aria-hidden="true">${escapeHTML(product.emoji || "🎉")}</span>`;
      const qtyControls = consult
        ? `<span class="cart-unit">Presupuesto personalizado</span>`
        : `<div class="cart-qty">
            <button type="button" data-dec="${escapeHTML(product.id)}" aria-label="Quitar una ${qtyLabel(product, 1)} de ${escapeHTML(product.name)}">−</button>
            <span>${qty}</span>
            <em>${qtyLabel(product, qty)}</em>
            <button type="button" data-inc="${escapeHTML(product.id)}" aria-label="Añadir una ${qtyLabel(product, 1)} de ${escapeHTML(product.name)}">+</button>
          </div>`;

      return `
        <article class="cart-item">
          <div class="cart-thumb">${thumb}</div>
          <div class="cart-info">
            <h4>${escapeHTML(product.name)}</h4>
            <span class="cart-unit">${escapeHTML(priceText(product))}${product.comingSoon ? " · Próximamente" : ""}</span>
            ${qtyControls}
          </div>
          <div class="cart-line-total">${lineTotal}${consult ? "<small>según diseño</small>" : ""}</div>
          <button class="cart-remove" type="button" data-remove="${escapeHTML(product.id)}" aria-label="Eliminar ${escapeHTML(product.name)} del carro">×</button>
        </article>
      `;
    }).join("");

    els.cartTotal.textContent = total || hasConsult ? (total ? formatPrice(total) : "A consultar") : formatPrice(0);

    const notes = [];
    if (hasConsult) notes.push("Hay servicios a presupuestar. Te confirmamos el importe por email.");
    if (hasComing) notes.push("El tobogán acuático está próximo a llegar; confirmamos disponibilidad para tu fecha.");
    els.cartNote.hidden = notes.length === 0;
    els.cartNote.textContent = notes.join(" ");

    els.checkoutBtn.disabled = entries.length === 0;
  }

  function bumpCart() {
    els.cartCount.classList.remove("bump");
    void els.cartCount.offsetWidth;
    els.cartCount.classList.add("bump");
  }

  function addToCart(id, qty = 1, sourceEl = null) {
    const product = getProduct(id);
    if (!product) return;
    const current = state.cart[id] || 0;
    const amount = product.consult ? 1 : Math.max(1, Math.floor(Number(qty) || 1));
    const next = product.consult ? 1 : Math.min(MAX_QTY, current + amount);

    if (product.consult && current > 0) {
      showToast(`${product.name} ya está en tu carro. Te prepararemos un presupuesto a medida.`, {
        tone: "info",
        icon: "🎨",
        actionLabel: "Ver carro",
        onAction: openCart
      });
      return;
    }

    state.cart[id] = next;
    saveCart();
    renderCart();
    bumpCart();

    if (sourceEl) {
      flyToCart(sourceEl, product);
      const rect = sourceEl.getBoundingClientRect();
      burstConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 26);
    }

    showToast(
      product.consult
        ? `${product.name} añadido. Te pediremos los detalles para presupuestarlo.`
        : `${product.name} añadido a tu fiesta.`,
      {
        tone: "success",
        icon: "🎉",
        actionLabel: "Ver carro",
        onAction: openCart
      }
    );
  }

  function changeQty(id, delta) {
    const product = getProduct(id);
    if (!product || product.consult) return;
    const next = (state.cart[id] || 0) + delta;
    if (next <= 0) {
      delete state.cart[id];
    } else {
      state.cart[id] = Math.min(MAX_QTY, next);
    }
    saveCart();
    renderCart();
  }

  function removeFromCart(id) {
    const product = getProduct(id);
    if (!product) return;
    delete state.cart[id];
    saveCart();
    renderCart();
    showToast(`${product.name} eliminado del carro.`, {
      tone: "info",
      icon: "🗑️",
      actionLabel: "Deshacer",
      onAction: () => {
        state.cart[id] = 1;
        saveCart();
        renderCart();
      }
    });
  }

  function clearCart() {
    const previous = { ...state.cart };
    if (!Object.keys(previous).length) return;
    state.cart = {};
    saveCart();
    renderCart();
    showToast("Carro vaciado. ¿Empezamos de nuevo?", {
      tone: "info",
      icon: "🎈",
      actionLabel: "Deshacer",
      onAction: () => {
        state.cart = previous;
        saveCart();
        renderCart();
      }
    });
  }

  function openCart() {
    state.lastFocus = document.activeElement;
    state.cartOpen = true;
    els.cartBackdrop.hidden = false;
    els.cartDrawer.classList.add("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "false");
    requestAnimationFrame(() => els.cartBackdrop.classList.add("is-visible"));
    updateBodyLock();
    window.setTimeout(() => {
      const close = $("[data-close-cart]", els.cartDrawer);
      if (close) close.focus();
    }, 120);
  }

  function closeCart() {
    if (!state.cartOpen) return;
    state.cartOpen = false;
    els.cartDrawer.classList.remove("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "true");
    els.cartBackdrop.classList.remove("is-visible");
    window.setTimeout(() => {
      if (!state.cartOpen) els.cartBackdrop.hidden = true;
    }, 320);
    updateBodyLock();
    if (state.lastFocus && typeof state.lastFocus.focus === "function") {
      state.lastFocus.focus();
    }
  }

  function browseCatalog() {
    closeCart();
    window.setTimeout(() => {
      const catalog = $("#catalogo");
      if (catalog) catalog.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
    }, 120);
  }

  /* ---------- MODAL DE PRODUCTO ---------- */
  function openProduct(id) {
    const product = getProduct(id);
    if (!product) return;
    state.lastFocus = document.activeElement;
    state.activeProduct = product;
    state.productQty = 1;

    const artClass = product.image ? "" : ` art art--${product.art || "play"}`;
    const media = product.image
      ? `<div class="pm-media"><img src="${escapeHTML(product.image)}" alt="${escapeHTML(product.name)}"></div>`
      : `<div class="pm-media${artClass}">${artHTML(product)}</div>`;
    const meta = (product.meta || []).map((item) => `<li>${escapeHTML(item)}</li>`).join("");
    const features = (product.features || []).map((item) => `<li>${escapeHTML(item)}</li>`).join("");
    const note = product.consult
      ? (product.cartNote || "Precio orientativo. Te preparamos un presupuesto personalizado.")
      : product.comingSoon
        ? "Disponible próximamente. Consúltanos disponibilidad para tu fecha."
        : "El alquiler de los hinchables es de 4 horas. No se realiza ningún cobro online.";
    const qtyBlock = product.consult
      ? ""
      : `<div class="pm-qty" aria-label="Cantidad">
          <button type="button" data-pm-dec aria-label="Quitar una unidad">−</button>
          <span id="pmQtyValue">1</span>
          <button type="button" data-pm-inc aria-label="Añadir una unidad">+</button>
        </div>`;

    els.productModalContent.innerHTML = `
      ${media}
      <div class="pm-body">
        <span class="pm-cat">${escapeHTML(categoryLabel(product.category))}</span>
        <h2 class="pm-title" id="productModalTitle">${escapeHTML(product.name)}</h2>
        <p class="pm-desc">${escapeHTML(product.description)}</p>
        <ul class="pm-meta">${meta}</ul>
        <ul class="pm-features">${features}</ul>
        <p class="pm-note">${escapeHTML(note)}</p>
        <div class="pm-price-row">
          <div class="pm-price">${priceHTML(product)}</div>
          ${qtyBlock}
        </div>
        <div class="pm-actions">
          <button class="btn btn--primary" type="button" data-pm-add="${escapeHTML(product.id)}">
            ${product.consult ? "Añadir y presupuestar" : "Añadir al carro"}
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
        <p class="pm-small">Sin pago online · Te escribimos para confirmar disponibilidad y condiciones.</p>
      </div>
    `;

    state.productOpen = true;
    els.productModal.classList.add("is-open");
    els.productModal.setAttribute("aria-hidden", "false");
    updateBodyLock();
    window.setTimeout(() => {
      const modal = $(".product-modal", els.productModal);
      if (modal) modal.focus();
    }, 80);
  }

  function closeProduct() {
    if (!state.productOpen) return;
    state.productOpen = false;
    els.productModal.classList.remove("is-open");
    els.productModal.setAttribute("aria-hidden", "true");
    state.activeProduct = null;
    updateBodyLock();
    if (state.lastFocus && typeof state.lastFocus.focus === "function") {
      state.lastFocus.focus();
    }
  }

  function updateProductQty(delta) {
    const product = state.activeProduct;
    if (!product) return;
    state.productQty = Math.min(MAX_QTY, Math.max(1, state.productQty + delta));
    const value = $("#pmQtyValue", els.productModalContent);
    if (value) value.textContent = String(state.productQty);
  }

  /* ---------- CHECKOUT ---------- */
  function summaryItemsHTML() {
    return cartEntries().map(({ product, qty }) => {
      const value = product.consult ? "A consultar" : formatPrice(product.price * qty);
      return `<div class="summary-item"><span>${qty} × ${escapeHTML(product.name)}</span><strong>${value}</strong></div>`;
    }).join("");
  }

  function renderCheckoutSummary() {
    const entries = cartEntries();
    const total = cartTotal();
    const hasConsult = cartHasConsult();
    const hasComing = cartHasComingSoon();
    const totalText = total ? formatPrice(total) : hasConsult ? "A consultar" : formatPrice(0);

    const notes = [];
    if (hasConsult) notes.push("Los servicios a presupuestar se confirman por email.");
    if (hasComing) notes.push("El tobogán acuático está próximo a llegar; confirmamos fecha.");
    if (!notes.length) notes.push("Precios orientativos. La disponibilidad se confirma por email.");

    if (!entries.length) {
      els.checkoutSummaryItems.innerHTML = `<p class="summary-note">Tu carro está vacío.</p>`;
      els.checkoutTotal.textContent = formatPrice(0);
      els.checkoutSummaryNote.textContent = "";
      els.mobileSummary.innerHTML = "";
      return;
    }

    els.checkoutSummaryItems.innerHTML = summaryItemsHTML();
    els.checkoutTotal.textContent = totalText;
    els.checkoutSummaryNote.textContent = notes.join(" ");

    els.mobileSummary.innerHTML = `
      <div class="summary-items">${summaryItemsHTML()}</div>
      <div class="summary-total"><span>Total estimado</span><strong>${totalText}</strong></div>
      <p class="summary-note">${escapeHTML(notes.join(" "))}</p>
    `;
  }

  function setDateMin() {
    const dateInput = $('input[name="fecha"]', els.checkoutForm);
    if (!dateInput) return;
    const today = todayISO();
    dateInput.min = today;
    if (dateInput.value && dateInput.value < today) dateInput.value = "";
  }

  function updateStepUI() {
    $$(".form-step", els.checkoutForm).forEach((section) => {
      section.classList.toggle("is-active", Number(section.dataset.step) === state.step);
    });
    $$("li", els.checkoutSteps).forEach((item) => {
      const step = Number(item.dataset.stepIndicator);
      item.classList.toggle("is-active", step === state.step);
      item.classList.toggle("is-done", step < state.step);
    });
    els.prevStepBtn.hidden = state.step === 1;
    els.nextStepBtn.hidden = state.step === 3;
    els.submitOrderBtn.hidden = state.step !== 3;
  }

  function goToStep(step, validate = true) {
    if (step > state.step && validate && !validateStep(state.step)) {
      showToast("Revisa los campos marcados antes de continuar.", {
        tone: "error",
        icon: "!"
      });
      return false;
    }
    if (step < 1 || step > 3) return false;
    state.step = step;
    els.checkoutError.hidden = true;
    updateStepUI();
    if (step === 3) renderCheckoutSummary();
    els.checkoutMain.scrollTop = 0;
    if (step < 3) {
      const active = $(`.form-step[data-step="${step}"]`, els.checkoutForm);
      const first = active ? $("input:not([type='hidden']):not([tabindex='-1']), select, textarea", active) : null;
      if (first) window.setTimeout(() => first.focus(), 70);
    }
    return true;
  }

  function validateField(input) {
    if (!input || input.name === "_honey") return true;
    const field = input.closest(".field, .check-field");
    const errorEl = field ? $(".field-error", field) : null;
    const value = input.type === "checkbox" ? "" : String(input.value || "").trim();
    let message = "";

    if (input.type === "checkbox") {
      if (input.required && !input.checked) message = "Marca esta casilla para continuar.";
    } else if (input.required && !value) {
      message = "Este campo es obligatorio.";
    } else if (input.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      message = "Revisa el email, parece que falta algo.";
    } else if (input.type === "tel" && value && !/^[+]?[\d\s().-]{7,18}$/.test(value)) {
      message = "Revisa el teléfono.";
    } else if (input.type === "date" && value && value < todayISO()) {
      message = "Elige una fecha a partir de hoy.";
    } else if (input.type === "number" && value) {
      const number = Number(value);
      if (Number.isNaN(number) || number < Number(input.min || 0) || number > Number(input.max || 500)) {
        message = "Revisa el número.";
      }
    } else if (input.name === "cp" && value && !/^\d{5}$/.test(value)) {
      message = "El código postal debe tener 5 dígitos.";
    } else if (input.name === "nombre" && value && value.length < 2) {
      message = "Escribe tu nombre completo.";
    }

    if (field) {
      field.classList.toggle("is-invalid", Boolean(message));
      if (errorEl) errorEl.textContent = message;
    }
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  function validateStep(step) {
    const section = $(`.form-step[data-step="${step}"]`, els.checkoutForm);
    if (!section) return true;
    const fields = $$("input, select, textarea", section).filter((input) => input.name !== "_honey");
    let firstInvalid = null;
    fields.forEach((input) => {
      const valid = validateField(input);
      if (!valid && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus({ preventScroll: true });
      firstInvalid.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
      return false;
    }
    return true;
  }

  function collectFormData() {
    const data = {};
    const formData = new FormData(els.checkoutForm);
    for (const [key, value] of formData.entries()) {
      data[key] = typeof value === "string" ? value.trim() : value;
    }
    return data;
  }

  function makeReference() {
    const date = new Date();
    const pad = (number) => String(number).padStart(2, "0");
    const stamp = `${String(date.getFullYear()).slice(2)}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
    const random = Math.random().toString(36).slice(2, 6).toUpperCase();
    return `ST-${stamp}-${random}`;
  }

  function buildOrder(data) {
    const entries = cartEntries();
    const total = cartTotal();
    const hasConsult = cartHasConsult();
    const hasComing = cartHasComingSoon();
    const dateLabel = formatDate(data.fecha);
    const reference = makeReference();
    const totalText = total ? formatPrice(total) : hasConsult ? "A consultar" : formatPrice(0);

    const items = entries.map(({ product, qty }) => {
      const line = product.consult ? null : product.price * qty;
      return {
        name: product.name,
        qty,
        unit: priceText(product),
        line,
        consult: Boolean(product.consult),
        comingSoon: Boolean(product.comingSoon)
      };
    });

    const itemsText = items.map((item) => {
      if (item.consult) return `- ${item.qty} × ${item.name} — A consultar`;
      return `- ${item.qty} × ${item.name} (${item.unit}) = ${formatPrice(item.line)}`;
    }).join("\n");

    const notes = [];
    if (hasConsult) notes.push("Incluye servicios a presupuestar.");
    if (hasComing) notes.push("Incluye novedades próximamente.");
    const totalFull = `${totalText}${notes.length ? ` (${notes.join(" ")})` : ""}`;

    const summaryText = [
      "NUEVA SOLICITUD DE RESERVA · SALTATU",
      `Referencia: ${reference}`,
      `Enviada: ${new Date().toLocaleString("es-ES")}`,
      "",
      "CONTACTO",
      `Nombre: ${data.nombre}`,
      `Email: ${data.email}`,
      `Teléfono: ${data.telefono}`,
      "",
      "EVENTO",
      `Tipo: ${data.tipoEvento}`,
      `Fecha: ${dateLabel}`,
      `Hora: ${data.hora}`,
      `Duración: ${data.duracion}`,
      `Dirección: ${data.direccion}`,
      `Localidad: ${data.localidad}`,
      `Código postal: ${data.cp || "—"}`,
      `Niños: ${data.ninos || "0"}`,
      `Adultos: ${data.adultos || "0"}`,
      "",
      "SERVICIOS",
      itemsText || "—",
      "",
      `TOTAL ESTIMADO: ${totalFull}`,
      "RESERVA: 50 €, descontada del total.",
      "",
      "OBSERVACIONES",
      data.mensaje || "—",
      "",
      "Solicitud enviada desde la web. No se ha realizado ningún pago online."
    ].join("\n");

    const payload = {
      _subject: `🎉 Nueva solicitud Saltatu · ${data.nombre} · ${dateLabel}`,
      _template: "table",
      _captcha: "false",
      _replyto: data.email,
      "Nombre y apellidos": data.nombre,
      "Email de contacto": data.email,
      "Teléfono": data.telefono,
      "Tipo de evento": data.tipoEvento,
      "Fecha del evento": dateLabel,
      "Hora de inicio": data.hora,
      "Duración": data.duracion,
      "Dirección": data.direccion,
      "Localidad": data.localidad,
      "Código postal": data.cp || "—",
      "Número de niños": data.ninos || "0",
      "Número de adultos": data.adultos || "0",
      "Servicios contratados": itemsText,
      "Total estimado": totalFull,
      "Reserva": "50 €, descontada del total",
      "Observaciones": data.mensaje || "—",
      "Referencia": reference,
      "Origen": "Web Saltatu"
    };

    return {
      data,
      items,
      total,
      totalText,
      totalFull,
      hasConsult,
      hasComing,
      dateLabel,
      reference,
      summaryText,
      payload
    };
  }

  function setLoading(loading) {
    els.submitOrderBtn.classList.toggle("is-loading", loading);
    els.submitOrderBtn.disabled = loading;
  }

  async function submitOrder() {
    if (els.submitOrderBtn.classList.contains("is-loading")) return;
    if (!validateStep(3)) {
      showToast("Revisa los campos marcados antes de enviar.", { tone: "error", icon: "!" });
      return;
    }

    const data = collectFormData();
    if (data._honey) return;

    const order = buildOrder(data);
    state.lastOrder = order;
    els.checkoutError.hidden = true;
    setLoading(true);

    const accessKey = String(CFG.web3formsAccessKey || "").trim();
    const useWeb3Forms = Boolean(accessKey) && !/YOUR_ACCESS|AQUÍ|AQUI/i.test(accessKey);
    const endpoint = useWeb3Forms
      ? CFG.web3formsEndpoint || "https://api.web3forms.com/submit"
      : CFG.formsubmitEndpoint || `https://formsubmit.co/ajax/${encodeURIComponent(CFG.email)}`;

    let payload = order.payload;
    if (useWeb3Forms) {
      const fields = {};
      Object.entries(order.payload).forEach(([key, value]) => {
        if (!key.startsWith("_")) fields[key] = value;
      });
      payload = {
        access_key: accessKey,
        subject: order.payload._subject || `Nueva solicitud Saltatu · ${order.reference}`,
        from_name: "Web Saltatu",
        replyto: data.email,
        botcheck: data._honey || "",
        ...fields
      };
    }

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 18000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      if (!response.ok) throw new Error(`Error HTTP ${response.status}`);

      let result = null;
      try {
        result = await response.json();
      } catch {
        result = null;
      }

      const ok = result && (result.success === true || String(result.success).toLowerCase() === "true");
      if (!ok) throw new Error(result?.message || "El servicio de correo no ha confirmado el envío.");

      showSuccess(order);
    } catch (error) {
      console.error("Saltatu · No se pudo enviar la solicitud:", error);
      showCheckoutError(order, error?.message || "");
      showToast("No hemos podido enviar el correo automático. Te dejamos un plan B.", {
        tone: "error",
        icon: "✉️"
      });
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  }

  function showSuccess(order) {
    state.orderSent = true;
    state.lastOrder = order;
    state.cart = {};
    saveCart();
    renderCart();

    const firstName = (order.data.nombre || "").split(/\s+/)[0] || "hola";
    els.successText.textContent = `Gracias, ${firstName}. Hemos recibido tu solicitud y te escribiremos a ${order.data.email} para confirmar disponibilidad y los últimos detalles.`;
    els.successRef.textContent = order.reference;
    els.successEvent.textContent = `${order.dateLabel} · ${order.data.hora}`;
    els.successTotal.textContent = order.totalFull;

    els.checkoutForm.hidden = true;
    els.checkoutSteps.hidden = true;
    els.checkoutError.hidden = true;
    els.checkoutSuccess.hidden = false;
    els.checkoutMain.scrollTop = 0;
    rainConfetti();
    burstConfetti(window.innerWidth / 2, window.innerHeight / 2, 60);
  }

  function buildMailto(order) {
    const subject = `Solicitud Saltatu · ${order.data.nombre} · ${order.dateLabel}`;
    return `mailto:${CFG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(order.summaryText)}`;
  }

  function showCheckoutError(order, detail = "") {
    els.checkoutError.hidden = false;
    els.mailtoFallback.href = buildMailto(order);
    if (els.checkoutErrorDetail) {
      const needsActivation = /activat|activation|confirm/i.test(detail);
      els.checkoutErrorDetail.textContent = needsActivation
        ? "FormSubmit todavía no está activado. Revisa la bandeja de entrada (y la carpeta de spam) de " +
          (CFG.email || "tu correo") +
          " y pulsa el enlace «Activate Form» que te hemos enviado. Después, vuelve a enviar la solicitud."
        : detail
          ? `Detalle: ${detail}`
          : "";
      els.checkoutErrorDetail.hidden = !els.checkoutErrorDetail.textContent;
    }
    els.checkoutError.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "nearest" });
  }

  function openCheckout() {
    if (!cartEntries().length) {
      showToast("Añade algún servicio antes de finalizar la compra.", {
        tone: "info",
        icon: "🎈"
      });
      return;
    }
    closeCart();
    if (state.orderSent) resetCheckout();

    state.checkoutOpen = true;
    state.lastFocus = document.activeElement;
    els.checkoutModal.classList.add("is-open");
    els.checkoutModal.setAttribute("aria-hidden", "false");
    renderCheckoutSummary();
    setDateMin();
    goToStep(1, false);
    updateBodyLock();

    window.setTimeout(() => {
      els.checkoutMain.scrollTop = 0;
      const first = $('input[name="nombre"]', els.checkoutForm);
      if (first) first.focus();
    }, 120);
  }

  function closeCheckout() {
    if (!state.checkoutOpen) return;
    state.checkoutOpen = false;
    els.checkoutModal.classList.remove("is-open");
    els.checkoutModal.setAttribute("aria-hidden", "true");
    updateBodyLock();
    if (state.orderSent) {
      window.setTimeout(resetCheckout, 220);
    }
    if (state.lastFocus && typeof state.lastFocus.focus === "function") {
      state.lastFocus.focus();
    }
  }

  function resetCheckout() {
    els.checkoutForm.reset();
    $$(".is-invalid", els.checkoutForm).forEach((el) => el.classList.remove("is-invalid"));
    $$(".field-error", els.checkoutForm).forEach((el) => {
      el.textContent = "";
    });
    $$("input, select, textarea", els.checkoutForm).forEach((el) => {
      el.removeAttribute("aria-invalid");
    });
    state.step = 1;
    state.orderSent = false;
    state.lastOrder = null;
    els.checkoutForm.hidden = false;
    els.checkoutSteps.hidden = false;
    els.checkoutSuccess.hidden = true;
    els.checkoutError.hidden = true;
    if (els.checkoutErrorDetail) {
      els.checkoutErrorDetail.hidden = true;
      els.checkoutErrorDetail.textContent = "";
    }
    els.mailtoFallback.removeAttribute("href");
    setDateMin();
    updateStepUI();
    renderCheckoutSummary();
    els.checkoutMain.scrollTop = 0;
  }

  function downloadSummary() {
    if (!state.lastOrder) {
      showToast("Primero envía tu solicitud para poder descargar el resumen.", {
        tone: "info",
        icon: "📄"
      });
      return;
    }
    const blob = new Blob([state.lastOrder.summaryText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Saltatu-${state.lastOrder.reference}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
  }

  async function copySummary() {
    if (!state.lastOrder) return;
    const text = state.lastOrder.summaryText;
    try {
      await navigator.clipboard.writeText(text);
      showToast("Resumen copiado. Pégalo en un email si lo necesitas.", {
        tone: "success",
        icon: "📋"
      });
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showToast("Resumen copiado.", { tone: "success", icon: "📋" });
      } catch {
        showToast("No hemos podido copiar automáticamente.", { tone: "error", icon: "!" });
      }
      textarea.remove();
    }
  }

  /* ---------- TOASTS ---------- */
  function showToast(message, options = {}) {
    if (!els.toastRegion) return;
    const {
      tone = "info",
      icon = "🎈",
      actionLabel = "",
      onAction = null,
      duration = 4500
    } = options;

    while (els.toastRegion.children.length >= 3) {
      els.toastRegion.firstElementChild.remove();
    }

    const toast = document.createElement("div");
    toast.className = `toast toast--${tone}`;
    toast.setAttribute("role", "status");

    const iconEl = document.createElement("span");
    iconEl.className = "toast-icon";
    iconEl.setAttribute("aria-hidden", "true");
    iconEl.textContent = icon;

    const text = document.createElement("p");
    text.textContent = message;

    toast.append(iconEl, text);

    let timer = null;
    const dismiss = () => {
      if (timer) window.clearTimeout(timer);
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 260);
    };

    if (actionLabel) {
      const action = document.createElement("button");
      action.type = "button";
      action.className = "toast-action";
      action.textContent = actionLabel;
      action.addEventListener("click", () => {
        try {
          if (onAction) onAction();
        } finally {
          dismiss();
        }
      });
      toast.appendChild(action);
    }

    const close = document.createElement("button");
    close.type = "button";
    close.className = "toast-close";
    close.setAttribute("aria-label", "Cerrar aviso");
    close.textContent = "×";
    close.addEventListener("click", dismiss);
    toast.appendChild(close);

    els.toastRegion.appendChild(toast);
    timer = window.setTimeout(dismiss, duration);

    toast.addEventListener("mouseenter", () => {
      if (timer) window.clearTimeout(timer);
    });
    toast.addEventListener("mouseleave", () => {
      timer = window.setTimeout(dismiss, 1800);
    });
  }

  /* ---------- CONFETTI ---------- */
  const confetti = {
    ctx: null,
    particles: [],
    raf: null,
    dpr: 1,
    colors: ["#ff4d9d", "#ffd93d", "#22d3ee", "#7c3aed", "#34d399", "#ff8a3d", "#ffffff"]
  };

  function resizeCanvas() {
    if (!els.confettiCanvas) return;
    confetti.dpr = Math.min(2, window.devicePixelRatio || 1);
    els.confettiCanvas.width = Math.floor(window.innerWidth * confetti.dpr);
    els.confettiCanvas.height = Math.floor(window.innerHeight * confetti.dpr);
    confetti.ctx = els.confettiCanvas.getContext("2d");
    if (confetti.ctx) {
      confetti.ctx.setTransform(confetti.dpr, 0, 0, confetti.dpr, 0, 0);
    }
  }

  function startConfettiLoop() {
    if (confetti.raf || !confetti.ctx) return;
    const tick = () => {
      const ctx = confetti.ctx;
      if (!ctx) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      confetti.particles.forEach((particle) => {
        particle.vy += particle.gravity;
        particle.vx *= 0.992;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.rot += particle.vrot;
        particle.life -= 0.006;
        ctx.save();
        ctx.globalAlpha = Math.max(0, particle.life);
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rot);
        ctx.fillStyle = particle.color;
        if (particle.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-particle.size / 2, -particle.size / 4, particle.size, particle.size / 2);
        }
        ctx.restore();
      });
      confetti.particles = confetti.particles.filter((particle) => (
        particle.life > 0 &&
        particle.y < window.innerHeight + 40 &&
        particle.x > -60 &&
        particle.x < window.innerWidth + 60
      ));
      if (confetti.particles.length) {
        confetti.raf = window.requestAnimationFrame(tick);
      } else {
        confetti.raf = null;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };
    confetti.raf = window.requestAnimationFrame(tick);
  }

  function burstConfetti(x, y, count = 40) {
    if (REDUCED) return;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const speed = 3 + Math.random() * 8;
      confetti.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        gravity: 0.24,
        size: 5 + Math.random() * 8,
        color: confetti.colors[Math.floor(Math.random() * confetti.colors.length)],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.3,
        life: 0.9 + Math.random() * 0.4,
        shape: Math.random() > 0.35 ? "rect" : "circle"
      });
    }
    startConfettiLoop();
  }

  function rainConfetti() {
    if (REDUCED) return;
    for (let i = 0; i < 160; i += 1) {
      confetti.particles.push({
        x: Math.random() * window.innerWidth,
        y: -20 - Math.random() * window.innerHeight * 0.6,
        vx: (Math.random() - 0.5) * 2.4,
        vy: 2 + Math.random() * 4,
        gravity: 0.035,
        size: 5 + Math.random() * 9,
        color: confetti.colors[Math.floor(Math.random() * confetti.colors.length)],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 1.1,
        shape: Math.random() > 0.4 ? "rect" : "circle"
      });
    }
    startConfettiLoop();
  }

  function flyToCart(sourceEl, product) {
    if (REDUCED || !sourceEl || !els.cartButton) return;
    const start = sourceEl.getBoundingClientRect();
    const end = els.cartButton.getBoundingClientRect();
    const dot = document.createElement("div");
    dot.className = "fly-dot";
    if (product.image) {
      dot.style.backgroundImage = `url("${product.image}")`;
    } else {
      dot.textContent = product.emoji || "🎉";
    }
    dot.style.left = `${start.left + start.width / 2 - 22}px`;
    dot.style.top = `${start.top + start.height / 2 - 22}px`;
    document.body.appendChild(dot);

    const deltaX = end.left + end.width / 2 - (start.left + start.width / 2);
    const deltaY = end.top + end.height / 2 - (start.top + start.height / 2);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        dot.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.25)`;
        dot.style.opacity = "0";
      });
    });
    window.setTimeout(() => dot.remove(), 850);
  }

  /* ---------- BLOQUEO DE SCROLL Y FOCO ---------- */
  function updateBodyLock() {
    const infoOpen = $$(".modal.is-open").length > 0;
    const lightboxOpen = els.lightbox.classList.contains("is-open");
    const locked = state.cartOpen || state.productOpen || state.checkoutOpen || infoOpen || lightboxOpen;
    document.body.classList.toggle("no-scroll", locked);
  }

  function getFocusable(container) {
    return $$(
      'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      container
    ).filter((element) => element.getClientRects().length > 0 && !element.hasAttribute("hidden"));
  }

  function trapFocus(event, container) {
    if (event.key !== "Tab") return;
    const focusable = getFocusable(container);
    if (!focusable.length) {
      event.preventDefault();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey) {
      if (active === first || !container.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !container.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ---------- INFO MODALS ---------- */
  function openInfo(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    state.lastFocus = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    updateBodyLock();
    window.setTimeout(() => {
      const card = $(".info-card", modal);
      if (card) card.focus();
    }, 80);
  }

  function closeInfo(modal) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    updateBodyLock();
    if (state.lastFocus && typeof state.lastFocus.focus === "function") {
      state.lastFocus.focus();
    }
  }

  /* ---------- LIGHTBOX ---------- */
  function showLightboxImage(index) {
    if (!els.galleryItems.length) return;
    const total = els.galleryItems.length;
    state.galleryIndex = ((index % total) + total) % total;
    const item = els.galleryItems[state.galleryIndex];
    const sourceImage = $("img", item);
    els.lightboxImage.src = item.dataset.full || sourceImage?.src || "";
    els.lightboxImage.alt = sourceImage?.alt || item.dataset.title || "";
    els.lightboxCaption.innerHTML = `${escapeHTML(item.dataset.title || "")}<span>${escapeHTML(item.dataset.sub || "")}</span>`;
    const productId = item.dataset.product || "";
    if (els.lightboxAddBtn) {
      els.lightboxAddBtn.hidden = !productId || !getProduct(productId);
      els.lightboxAddBtn.dataset.product = productId;
    }
  }

  function openLightbox(index) {
    state.lastFocus = document.activeElement;
    showLightboxImage(index);
    els.lightbox.classList.add("is-open");
    els.lightbox.setAttribute("aria-hidden", "false");
    updateBodyLock();
    window.setTimeout(() => {
      const close = $("[data-close-lightbox]", els.lightbox);
      if (close) close.focus();
    }, 80);
  }

  function closeLightbox() {
    if (!els.lightbox.classList.contains("is-open")) return;
    els.lightbox.classList.remove("is-open");
    els.lightbox.setAttribute("aria-hidden", "true");
    updateBodyLock();
    if (state.lastFocus && typeof state.lastFocus.focus === "function") {
      state.lastFocus.focus();
    }
  }

  /* ---------- NAVEGACIÓN MÓVIL ---------- */
  function openMobile() {
    els.nav.classList.add("is-open");
    els.mobileToggle.classList.add("is-open");
    els.mobileToggle.setAttribute("aria-expanded", "true");
    els.mobileToggle.setAttribute("aria-label", "Cerrar menú");
  }

  function closeMobile() {
    els.nav.classList.remove("is-open");
    els.mobileToggle.classList.remove("is-open");
    els.mobileToggle.setAttribute("aria-expanded", "false");
    els.mobileToggle.setAttribute("aria-label", "Abrir menú");
  }

  function toggleMobile() {
    if (els.nav.classList.contains("is-open")) closeMobile();
    else openMobile();
  }

  /* ---------- SCROLL Y REVEAL ---------- */
  function updateScrollUI() {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (els.progress) {
      els.progress.style.width = `${max > 0 ? Math.min(100, (scrollY / max) * 100) : 0}%`;
    }
    if (els.header) {
      els.header.classList.toggle("is-scrolled", scrollY > 18);
    }

    const sections = $$("main section[id]");
    if (sections.length) {
      let current = sections[0];
      const marker = scrollY + 170;
      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section;
      });
      $$('.nav-links > a[href^="#"]').forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${current.id}`);
      });
    }
  }

  function initReveal() {
    const items = $$("[data-reveal]");
    items.forEach((item) => {
      item.style.setProperty("--reveal-delay", `${Number(item.dataset.delay || 0)}ms`);
    });
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((item) => observer.observe(item));
  }

  function initParallax() {
    const visual = $(".hero-visual");
    if (!visual || REDUCED || !window.matchMedia("(pointer: fine)").matches) return;
    let frame = null;
    let pointerX = 0;
    let pointerY = 0;

    const render = () => {
      frame = null;
      $$("[data-parallax]", visual).forEach((element) => {
        const factor = Number(element.dataset.parallax) || 0;
        element.style.setProperty("--px", `${pointerX * factor * 120}px`);
        element.style.setProperty("--py", `${pointerY * factor * 120}px`);
      });
    };

    visual.addEventListener("pointermove", (event) => {
      const rect = visual.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - 0.5;
      pointerY = (event.clientY - rect.top) / rect.height - 0.5;
      if (!frame) frame = window.requestAnimationFrame(render);
    });

    visual.addEventListener("pointerleave", () => {
      pointerX = 0;
      pointerY = 0;
      if (!frame) frame = window.requestAnimationFrame(render);
    });
  }

  /* ---------- EVENTOS ---------- */
  function bindEvents() {
    // Catálogo
    els.filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (button) applyFilter(button.dataset.filter);
    });

    els.catalogGrid.addEventListener("click", (event) => {
      const addButton = event.target.closest("[data-add]");
      if (addButton) {
        addToCart(addButton.dataset.add, 1, addButton);
        return;
      }
      const viewButton = event.target.closest("[data-view]");
      if (viewButton) openProduct(viewButton.dataset.view);
    });

    // Carrito
    els.cartButton.addEventListener("click", openCart);
    $$("[data-open-cart]").forEach((button) => button.addEventListener("click", openCart));
    $$("[data-close-cart]").forEach((button) => button.addEventListener("click", closeCart));
    $$("[data-browse-catalog]").forEach((button) => button.addEventListener("click", browseCatalog));
    els.cartBackdrop.addEventListener("click", closeCart);
    els.checkoutBtn.addEventListener("click", openCheckout);
    els.clearCartBtn.addEventListener("click", clearCart);

    els.cartItems.addEventListener("click", (event) => {
      const inc = event.target.closest("[data-inc]");
      const dec = event.target.closest("[data-dec]");
      const remove = event.target.closest("[data-remove]");
      if (inc) changeQty(inc.dataset.inc, 1);
      else if (dec) changeQty(dec.dataset.dec, -1);
      else if (remove) removeFromCart(remove.dataset.remove);
    });

    // Modal de producto
    els.productModal.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-product]")) {
        closeProduct();
        return;
      }
      const inc = event.target.closest("[data-pm-inc]");
      const dec = event.target.closest("[data-pm-dec]");
      const add = event.target.closest("[data-pm-add]");
      if (inc) updateProductQty(1);
      else if (dec) updateProductQty(-1);
      else if (add) {
        const id = add.dataset.pmAdd;
        addToCart(id, state.productQty, add);
        closeProduct();
      }
    });

    // Checkout
    $$("[data-close-checkout]").forEach((button) => button.addEventListener("click", closeCheckout));
    els.nextStepBtn.addEventListener("click", () => goToStep(state.step + 1));
    els.prevStepBtn.addEventListener("click", () => goToStep(state.step - 1, false));
    els.downloadSummaryBtn.addEventListener("click", downloadSummary);
    els.copySummaryBtn.addEventListener("click", copySummary);

    els.checkoutForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (state.step < 3) {
        goToStep(state.step + 1);
      } else {
        submitOrder();
      }
    });

    const clearFieldError = (event) => {
      const input = event.target;
      if (!input.matches("input, select, textarea") || input.name === "_honey") return;
      const field = input.closest(".field, .check-field");
      if (field && field.classList.contains("is-invalid")) validateField(input);
    };
    els.checkoutForm.addEventListener("input", clearFieldError);
    els.checkoutForm.addEventListener("change", clearFieldError);

    // Galería
    els.galleryItems.forEach((item, index) => {
      item.addEventListener("click", () => openLightbox(index));
    });
    $("#lightboxPrev").addEventListener("click", () => showLightboxImage(state.galleryIndex - 1));
    $("#lightboxNext").addEventListener("click", () => showLightboxImage(state.galleryIndex + 1));
    els.lightboxAddBtn?.addEventListener("click", () => {
      const productId = els.lightboxAddBtn.dataset.product;
      if (productId) addToCart(productId);
    });
    $$("[data-close-lightbox]").forEach((button) => button.addEventListener("click", closeLightbox));
    els.lightbox.addEventListener("click", (event) => {
      if (event.target === els.lightbox) closeLightbox();
    });

    // Info / privacidad
    document.addEventListener("click", (event) => {
      const opener = event.target.closest("[data-open-info]");
      if (opener) {
        event.preventDefault();
        openInfo(opener.dataset.openInfo);
        return;
      }
      const closer = event.target.closest("[data-close-info]");
      if (closer) {
        const modal = closer.closest(".modal");
        if (modal) closeInfo(modal);
      }
    });

    // Menú móvil
    els.mobileToggle.addEventListener("click", toggleMobile);
    $$(".nav-links > a").forEach((link) => {
      link.addEventListener("click", closeMobile);
    });
    document.addEventListener("click", (event) => {
      if (els.nav.classList.contains("is-open") && !event.target.closest("#siteHeader")) {
        closeMobile();
      }
    });

    // Teclado global
    document.addEventListener("keydown", (event) => {
      const lightboxOpen = els.lightbox.classList.contains("is-open");

      if (lightboxOpen && event.key === "ArrowLeft") {
        showLightboxImage(state.galleryIndex - 1);
        return;
      }
      if (lightboxOpen && event.key === "ArrowRight") {
        showLightboxImage(state.galleryIndex + 1);
        return;
      }

      if (event.key === "Escape") {
        if (lightboxOpen) {
          closeLightbox();
          return;
        }
        const infoOpen = $$(".modal.is-open.info-modal").pop();
        if (infoOpen) {
          closeInfo(infoOpen);
          return;
        }
        if (state.checkoutOpen) {
          closeCheckout();
          return;
        }
        if (state.productOpen) {
          closeProduct();
          return;
        }
        if (state.cartOpen) {
          closeCart();
          return;
        }
        if (els.nav.classList.contains("is-open")) closeMobile();
        return;
      }

      if (event.key === "Tab") {
        if (lightboxOpen) {
          trapFocus(event, els.lightbox);
          return;
        }
        const infoOpen = $$(".modal.is-open.info-modal").pop();
        if (infoOpen) {
          trapFocus(event, infoOpen);
          return;
        }
        if (state.checkoutOpen) {
          trapFocus(event, $(".checkout-shell", els.checkoutModal));
          return;
        }
        if (state.productOpen) {
          trapFocus(event, $(".product-modal", els.productModal));
          return;
        }
        if (state.cartOpen) {
          trapFocus(event, els.cartDrawer);
        }
      }
    });

    // Scroll, resize
    window.addEventListener("scroll", updateScrollUI, { passive: true });
    window.addEventListener("resize", () => {
      updateScrollUI();
      resizeCanvas();
    });
  }

  /* ---------- INIT ---------- */
  function init() {
    state.cart = loadCart();
    initConfig();
    renderFilters();
    renderCatalog();
    renderCart();
    setDateMin();
    updateStepUI();
    resizeCanvas();
    initReveal();
    initParallax();
    bindEvents();
    updateScrollUI();
    updateBodyLock();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
