/**
 * Sangita Snacks — Shared Header, Mobile Nav, Cart Drawer, Footer & Toast
 * Reads store details dynamically from window.STORE_CONFIG (data/catalog.js).
 */
(function () {
  const cfg = window.STORE_CONFIG || { brandName: "Sangita Snacks", domain: "mh22.in", contact: {}, notices: {} };
  const pageId = document.body.dataset.page || "";

  const LOGO_SVG = `
    <svg class="brand-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="44" height="44" rx="11" fill="#6E261C"/>
      <rect x="6" y="6" width="36" height="36" rx="8" stroke="#E7BC6A" stroke-width="1.2" stroke-opacity="0.75"/>
      <path d="M24 12C20.5 16.5 19 20 19 23.5C19 26.8 21.2 29 24 29C26.8 29 29 26.8 29 23.5C29 20 27.5 16.5 24 12Z" fill="#E7BC6A"/>
      <path d="M24 17V30" stroke="#6E261C" stroke-width="1.5" stroke-linecap="round"/>
      <text x="24" y="38.5" text-anchor="middle" fill="#FFF6EA" font-family="Georgia, serif" font-size="7.5" font-weight="700" letter-spacing="1.2">MH22</text>
    </svg>`;

  const NAV_LINKS = [
    { id: "home", href: "index.html", label: "Home" },
    { id: "shop", href: "shop.html", label: "Shop" },
    { id: "about", href: "about.html", label: "About Us" },
    { id: "contact", href: "contact.html", label: "Contact" },
  ];

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderHeader() {
    const slot = document.getElementById("site-header-slot");
    if (!slot) return;

    const noticeHtml =
      cfg.notices && cfg.notices.showSamplePriceNotice
        ? `<div class="notice-bar"><strong>Pre-Launch Notice:</strong> ${escapeHtml(cfg.notices.samplePriceNoticeText)}</div>`
        : "";

    const navHtml = NAV_LINKS.map(
      (link) =>
        `<a href="${link.href}" class="${pageId === link.id ? "active" : ""}">${link.label}</a>`
    ).join("");

    slot.innerHTML = `
      ${noticeHtml}
      <header class="site-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-link" aria-label="${escapeHtml(cfg.brandName)} Home">
            ${LOGO_SVG}
            <span class="brand-text">
              <span class="brand-name">${escapeHtml(cfg.brandName)}</span>
              <span class="brand-sub">${escapeHtml(cfg.domain || "mh22.in")}</span>
            </span>
          </a>

          <nav class="main-nav" aria-label="Primary navigation">
            ${navHtml}
          </nav>

          <div class="header-actions">
            <button type="button" class="cart-btn" id="open-cart-btn" aria-label="Open shopping cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span class="cart-label">Cart</span>
              <span class="cart-count empty" id="header-cart-count">0</span>
            </button>

            <button type="button" class="menu-toggle" id="mobile-menu-btn" aria-label="Toggle menu" aria-expanded="false">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
          ${navHtml}
          <a href="cart.html" class="${pageId === "cart" ? "active" : ""}">View Cart &amp; Order</a>
        </nav>
      </header>
    `;

    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    if (menuBtn && mobileNav) {
      menuBtn.addEventListener("click", () => {
        const isOpen = mobileNav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }

    const openCartBtn = document.getElementById("open-cart-btn");
    if (openCartBtn) {
      openCartBtn.addEventListener("click", openDrawer);
    }
  }

  function renderDrawer() {
    const existing = document.getElementById("cart-drawer");
    if (existing) return;

    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <div class="drawer-backdrop" id="drawer-backdrop"></div>
      <aside class="cart-drawer" id="cart-drawer" aria-label="Shopping cart" aria-hidden="true">
        <div class="drawer-header">
          <h2>Your Cart</h2>
          <button type="button" class="icon-close" id="close-cart-btn" aria-label="Close cart">&times;</button>
        </div>
        <div class="drawer-body" id="drawer-items"></div>
        <div class="drawer-footer" id="drawer-footer"></div>
      </aside>
      <div class="toast" id="site-toast" role="status" aria-live="polite"></div>
    `;
    document.body.appendChild(wrap);

    document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
    document.getElementById("close-cart-btn").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  }

  function renderFooter() {
    const slot = document.getElementById("site-footer-slot");
    if (!slot) return;
    const c = cfg.contact || {};
    const year = new Date().getFullYear();

    const fssaiLine = c.fssaiNumber
      ? `<p class="footer-contact-text">FSSAI: ${escapeHtml(c.fssaiNumber)}</p>`
      : "";
    const gstLine = c.gstNumber
      ? `<p class="footer-contact-text">GSTIN: ${escapeHtml(c.gstNumber)}</p>`
      : "";

    slot.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand-link">
                ${LOGO_SVG}
                <span class="brand-text">
                  <span class="brand-name">${escapeHtml(cfg.brandName)}</span>
                  <span class="brand-sub">${escapeHtml(cfg.domain || "mh22.in")}</span>
                </span>
              </a>
              <p>${escapeHtml(cfg.tagline || "Tea Powder & Maharashtrian Farasan")}. Simple ordering via WhatsApp with confirmation before payment.</p>
              ${fssaiLine}
              ${gstLine}
            </div>

            <div>
              <h3 class="footer-heading">Shop</h3>
              <ul class="footer-links">
                <li><a href="shop.html">All Products</a></li>
                <li><a href="shop.html?category=tea">Tea Powder</a></li>
                <li><a href="shop.html?category=farasan">Maharashtrian Farasan</a></li>
                <li><a href="cart.html">Cart &amp; Checkout</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Information</h3>
              <ul class="footer-links">
                <li><a href="about.html">About Us</a></li>
                <li><a href="contact.html">Contact Us</a></li>
                <li><a href="shipping.html">Shipping Policy</a></li>
                <li><a href="refunds.html">Return &amp; Refund Policy</a></li>
                <li><a href="privacy.html">Privacy Policy</a></li>
                <li><a href="terms.html">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Contact</h3>
              <p class="footer-contact-text">${escapeHtml(c.addressLine1 || "")}<br>${escapeHtml(c.addressLine2 || "")}</p>
              <p class="footer-contact-text">Phone / WhatsApp: ${escapeHtml(c.phoneDisplay || "")}</p>
              <p class="footer-contact-text">Email: <a href="mailto:${escapeHtml(c.email || "")}" style="text-decoration:underline">${escapeHtml(c.email || "")}</a></p>
              <p class="footer-contact-text">${escapeHtml(c.businessHours || "")}</p>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; ${year} ${escapeHtml(cfg.brandName)} (${escapeHtml(cfg.domain || "mh22.in")}). All rights reserved.</span>
            <span>WhatsApp orders active &bull; Online payment coming soon</span>
          </div>
        </div>
      </footer>
    `;
  }

  function updateCartUI() {
    if (!window.SangitaCart) return;
    const { items, count, subtotal } = window.SangitaCart.getTotals();

    const badge = document.getElementById("header-cart-count");
    if (badge) {
      badge.textContent = String(count);
      badge.classList.toggle("empty", count === 0);
    }

    const body = document.getElementById("drawer-items");
    const footer = document.getElementById("drawer-footer");
    if (!body || !footer) return;

    if (items.length === 0) {
      body.innerHTML = `
        <div class="empty-state">
          <h3>Your cart is empty</h3>
          <p>Browse our Tea Powder and Maharashtrian Farasan to add packs to your order.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Browse Products</a>
        </div>
      `;
      footer.innerHTML = "";
      return;
    }

    body.innerHTML = items
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}">
          <div>
            <div class="cart-item-title"><a href="product.html?id=${encodeURIComponent(item.productId)}">${escapeHtml(item.name)}</a></div>
            <div class="cart-item-size">${escapeHtml(item.size)} &bull; ${window.SangitaCart.formatINR(item.unitPrice)} each</div>
            <div class="cart-item-actions">
              <div class="qty-control" aria-label="Quantity for ${escapeHtml(item.name)}">
                <button type="button" data-action="dec" data-id="${escapeHtml(item.productId)}" data-size="${escapeHtml(item.size)}" aria-label="Decrease quantity">&minus;</button>
                <span>${item.qty}</span>
                <button type="button" data-action="inc" data-id="${escapeHtml(item.productId)}" data-size="${escapeHtml(item.size)}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-btn" data-action="remove" data-id="${escapeHtml(item.productId)}" data-size="${escapeHtml(item.size)}">Remove</button>
            </div>
          </div>
          <div class="cart-item-total">${window.SangitaCart.formatINR(item.lineTotal)}</div>
        </div>
      `
      )
      .join("");

    body.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const size = btn.dataset.size;
        const action = btn.dataset.action;
        const current = items.find((i) => i.productId === id && i.size === size);
        if (!current) return;
        if (action === "inc") window.SangitaCart.updateQty(id, size, current.qty + 1);
        if (action === "dec") window.SangitaCart.updateQty(id, size, current.qty - 1);
        if (action === "remove") window.SangitaCart.removeItem(id, size);
      });
    });

    footer.innerHTML = `
      <div class="summary-row">
        <span>Items (${count})</span>
        <span>${window.SangitaCart.formatINR(subtotal)}</span>
      </div>
      <div class="summary-row total">
        <span>Estimated Subtotal</span>
        <span>${window.SangitaCart.formatINR(subtotal)}</span>
      </div>
      <p style="font-size:12.5px;color:var(--text-light);margin:6px 0 14px;">Delivery charges are confirmed on WhatsApp before payment.</p>
      <a href="cart.html" class="btn btn-whatsapp btn-block">Proceed to WhatsApp Order</a>
    `;
  }

  function openDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    if (!drawer || !backdrop) return;
    updateCartUI();
    drawer.classList.add("open");
    backdrop.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    if (!drawer || !backdrop) return;
    drawer.classList.remove("open");
    backdrop.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("site-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  // Hydrate any dynamic contact placeholders declared with data-store="..."
  function hydrateStoreBindings() {
    const c = cfg.contact || {};
    const map = {
      brandName: cfg.brandName,
      domain: cfg.domain,
      phoneDisplay: c.phoneDisplay,
      email: c.email,
      addressLine1: c.addressLine1,
      addressLine2: c.addressLine2,
      addressFull: [c.addressLine1, c.addressLine2].filter(Boolean).join(", "),
      businessHours: c.businessHours,
      fssaiNumber: c.fssaiNumber || "Not added yet",
      dispatchNote: (cfg.shipping && cfg.shipping.dispatchNote) || "",
      shippingChargeNote: (cfg.shipping && cfg.shipping.standardChargeNote) || "",
      checkoutNote: (cfg.payments && cfg.payments.checkoutNote) || "",
    };

    document.querySelectorAll("[data-store]").forEach((el) => {
      const key = el.getAttribute("data-store");
      if (map[key] !== undefined) el.textContent = map[key];
    });

    document.querySelectorAll("[data-store-mailto]").forEach((el) => {
      if (c.email) {
        el.setAttribute("href", "mailto:" + c.email);
        if (!el.textContent.trim()) el.textContent = c.email;
      }
    });

    document.querySelectorAll("[data-store-whatsapp]").forEach((el) => {
      if (window.SangitaCart) {
        el.setAttribute("href", window.SangitaCart.buildGeneralWhatsAppUrl());
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
    });
  }

  window.SangitaUI = {
    openDrawer,
    closeDrawer,
    showToast,
    escapeHtml,
    hydrateStoreBindings,
  };

  renderHeader();
  renderDrawer();
  renderFooter();
  hydrateStoreBindings();
  updateCartUI();

  window.addEventListener("cart:updated", updateCartUI);
})();
