/**
 * PATIL & SON - Dynamic Product Catalogue Controller
 * Powers dynamic searching, multi-facet filtering, sorting, and modal view
 */

document.addEventListener("DOMContentLoaded", function () {
  initCatalogue();
});

let currentFilter = {
  brand: "all",
  category: "all",
  application: "all",
  searchQuery: ""
};

function initCatalogue() {
  const grid = document.getElementById("catalogueGrid");
  if (!grid || typeof PRODUCTS_DATA === "undefined") return;

  const searchInput = document.getElementById("catalogueSearchInput");
  const brandTabs = document.querySelectorAll(".brand-tab-btn");
  const categoryFilters = document.querySelectorAll(".category-filter-btn");
  const appFilters = document.querySelectorAll(".app-filter-btn");
  const resetBtn = document.getElementById("resetFiltersBtn");

  // Read URL query parameters if navigated with pre-set filter
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.has("brand")) {
    currentFilter.brand = urlParams.get("brand").toLowerCase();
  }
  if (urlParams.has("category")) {
    currentFilter.category = urlParams.get("category").toLowerCase();
  }
  if (urlParams.has("search")) {
    currentFilter.searchQuery = urlParams.get("search").toLowerCase();
    if (searchInput) searchInput.value = urlParams.get("search");
  }

  // Update active UI tabs based on initial parameters
  updateTabUi();

  // Search Input Handler (with debounce)
  if (searchInput) {
    let debounceTimer;
    searchInput.addEventListener("input", function (e) {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        currentFilter.searchQuery = e.target.value.toLowerCase().trim();
        renderFilteredProducts();
      }, 150);
    });
  }

  // Brand Tabs Handler
  brandTabs.forEach((tab) => {
    tab.addEventListener("click", function () {
      brandTabs.forEach((t) => {
        t.classList.remove("active", "bg-slate-black", "text-white");
        t.classList.add("bg-slate-100", "text-slate-700");
      });
      this.classList.add("active", "bg-slate-black", "text-white");
      this.classList.remove("bg-slate-100", "text-slate-700");

      currentFilter.brand = this.getAttribute("data-brand") || "all";
      renderFilteredProducts();
    });
  });

  // Category Filter Handler
  categoryFilters.forEach((btn) => {
    btn.addEventListener("click", function () {
      categoryFilters.forEach((b) => {
        b.classList.remove("active", "bg-slate-900", "text-white");
        b.classList.add("bg-slate-100", "text-slate-700");
      });
      this.classList.add("active", "bg-slate-900", "text-white");
      this.classList.remove("bg-slate-100", "text-slate-700");

      currentFilter.category = this.getAttribute("data-category") || "all";
      renderFilteredProducts();
    });
  });

  // Application Group Filter Handler
  appFilters.forEach((btn) => {
    btn.addEventListener("click", function () {
      appFilters.forEach((b) => {
        b.classList.remove("active", "bg-precision-crimson", "text-white");
        b.classList.add("bg-slate-100", "text-slate-700");
      });
      this.classList.add("active", "bg-precision-crimson", "text-white");
      this.classList.remove("bg-slate-100", "text-slate-700");

      currentFilter.application = this.getAttribute("data-app") || "all";
      renderFilteredProducts();
    });
  });

  // Reset Filters Handler
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      currentFilter = { brand: "all", category: "all", application: "all", searchQuery: "" };
      if (searchInput) searchInput.value = "";
      updateTabUi();
      renderFilteredProducts();
    });
  }

  // Initial render
  renderFilteredProducts();
}

function updateTabUi() {
  const brandTabs = document.querySelectorAll(".brand-tab-btn");
  brandTabs.forEach((tab) => {
    const brand = tab.getAttribute("data-brand");
    if (brand === currentFilter.brand) {
      tab.classList.add("active", "bg-slate-black", "text-white");
      tab.classList.remove("bg-slate-100", "text-slate-700");
    } else {
      tab.classList.remove("active", "bg-slate-black", "text-white");
      tab.classList.add("bg-slate-100", "text-slate-700");
    }
  });

  const categoryFilters = document.querySelectorAll(".category-filter-btn");
  categoryFilters.forEach((btn) => {
    const cat = btn.getAttribute("data-category");
    if (cat === currentFilter.category) {
      btn.classList.add("active", "bg-slate-900", "text-white");
      btn.classList.remove("bg-slate-100", "text-slate-700");
    } else {
      btn.classList.remove("active", "bg-slate-900", "text-white");
      btn.classList.add("bg-slate-100", "text-slate-700");
    }
  });

  const appFilters = document.querySelectorAll(".app-filter-btn");
  appFilters.forEach((btn) => {
    const app = btn.getAttribute("data-app");
    if (app === currentFilter.application) {
      btn.classList.add("active", "bg-precision-crimson", "text-white");
      btn.classList.remove("bg-slate-100", "text-slate-700");
    } else {
      btn.classList.remove("active", "bg-precision-crimson", "text-white");
      btn.classList.add("bg-slate-100", "text-slate-700");
    }
  });

  updateCatalogueBreadcrumbs();
}

function updateCatalogueBreadcrumbs() {
  const bcBrandSep = document.getElementById("bcBrandSep");
  const bcBrandLink = document.getElementById("bcBrandLink");
  const bcCatSep = document.getElementById("bcCatSep");
  const bcCatActive = document.getElementById("bcCatActive");

  if (!bcBrandSep || !bcBrandLink || !bcCatSep || !bcCatActive) return;

  // 1. Brand in breadcrumb
  if (currentFilter.brand && currentFilter.brand !== "all") {
    bcBrandSep.classList.remove("hidden");
    bcBrandLink.classList.remove("hidden");
    let brandName = "ROLLNEX Bearings";
    if (currentFilter.brand.toLowerCase() === "clutrex") {
      brandName = "CLUTREX Clutch Systems";
    } else if (currentFilter.brand.toLowerCase().includes("patil") || currentFilter.brand.toLowerCase().includes("lever")) {
      brandName = "Brake & Clutch Levers";
    }
    bcBrandLink.textContent = brandName;
    bcBrandLink.href = `products.html?brand=${encodeURIComponent(currentFilter.brand)}`;
  } else {
    bcBrandSep.classList.add("hidden");
    bcBrandLink.classList.add("hidden");
  }

  // 2. Category in breadcrumb
  if (currentFilter.category && currentFilter.category !== "all") {
    bcCatSep.classList.remove("hidden");
    bcCatActive.classList.remove("hidden");
    const activeCatBtn = document.querySelector(`.category-filter-btn[data-category="${currentFilter.category}"]`);
    const catName = activeCatBtn ? activeCatBtn.textContent.trim() : currentFilter.category.replace(/-/g, " ");
    bcCatActive.textContent = catName;
  } else {
    bcCatSep.classList.add("hidden");
    bcCatActive.classList.add("hidden");
  }
}

function renderFilteredProducts() {
  updateCatalogueBreadcrumbs();
  const grid = document.getElementById("catalogueGrid");
  const countEl = document.getElementById("productCountBadge");
  const emptyState = document.getElementById("noProductsFound");

  if (!grid || typeof PRODUCTS_DATA === "undefined") return;

  const filtered = PRODUCTS_DATA.filter((p) => {
    // Brand filter
    if (currentFilter.brand !== "all" && p.brandSlug !== currentFilter.brand) {
      return false;
    }

    // Category filter
    if (currentFilter.category !== "all") {
      const matchExact = p.categorySlug === currentFilter.category;
      const matchMotorcycleGroup = (currentFilter.category === "motorcycle-clutch-plates" || currentFilter.category === "clutch-plates" || currentFilter.category === "clutches") && 
        (p.brandSlug === "clutrex" || p.categorySlug.includes("clutch") || (p.category && p.category.toLowerCase().includes("clutch")));
      const matchBearingsGroup = (currentFilter.category === "bearings") &&
        (p.brandSlug === "rollnex" || p.categorySlug.includes("bearing") || (p.category && p.category.toLowerCase().includes("bearing")));
      const matchLeversGroup = (currentFilter.category === "bike-levers" || currentFilter.category === "levers" || currentFilter.category === "brake-and-clutch-levers") &&
        p.categorySlug === "brake-and-clutch-levers";
      if (!matchExact && !matchMotorcycleGroup && !matchBearingsGroup && !matchLeversGroup) {
        return false;
      }
    }

    // Application filter
    if (currentFilter.application !== "all" && p.applicationGroup !== currentFilter.application) {
      return false;
    }

    // Search query
    if (currentFilter.searchQuery) {
      const q = currentFilter.searchQuery;
      const matchName = p.name.toLowerCase().includes(q);
      const matchPart = p.partNumber.toLowerCase().includes(q);
      const matchCategory = p.category.toLowerCase().includes(q);
      const matchCompat = p.compatibility && p.compatibility.some((c) => c.toLowerCase().includes(q));
      const matchApps = p.applications && p.applications.some((a) => a.toLowerCase().includes(q));
      const matchDin = p.dinIso && p.dinIso.toLowerCase().includes(q);

      if (!matchName && !matchPart && !matchCategory && !matchCompat && !matchApps && !matchDin) {
        return false;
      }
    }

    return true;
  });

  // Update counter
  if (countEl) {
    countEl.textContent = `${filtered.length} Component${filtered.length === 1 ? "" : "s"}`;
  }

  // Empty state check
  if (filtered.length === 0) {
    grid.innerHTML = "";
    if (emptyState) emptyState.classList.remove("hidden");
    return;
  }

  if (emptyState) emptyState.classList.add("hidden");

  // Render cards
  grid.innerHTML = filtered
    .map((product) => {
      let brandLogoSrc = "assets/images/rollnex-logo.png";
      let brandAccentColor = "border-slate-800";
      if (product.brand === "CLUTREX") {
        brandLogoSrc = "assets/images/clutrex-logo.png";
        brandAccentColor = "border-precision-crimson/50";
      } else if (product.brand === "PATIL & SON") {
        brandLogoSrc = "https://lh3.googleusercontent.com/aida/ALJJyrDtcBJiPp-3CsA7pelgymppLNRSWsQjYtIctqsT0nDKl8b06j__2OSsL_thcXFySy1Cl6ZKtszur9T1l_2Zj-IlAV9auiqV2Xdl-PXIzkaUyRG_KNLW_UtzW0kBTUH5pTPVkFsu3FZpxW3Ch75o3pTQDAV1DLBzIWPYs3x5H6fCbm-YD23Gw_LMYz6vAD8teluXv1VUoGPAodViiSJBq5rlgutsofXyxl6GhECyBX5O";
        brandAccentColor = "border-amber-500/50";
      }
      const directWaMsg = encodeURIComponent(
        `Hello Patil & Son Team, I would like to inquire about ${product.name} (Part: ${product.partNumber}). Please share technical catalogue and distributor pricing.`
      );

      return `
      <div class="product-card bg-white border ${brandAccentColor} rounded-none p-5 flex flex-col justify-between hover:shadow-2xl hover:border-precision-crimson transition-all duration-300 group relative">
        <div class="space-y-3">
          <!-- Top Telemetry Strip -->
          <div class="flex items-center justify-between font-mono text-[11px] pb-2 border-b border-slate-100">
            <div class="flex items-center">
              <img src="${brandLogoSrc}" alt="${product.brand}" class="h-5 w-auto object-contain" />
            </div>
            <span class="text-slate-500 font-bold tracking-tight">${product.dinIso}</span>
          </div>

          <!-- Product Image Container -->
          <a href="product.html?sku=${encodeURIComponent(product.id)}" class="block w-full h-44 bg-surface-clean border border-slate-100 overflow-hidden relative group-hover:border-slate-300 transition-colors">
            <img src="${product.image}" alt="${product.name}" class="w-full h-full object-contain p-3 group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            <div class="absolute bottom-2 left-2 bg-slate-black/90 text-white font-mono text-[9.5px] px-2 py-0.5 tracking-wider uppercase">
              SKU: ${product.partNumber}
            </div>
          </a>

          <!-- Product Nomenclature -->
          <div>
            <span class="font-mono text-[10.5px] text-precision-crimson uppercase tracking-wider font-bold block mb-1">
              ${product.category}
            </span>
            <h3 class="font-headline text-base font-extrabold uppercase text-slate-black leading-tight group-hover:text-precision-crimson transition-colors">
              <a href="product.html?sku=${encodeURIComponent(product.id)}">${product.name}</a>
            </h3>
            <p class="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
              ${product.tagline}
            </p>
          </div>

          <!-- Key Technical Spec Highlights -->
          <div class="bg-slate-50 border border-slate-100 p-2.5 font-mono text-[11px] space-y-1 text-slate-700">
            ${Object.entries(product.specs)
              .slice(0, 2)
              .map(
                ([k, v]) => `
              <div class="flex items-center justify-between">
                <span class="text-slate-400 uppercase text-[10px]">${k}:</span>
                <span class="font-bold text-slate-900">${v}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>

        <!-- Action Triggers -->
        <div class="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2">
          <a href="product.html?sku=${encodeURIComponent(product.id)}" class="flex-1 text-center bg-slate-black hover:bg-precision-crimson text-white py-2.5 px-3 font-headline text-[11px] font-bold uppercase tracking-wider transition-colors">
            View Datasheet
          </a>
          <button onclick="openProductRfq('${product.name.replace(/'/g, "\\'")}', '${product.partNumber}', '${product.brand}')" class="bg-slate-100 hover:bg-slate-200 text-slate-900 p-2.5 transition-colors" title="Quick RFQ">
            <span class="material-symbols-outlined text-[18px]">request_quote</span>
          </button>
          <a href="https://wa.me/919890121333?text=${directWaMsg}" target="_blank" rel="noopener noreferrer" class="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 transition-colors flex items-center justify-center" title="Direct WhatsApp Inquiry">
            <img src="assets/images/whatsapp-icon.svg" alt="WhatsApp" class="w-4 h-4 object-contain inline-block">
          </a>
        </div>
      </div>
    `;
    })
    .join("");
}

// Make functions accessible
window.renderFilteredProducts = renderFilteredProducts;
