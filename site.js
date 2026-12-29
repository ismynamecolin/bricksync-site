(() => {
  // Mobile nav toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navLinks = document.getElementById('site-nav');
  if (menuBtn && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // Interactive screenshot switcher on homepage
  const tabs = document.querySelectorAll('.showcase-tab');
  const img = document.getElementById('showcase-img');
  const titleEl = document.getElementById('showcase-title');
  const descEl = document.getElementById('showcase-desc');
  if (tabs.length && img) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        img.src = tab.dataset.src;
        img.alt = tab.dataset.alt || tab.textContent.trim();
        if (titleEl) titleEl.textContent = tab.dataset.title || '';
        if (descEl) descEl.textContent = tab.dataset.desc || '';
      });
    });
  }

  // Lightbox zoom on product screenshots
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  if (lightbox && lightboxImg) {
    document.querySelectorAll('.zoomable').forEach((el) => {
      el.addEventListener('click', () => {
        lightboxImg.src = el.src;
        lightboxImg.alt = el.alt || '';
        lightbox.classList.add('is-open');
      });
    });
    lightbox.addEventListener('click', () => lightbox.classList.remove('is-open'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') lightbox.classList.remove('is-open');
    });
  }

  // Pricing monthly/annual toggle
  const billBtns = document.querySelectorAll('[data-billing]');
  if (billBtns.length) {
    billBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.billing;
        billBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        document.querySelectorAll('[data-price-monthly]').forEach((el) => {
          el.textContent = mode === 'annual' ? el.dataset.priceAnnual : el.dataset.priceMonthly;
        });
        document.querySelectorAll('[data-period-monthly]').forEach((el) => {
          el.textContent = mode === 'annual' ? el.dataset.periodAnnual : el.dataset.periodMonthly;
        });
      });
    });
  }

  // FAQ instant search & category filtering
  const searchInput = document.getElementById('faq-search');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const faqItems = document.querySelectorAll('.faq-item');
  const countEl = document.getElementById('faq-count');
  if (faqItems.length) {
    let activeCat = 'all';
    const applyFilter = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      let shown = 0;
      faqItems.forEach((item) => {
        const cat = item.dataset.category || 'all';
        const text = item.textContent.toLowerCase();
        const matchCat = activeCat === 'all' || cat === activeCat;
        const matchQ = !q || text.includes(q);
        const visible = matchCat && matchQ;
        item.hidden = !visible;
        if (visible) shown += 1;
      });
      if (countEl) {
        countEl.textContent = `Showing ${shown} of ${faqItems.length} answers`;
      }
    };
    if (searchInput) searchInput.addEventListener('input', applyFilter);
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.filter || 'all';
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        applyFilter();
      });
    });
  }

  // 1-Click Shopify Install Launcher
  const installForm = document.getElementById('shopify-install-form');
  if (installForm) {
    installForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('shopify-store-input');
      const raw = (input?.value || '').trim().toLowerCase()
        .replace(/^https?:\/\//, '')
        .replace(/\/.*$/, '')
        .replace(/\.myshopify\.com$/, '')
        .replace(/[^a-z0-9-]/g, '');
      const clientId = 'b4217bd4d30bc401d64c48d4c899f184';
      const url = raw
        ? `https://admin.shopify.com/store/${encodeURIComponent(raw)}/oauth/install?client_id=${clientId}`
        : `https://admin.shopify.com/oauth/install?client_id=${clientId}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
