(() => {
  const cfg = window.NETHERFALL_CONFIG;
  if (!cfg) return;

  const qs = (s, r = document) => r.querySelector(s);
  const qsa = (s, r = document) => [...r.querySelectorAll(s)];

  function showToast(message, type = "success") {
    const toast = qs("#copy-toast");
    const messageEl = qs("#toast-message");
    if (!toast || !messageEl) return;
    messageEl.textContent = message;
    toast.classList.toggle("toast-error", type === "error");
    toast.classList.add("show");
    window.clearTimeout(window.__nfToastTimer);
    window.__nfToastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  async function copyServerIp() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(cfg.serverIp);
      } else {
        const area = document.createElement("textarea");
        area.value = cfg.serverIp;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        area.remove();
      }
      showToast("Server IP copied: " + cfg.serverIp);
    } catch {
      showToast("Could not copy the server IP.", "error");
    }
  }

  function bindCommon() {
    qsa("[data-server-ip]").forEach(el => el.textContent = cfg.serverIp);
    qsa("[data-server-name]").forEach(el => el.textContent = cfg.serverName);
    qsa("[data-copy-ip]").forEach(el => el.addEventListener("click", copyServerIp));
    qsa("[data-discord-link]").forEach(el => {
      el.href = cfg.discordUrl;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    });
    qsa("[data-checkout-button]").forEach(el => {
      el.addEventListener("click", ev => {
        ev.preventDefault();
        if (cfg.checkoutUrl) {
          window.open(cfg.checkoutUrl, "_blank", "noopener,noreferrer");
          return;
        }
        showToast("Online checkout is currently unavailable.", "error");
      });
    });
    const nav = qs("#header-mobile-nav");
    const btn = qs("#header-hamburger");
    if (nav && btn) {
      btn.addEventListener("click", () => {
        nav.classList.toggle("active");
        btn.classList.toggle("active");
      });
    }
  }

  function hostingPercent() {
    const raised = Number(cfg.hosting.currentRaised) || 0;
    const goal = Number(cfg.hosting.goalAmount) || 1;
    return Math.max(0, Math.min(100, Math.round((raised / goal) * 100)));
  }

  function renderHome() {
    const grid = qs("#category-grid-row");
    if (grid) {
      grid.innerHTML = cfg.categories.map(cat => `
        <div class="col-6">
          <a class="category-button" href="/category/${cat.id}/">
            <div class="category-accent-block"></div>
            <div class="category-button-inner">
              <div class="category-eclipse"></div>
              <div class="category-content">
                <h2 class="text-header">${cat.name}</h2>
                <p class="text-title">Click to view</p>
              </div>
              <div class="category-image-container">
                <img alt="${cat.name}" src="${cat.image}">
              </div>
            </div>
          </a>
        </div>`).join("");
    }

    const percent = hostingPercent();
    const fill = qs("#hosting-fill");
    const label = qs("#hosting-percentage");
    if (fill) fill.style.width = percent + "%";
    if (label) label.textContent = percent + "%";

    const recent = qs("#recent-payments-content");
    if (recent) {
      recent.innerHTML = cfg.recentPayments.map(p => `
        <div class="payment-avatar-item nf-payment-item">
          <div class="payment-avatar-container"><img alt="${p.username}" class="payment-avatar-img" src="${p.avatar || '/assets/favicon.png'}"></div>
          <div class="nf-payment-meta">
            <div class="payment-name text-desc">${p.username}</div>
            <div class="nf-payment-sub">${p.item || '???'}</div>
          </div>
          <div class="nf-payment-time">${p.time || '???'}</div>
        </div>`).join("");
    }

    const methods = qs("#payment-methods");
    if (methods) methods.innerHTML = cfg.paymentMethods.map(x => `<span class="nf-method-chip">${x}</span>`).join("");
  }

  function categoryProducts(id) {
    return Object.entries(cfg.products).filter(([, p]) => p.category === id);
  }

  function renderCategory() {
    const id = document.body.dataset.category;
    if (!id) return;
    const cat = cfg.categories.find(c => c.id === id);
    if (!cat) return;
    const title = qs("#category-title");
    const desc = qs("#category-description");
    if (title) title.textContent = cat.name;
    if (desc) {
      if (id === "coins") {
        desc.textContent = "Need more Coins to unlock awesome items, keys, kits, and more? Purchase a Coin Package and receive your Coins after your payment has been confirmed.";
      } else {
        desc.textContent = cat.description;
      }
    }
    const grid = qs("#products-grid");
    if (!grid) return;
    grid.innerHTML = categoryProducts(id).map(([key, p]) => `
      <div class="col-4">
        <div class="package-card">
          <a class="package-card-overlay" aria-label="View ${p.name}" href="/package/${key}/"></a>
          <div class="package-card-image"><img alt="${p.name}" src="${p.image}"></div>
          ${p.badge ? `<span class="nf-badge">${p.badge}</span>` : ""}
          <h2 class="text-title package-card-name">${p.name}</h2>
          <div class="package-card-price-row"><span class="package-card-price text-subtitle">${p.price}</span></div>
          <div class="package-card-actions">
            <a class="secondary-button" data-checkout-button aria-label="Buy ${p.name}"><i class="fa-solid fa-cart-shopping"></i><span class="button-text">Buy Now</span></a>
          </div>
        </div>
      </div>`).join("");
    qsa("[data-checkout-button]", grid).forEach(el => {
      el.addEventListener("click", ev => {
        ev.preventDefault();
        if (cfg.checkoutUrl) {
          window.open(cfg.checkoutUrl, "_blank", "noopener,noreferrer");
          return;
        }
        showToast("Online checkout is currently unavailable.", "error");
      });
    });
  }

  function renderProduct() {
    const id = document.body.dataset.productId;
    if (!id) return;
    const p = cfg.products[id];
    if (!p) return;
    const title = qs("#product-title");
    const price = qs("#product-price");
    const image = qs("#product-image");
    const rich = qs("#product-rich");
    if (title) title.textContent = p.name;
    if (price) price.textContent = p.price;
    if (image) {
      image.src = p.image;
      image.alt = p.name;
    }
    const back = qs("#product-back");
    if (back) back.href = "/category/" + p.category + "/";
    if (rich) {
      const tierHtml = p.unbanTiers ? `<div class="nf-unban-grid">${p.unbanTiers.map(t => `<div class="nf-unban-tier"><strong>${t.label}</strong><span>${t.price}</span></div>`).join("")}</div>` : "";
      const sectionHtml = (p.sections || []).map(section => `<div class="nf-product-section"><h3>${section.title}</h3><ul>${section.items.map(item => `<li>${item}</li>`).join("")}</ul></div>`).join("");
      rich.innerHTML = `${p.badge ? `<span class="nf-badge">${p.badge}</span>` : ""}<p>${p.description}</p>${tierHtml}${sectionHtml}`;
    }
    qsa("[data-checkout-button]").forEach(el => {
      el.addEventListener("click", ev => {
        ev.preventDefault();
        if (cfg.checkoutUrl) {
          window.open(cfg.checkoutUrl, "_blank", "noopener,noreferrer");
          return;
        }
        showToast("Online checkout is currently unavailable.", "error");
      });
    });
  }

  bindCommon();
  renderHome();
  renderCategory();
  renderProduct();
})();