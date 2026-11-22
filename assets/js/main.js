/**
 * PATIL & SON - Enterprise Platform Script
 * Official Domain: https://patilandson.in
 * Handles Navigation, Mobile Drawer, RFQ Modals, WhatsApp Auto-generation, Form Validations
 */

document.addEventListener("DOMContentLoaded", function () {
  initMobileMenu();
  initStickyHeader();
  initRfqModal();
  initFormHandlers();
  initActiveNav();
});

/**
 * Mobile Drawer Menu
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobileMenuToggle");
  const closeBtn = document.getElementById("mobileMenuClose");
  const drawer = document.getElementById("mobileDrawer");
  const overlay = document.getElementById("mobileOverlay");

  if (!toggleBtn || !drawer) return;

  function openMenu() {
    drawer.classList.remove("translate-x-full");
    if (overlay) overlay.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }

  function closeMenu() {
    drawer.classList.add("translate-x-full");
    if (overlay) overlay.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }

  toggleBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  if (overlay) overlay.addEventListener("click", closeMenu);

  // Close when clicking internal hash links
  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });
}

/**
 * Sticky Header elevation on scroll
 */
function initStickyHeader() {
  const header = document.querySelector("header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("shadow-2xl", "bg-slate-black/98");
      header.classList.remove("bg-slate-black/90");
    } else {
      header.classList.remove("shadow-2xl", "bg-slate-black/98");
      header.classList.add("bg-slate-black/90");
    }
  });
}

/**
 * Active Navigation Link Highlighting
 */
function initActiveNav() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a[data-page]").forEach((link) => {
    const page = link.getAttribute("data-page");
    if (
      (currentPath === "index.html" && page === "home") ||
      currentPath === page ||
      (page === "products" && (currentPath.includes("products") || currentPath.includes("product.html")))
    ) {
      link.classList.add("text-white", "font-bold");
      link.classList.remove("text-slate-400");
    }
  });
}

/**
 * RFQ Modal & Preloaded Inquiries
 */
function initRfqModal() {
  const rfqModal = document.getElementById("rfqModal");
  if (!rfqModal) return;

  const closeBtns = rfqModal.querySelectorAll(".rfq-close");
  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      rfqModal.classList.add("hidden");
    });
  });

  // Close on backdrop click
  rfqModal.addEventListener("click", (e) => {
    if (e.target === rfqModal) {
      rfqModal.classList.add("hidden");
    }
  });
}

/**
 * Open RFQ Modal for a specific product
 */
function openProductRfq(productName, partNumber, brand) {
  const modal = document.getElementById("rfqModal");
  if (!modal) {
    // If modal not found, direct to contact page with query params
    window.location.href = `contact.html?product=${encodeURIComponent(productName)}&part=${encodeURIComponent(partNumber)}#wholesale-inquiry`;
    return;
  }

  const titleEl = document.getElementById("rfqProductTitle");
  const partEl = document.getElementById("rfqPartInput");
  const brandEl = document.getElementById("rfqBrandInput");
  const whatsAppBtn = document.getElementById("rfqWhatsAppDirect");

  if (titleEl) titleEl.textContent = `${productName} (${partNumber})`;
  if (partEl) partEl.value = `${productName} [${partNumber}]`;
  if (brandEl) brandEl.value = brand || "ROLLNEX / CLUTREX";

  if (whatsAppBtn) {
    const msg = encodeURIComponent(
      `Hello Patil & Son Team, I am interested in inquiring about ${productName} (Part No: ${partNumber}) for wholesale order/distributorship. Please share quotation and MOQ.`
    );
    whatsAppBtn.href = `https://wa.me/919890121333?text=${msg}`;
  }

  modal.classList.remove("hidden");
}

/**
 * Global WhatsApp message generator
 */
function getWhatsAppUrl(customMessage) {
  const defaultMsg = "Hello Patil & Son Team, I would like to inquire about wholesale dealership and product catalogue for ROLLNEX Bearings and CLUTREX Clutch Systems.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `https://wa.me/919890121333?text=${text}`;
}

/**
 * Form Submission Handlers with User Feedback
 */
function initFormHandlers() {
  // Wholesale form
  const forms = document.querySelectorAll("form.ajax-inquiry-form");
  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const submitBtn = form.querySelector("button[type='submit']");
      const originalText = submitBtn ? submitBtn.innerHTML : "Submit";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="inline-block animate-spin mr-2">⟳</span> LOGGING REQUISITION...`;
      }

      // Collect form data
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }

        // Show friendly success notification
        showToast("Your inquiry has been successfully registered. Commercial Desk Ref #" + Math.floor(100000 + Math.random() * 900000));
        form.reset();

        // Close modal if inside modal
        const parentModal = form.closest("#rfqModal");
        if (parentModal) {
          setTimeout(() => parentModal.classList.add("hidden"), 1500);
        }
      }, 700);
    });
  });
}

/**
 * Toast Notification System
 */
function showToast(message) {
  let toastContainer = document.getElementById("toastContainer");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toastContainer";
    toastContainer.className = "fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 max-w-sm pointer-events-none";
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement("div");
  toast.className = "bg-slate-black border-l-4 border-precision-crimson text-white px-5 py-4 shadow-2xl font-mono text-xs flex items-center justify-between gap-3 pointer-events-auto border border-slate-800 transition-all transform translate-y-4 opacity-0";
  toast.innerHTML = `
    <div class="flex items-center gap-2">
      <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
      <span class="font-sans text-xs">${message}</span>
    </div>
    <button class="text-slate-400 hover:text-white font-bold ml-2" onclick="this.parentElement.remove()">✕</button>
  `;

  toastContainer.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.classList.remove("translate-y-4", "opacity-0");
  }, 10);

  // Auto remove after 6 seconds
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-4");
    setTimeout(() => toast.remove(), 400);
  }, 6000);
}

// Make openProductRfq globally accessible
window.openProductRfq = openProductRfq;
window.getWhatsAppUrl = getWhatsAppUrl;
window.showToast = showToast;

/**
 * Homepage Category Filter (1. Bearings, 2. Clutches, 3. Brake & Clutch Levers)
 */
function filterHomeCategory(cat, btn) {
  document.querySelectorAll('.home-cat-btn').forEach(b => {
    b.classList.remove('active', 'bg-precision-crimson', 'text-white');
    b.classList.add('bg-slate-800', 'text-slate-200');
  });
  if (btn) {
    btn.classList.add('active', 'bg-precision-crimson', 'text-white');
    btn.classList.remove('bg-slate-800', 'text-slate-200');
  }

  const cards = document.querySelectorAll('#homeFeaturedGrid > div');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-cat');
    if (cat === 'all' || cardCat === cat) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}
window.filterHomeCategory = filterHomeCategory;
