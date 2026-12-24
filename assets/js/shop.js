/**
 * Sangita Snacks — Reusable Product Card Renderer
 */
(function () {
  function escapeHtml(str) {
    return window.SangitaUI ? window.SangitaUI.escapeHtml(str) : String(str || "");
  }

  function createProductCard(product) {
    const firstVariant = (product.variants && product.variants[0]) || { size: "250 g", price: 0 };
    const categoryLabel = product.category === "tea" ? "Tea Powder" : "Maharashtrian Farasan";
    const isTea = product.category === "tea";

    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.productId = product.id;

    const variantsHtml = (product.variants || [])
      .map(
        (v, idx) =>
          `<button type="button" class="variant-btn ${idx === 0 ? "active" : ""}" data-size="${escapeHtml(v.size)}" data-price="${Number(v.price) || 0}">${escapeHtml(v.size)}</button>`
      )
      .join("");

    const actionHtml = product.inStock
      ? `<button type="button" class="btn btn-primary btn-sm add-cart-btn">Add to Cart</button>`
      : `<span class="out-of-stock-pill">Out of Stock</span>`;

    card.innerHTML = `
      <a href="product.html?id=${encodeURIComponent(product.id)}" class="product-img-wrap" aria-label="View ${escapeHtml(product.name)}">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
        ${product.badge ? `<span class="product-tag ${isTea ? "tea" : ""}">${escapeHtml(product.badge)}</span>` : ""}
      </a>
      <div class="product-body">
        <div class="product-meta">${escapeHtml(categoryLabel)}${product.marathiHint ? ` &bull; ${escapeHtml(product.marathiHint)}` : ""}</div>
        <h3 class="product-title"><a href="product.html?id=${encodeURIComponent(product.id)}">${escapeHtml(product.name)}</a></h3>
        <p class="product-desc">${escapeHtml(product.shortDescription || product.description || "")}</p>
        <div class="variant-row" role="group" aria-label="Select pack size for ${escapeHtml(product.name)}">
          ${variantsHtml}
        </div>
        <div class="product-footer">
          <div>
            <span class="price">${window.SangitaCart.formatINR(firstVariant.price)}</span>
            <span class="price-note">per ${escapeHtml(firstVariant.size)}</span>
          </div>
          ${actionHtml}
        </div>
      </div>
    `;

    let selectedSize = firstVariant.size;
    const priceEl = card.querySelector(".price");
    const priceNoteEl = card.querySelector(".price-note");

    card.querySelectorAll(".variant-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        card.querySelectorAll(".variant-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        selectedSize = btn.dataset.size;
        priceEl.textContent = window.SangitaCart.formatINR(btn.dataset.price);
        priceNoteEl.textContent = "per " + selectedSize;
      });
    });

    const addBtn = card.querySelector(".add-cart-btn");
    if (addBtn) {
      addBtn.addEventListener("click", () => {
        const added = window.SangitaCart.addItem(product.id, selectedSize, 1);
        if (added) {
          addBtn.textContent = "Added ✓";
          setTimeout(() => {
            addBtn.textContent = "Add to Cart";
          }, 1100);
        }
      });
    }

    return card;
  }

  function renderProductGrid(containerId, products) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = "";
    if (!products || products.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <h3>No products found</h3>
          <p>Try clearing your search or selecting another category.</p>
        </div>
      `;
      return;
    }
    products.forEach((p) => grid.appendChild(createProductCard(p)));
  }

  window.SangitaShop = {
    createProductCard,
    renderProductGrid,
  };
})();
