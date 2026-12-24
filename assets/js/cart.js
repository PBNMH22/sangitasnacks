/**
 * Sangita Snacks — Cart & WhatsApp Order Helper
 * Uses localStorage so items remain saved across pages and reloads.
 */
(function () {
  const CART_KEY = "sangita_snacks_cart_v1";

  function formatINR(amount) {
    const num = Number(amount) || 0;
    return "₹" + num.toLocaleString("en-IN");
  }

  function getCatalog() {
    return window.STORE_CONFIG || { products: [], contact: {}, notices: {}, payments: {} };
  }

  function getProductById(productId) {
    return (getCatalog().products || []).find((p) => p.id === productId) || null;
  }

  function readCart() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function writeCart(items) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors gracefully
    }
    window.dispatchEvent(new CustomEvent("cart:updated", { detail: { items } }));
  }

  /**
   * Resolves cart items against current catalog so price/name edits in catalog.js
   * are always reflected automatically.
   */
  function getHydratedItems() {
    const rawItems = readCart();
    const resolved = [];
    for (const item of rawItems) {
      const product = getProductById(item.productId);
      if (!product) continue;
      const variant = (product.variants || []).find((v) => v.size === item.size) || product.variants[0];
      if (!variant) continue;
      const qty = Math.max(1, parseInt(item.qty, 10) || 1);
      resolved.push({
        productId: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        size: variant.size,
        unitPrice: Number(variant.price) || 0,
        qty,
        lineTotal: (Number(variant.price) || 0) * qty,
      });
    }
    return resolved;
  }

  function addItem(productId, size, qty = 1) {
    const product = getProductById(productId);
    if (!product || !product.inStock) return false;
    const variant = (product.variants || []).find((v) => v.size === size) || product.variants[0];
    if (!variant) return false;

    const addQty = Math.max(1, parseInt(qty, 10) || 1);
    const items = readCart();
    const existing = items.find((i) => i.productId === productId && i.size === variant.size);
    if (existing) {
      existing.qty = Math.min(99, (parseInt(existing.qty, 10) || 1) + addQty);
    } else {
      items.push({ productId, size: variant.size, qty: Math.min(99, addQty) });
    }
    writeCart(items);
    if (window.SangitaUI && typeof window.SangitaUI.showToast === "function") {
      window.SangitaUI.showToast(`Added ${product.name} (${variant.size}) to cart`);
    }
    return true;
  }

  function updateQty(productId, size, newQty) {
    const qty = parseInt(newQty, 10) || 0;
    let items = readCart();
    if (qty <= 0) {
      items = items.filter((i) => !(i.productId === productId && i.size === size));
    } else {
      items = items.map((i) =>
        i.productId === productId && i.size === size
          ? { ...i, qty: Math.min(99, qty) }
          : i
      );
    }
    writeCart(items);
  }

  function removeItem(productId, size) {
    const items = readCart().filter((i) => !(i.productId === productId && i.size === size));
    writeCart(items);
  }

  function clearCart() {
    writeCart([]);
  }

  function getTotals() {
    const items = getHydratedItems();
    const count = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
    return { items, count, subtotal };
  }

  function cleanWhatsAppDigits(num) {
    return String(num || "").replace(/\D/g, "");
  }

  function isPlaceholderWhatsApp(num) {
    const raw = String(num || "").trim();
    if (!raw) return true;
    if (/X/i.test(raw)) return true;
    const digits = cleanWhatsAppDigits(raw);
    return digits.length < 10;
  }

  function buildOrderMessage(customer) {
    const cfg = getCatalog();
    const { items, subtotal } = getTotals();
    const lines = [
      `Hello ${cfg.brandName || "Sangita Snacks"},`,
      `I would like to place an order from ${cfg.domain || "mh22.in"}:`,
      "",
      "*Order Items:*",
    ];

    items.forEach((item, idx) => {
      lines.push(
        `${idx + 1}. ${item.name} (${item.size}) × ${item.qty} = ${formatINR(item.lineTotal)}`
      );
    });

    lines.push("");
    lines.push(`*Estimated Subtotal:* ${formatINR(subtotal)}`);
    lines.push("*(Delivery charge to be confirmed)*");

    if (customer) {
      lines.push("");
      lines.push("*Delivery Details:*");
      if (customer.name) lines.push(`Name: ${customer.name}`);
      if (customer.phone) lines.push(`Phone: ${customer.phone}`);
      if (customer.address) lines.push(`Address: ${customer.address}`);
      if (customer.pincode) lines.push(`PIN Code: ${customer.pincode}`);
      if (customer.note) lines.push(`Note: ${customer.note}`);
    }

    lines.push("");
    lines.push("Please confirm product availability, final total, and payment instructions.");
    return lines.join("\n");
  }

  function buildWhatsAppUrl(message) {
    const cfg = getCatalog();
    const raw = cfg.contact && cfg.contact.whatsappNumber;
    const encoded = encodeURIComponent(message);
    if (isPlaceholderWhatsApp(raw)) {
      return `https://wa.me/?text=${encoded}`;
    }
    return `https://wa.me/${cleanWhatsAppDigits(raw)}?text=${encoded}`;
  }

  function buildGeneralWhatsAppUrl(text) {
    const msg =
      text ||
      `Hello ${(getCatalog().brandName || "Sangita Snacks")}, I have an enquiry about your products on ${getCatalog().domain || "mh22.in"}.`;
    return buildWhatsAppUrl(msg);
  }

  window.SangitaCart = {
    formatINR,
    getProductById,
    getHydratedItems,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    getTotals,
    isPlaceholderWhatsApp,
    buildOrderMessage,
    buildWhatsAppUrl,
    buildGeneralWhatsAppUrl,
  };
})();
