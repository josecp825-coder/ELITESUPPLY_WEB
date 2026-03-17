/**
 * ═══════════════════════════════════════════════
 * ELITESUPPLY — Motor de Aplicación Principal
 * Carrito, Animaciones, Partículas, Modal VIP
 * ═══════════════════════════════════════════════
 */

(function () {
  'use strict';

  // ══════════════════════════════════════════
  // 0. TOAST NOTIFICATIONS — Motor Global
  // ══════════════════════════════════════════
  const TOAST_ICONS = {
    success: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>`,
    error:   `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>`,
    warning: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"/></svg>`,
    info:    `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"/></svg>`,
  };

  function showToast({ type = 'info', title, message, duration = 4000 }) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <div class="toast-icon">${TOAST_ICONS[type]}</div>
      <div class="toast-body">
        <div class="toast-title">${title}</div>
        ${message ? `<div class="toast-msg">${message}</div>` : ''}
      </div>
      <button class="toast-close" aria-label="Cerrar">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
      </button>
      <div class="toast-progress" style="animation-duration: ${duration}ms"></div>
    `;

    // Cerrar al pulsar X
    toast.querySelector('.toast-close').addEventListener('click', () => dismissToast(toast));

    container.appendChild(toast);

    // Auto-dismiss
    const timer = setTimeout(() => dismissToast(toast), duration);

    // Pausar barra al hover
    toast.addEventListener('mouseenter', () => {
      clearTimeout(timer);
      toast.querySelector('.toast-progress').style.animationPlayState = 'paused';
    });
    toast.addEventListener('mouseleave', () => {
      const remaining = 1200;
      toast.querySelector('.toast-progress').style.animationPlayState = 'running';
      setTimeout(() => dismissToast(toast), remaining);
    });

    return toast;
  }

  function dismissToast(toast) {
    if (!toast || toast.classList.contains('toast-out')) return;
    toast.classList.add('toast-out');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  }

  // ══════════════════════════════════════════
  // TYPEWRITER — Efecto de escritura en el hero
  // ══════════════════════════════════════════
  const typewriterEl = document.getElementById('typewriter');
  if (typewriterEl) {
    const WORDS = ['Energía Solar', 'Data / Telecom', 'Intercom IP', 'Cámaras IA', 'Infraestructura'];
    let wordIdx = 0, charIdx = 0, deleting = false;

    function typeStep() {
      const current = WORDS[wordIdx];
      if (!deleting) {
        charIdx++;
        typewriterEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(typeStep, 1800);
          return;
        }
        setTimeout(typeStep, 65);
      } else {
        charIdx--;
        typewriterEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % WORDS.length;
          setTimeout(typeStep, 400);
          return;
        }
        setTimeout(typeStep, 38);
      }
    }
    setTimeout(typeStep, 1000);
  }

  // ── Estado Global del Carrito ──
  const cart = {
    items: [],
    get count() { return this.items.reduce((sum, i) => sum + i.qty, 0); },
    get total() { return this.items.reduce((sum, i) => sum + i.price * i.qty, 0); },
    add(name, price) {
      const existing = this.items.find(i => i.name === name);
      if (existing) {
        existing.qty++;
      } else {
        this.items.push({ name, price: Number(price), qty: 1 });
      }
      this.render();
    },
    remove(index) {
      this.items.splice(index, 1);
      this.render();
    },
    render() {
      const countEl = document.getElementById('cartCount');
      const totalEl = document.getElementById('cartTotal');
      const itemsEl = document.getElementById('cartItems');

      countEl.textContent = this.count;
      totalEl.textContent = `RD$ ${this.total.toLocaleString('es-DO')}`;

      if (this.items.length === 0) {
        itemsEl.innerHTML = `
          <div class="cart-empty">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"/>
            </svg>
            <p>Tu carrito está vacío</p>
          </div>`;
        return;
      }

      itemsEl.innerHTML = this.items.map((item, idx) => `
        <div class="cart-item">
          <div class="cart-item-img">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" width="28" height="28" style="color: rgba(255,255,255,0.3);">
              <path stroke-linecap="round" stroke-linejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"/>
            </svg>
          </div>
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <span style="font-size:0.75rem;color:var(--white-muted);">Cant: ${item.qty}</span>
            <div class="cart-item-price">RD$ ${(item.price * item.qty).toLocaleString('es-DO')}</div>
          </div>
          <button class="cart-item-remove" data-idx="${idx}" aria-label="Eliminar">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" width="18" height="18">
              <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/>
            </svg>
          </button>
        </div>
      `).join('');

      // Event listeners para botones de eliminar
      itemsEl.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', () => {
          cart.remove(Number(btn.dataset.idx));
        });
      });
    }
  };

  // ── DOM Elements ──
  const navbar = document.getElementById('navbar');
  const cartToggle = document.getElementById('cartToggle');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartClose = document.getElementById('cartClose');
  const vipBtn = document.getElementById('vipBtn');
  const btnAccesoRNC = document.getElementById('btnAccesoRNC');
  const vipModal = document.getElementById('vipModal');
  const modalClose = document.getElementById('modalClose');
  const mobileToggle = document.getElementById('mobileToggle');
  const btnVerifyRNC = document.getElementById('btnVerifyRNC');
  const btnModalVerify = document.getElementById('btnModalVerify');
  const btnCheckout = document.getElementById('btnCheckout');

  // ══════════════════════════════════════════
  // 1. NAVBAR — Efecto scroll
  // ══════════════════════════════════════════
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = scrollY;
  }, { passive: true });

  // ══════════════════════════════════════════
  // 2. CARRITO — Abrir / Cerrar Drawer
  // ══════════════════════════════════════════
  function openCart() {
    cartOverlay.classList.add('open');
    cartDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    cartOverlay.classList.remove('open');
    cartDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  cartToggle.addEventListener('click', openCart);
  cartClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // Añadir al carrito
  document.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.name;
      const price = btn.dataset.price;
      cart.add(name, price);

      // Toast éxito — producto añadido
      showToast({
        type: 'success',
        title: '¡Producto añadido!',
        message: `<strong>${name}</strong> fue aggregado al carrito.`,
        duration: 3000
      });

      // Animación de feedback en botón
      btn.style.transform = 'scale(0.85)';
      setTimeout(() => { btn.style.transform = ''; }, 200);

      // Pulso en el badge del carrito
      const badge = document.getElementById('cartCount');
      badge.style.animation = 'none';
      badge.offsetHeight; // reflow
      badge.style.animation = 'pulse-badge 0.4s ease-out';
    });
  });

  // Checkout
  btnCheckout.addEventListener('click', () => {
    if (cart.items.length === 0) {
      showToast({
        type: 'warning',
        title: 'Carrito vacío',
        message: 'Agrega productos antes de solicitar una cotización.',
        duration: 4500
      });
      return;
    }
    const message = `🛒 *Solicitud de Cotización — EliteSupply*\n\n` +
      cart.items.map(i => `• ${i.name} (x${i.qty}) — RD$ ${(i.price * i.qty).toLocaleString('es-DO')}`).join('\n') +
      `\n\n💰 *Total: RD$ ${cart.total.toLocaleString('es-DO')}*\n\nSolicito cotización formal con NCF.`;
    
    const waUrl = `https://wa.me/18095551234?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    closeCart();
  });

  // ══════════════════════════════════════════
  // 3. MODAL VIP — Acceso Cliente RNC
  // ══════════════════════════════════════════
  function openVipModal() {
    vipModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      document.getElementById('modalRncInput').focus();
    }, 400);
  }

  function closeVipModal() {
    vipModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  vipBtn.addEventListener('click', openVipModal);
  if (btnAccesoRNC) btnAccesoRNC.addEventListener('click', openVipModal);
  modalClose.addEventListener('click', closeVipModal);
  vipModal.addEventListener('click', (e) => {
    if (e.target === vipModal) closeVipModal();
  });

  // Verificar RNC (simulación)
  function handleRNCVerify(inputId) {
    const input = document.getElementById(inputId);
    const rnc = input.value.trim();
    if (!rnc || rnc.length < 9) {
      input.style.borderColor = 'var(--red-alert)';
      input.style.boxShadow = '0 0 0 3px rgba(255, 61, 0, 0.15)';
      showToast({
        type: 'error',
        title: 'RNC inválido',
        message: 'Ingresa un RNC válido (mínimo 9 dígitos).',
        duration: 4000
      });
      setTimeout(() => {
        input.style.borderColor = '';
        input.style.boxShadow = '';
      }, 2000);
      return;
    }
    // Simulación de verificación exitosa
    input.style.borderColor = 'var(--green-vip)';
    input.style.boxShadow = '0 0 0 3px rgba(0, 200, 83, 0.2)';
    showToast({
      type: 'success',
      title: 'RNC Verificado ✅',
      message: `RNC <strong>${rnc}</strong> autenticado. Acceso VIP activado.`,
      duration: 5000
    });
    // Cerrar modal tras verificación exitosa
    setTimeout(() => closeVipModal(), 1800);
  }

  btnVerifyRNC.addEventListener('click', () => handleRNCVerify('rncInput'));
  btnModalVerify.addEventListener('click', () => handleRNCVerify('modalRncInput'));

  // ══════════════════════════════════════════
  // 4. PARTÍCULAS HERO — Efecto decorativo
  // ══════════════════════════════════════════
  const particlesContainer = document.getElementById('particles');
  const PARTICLE_COUNT = 30;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDuration = (4 + Math.random() * 8) + 's';
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.width = (2 + Math.random() * 3) + 'px';
    particle.style.height = particle.style.width;
    particlesContainer.appendChild(particle);
  }

  // ══════════════════════════════════════════
  // 5. REVEAL EN SCROLL — Intersection Observer
  // ══════════════════════════════════════════
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ══════════════════════════════════════════
  // 6. MENÚ MÓVIL — Toggle con classList
  // ══════════════════════════════════════════
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileVipBtn = document.getElementById('mobileVipBtn');
  let mobileMenuOpen = false;

  function openMobileMenu() {
    mobileMenuOpen = true;
    mobileToggle.classList.add('open');
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
    mobileToggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  mobileToggle.addEventListener('click', () => {
    if (mobileMenuOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  // Cerrar al hacer click en un link del menú móvil
  mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Botón VIP en el menú móvil → abrir modal
  if (mobileVipBtn) {
    mobileVipBtn.addEventListener('click', () => {
      closeMobileMenu();
      openVipModal();
    });
  }

  // Cerrar menú móvil al hacer click fuera
  document.addEventListener('click', (e) => {
    if (mobileMenuOpen &&
        !mobileMenu.contains(e.target) &&
        !mobileToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });


  // ══════════════════════════════════════════
  // 7. SCROLL SUAVE — Nav Links
  // ══════════════════════════════════════════
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offsetTop = target.offsetTop - 72;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }

      // Cerrar menú móvil si está abierto
      if (mobileMenuOpen) {
        closeMobileMenu();
      }
    });
  });

  // ══════════════════════════════════════════
  // 8. ACTIVE NAV LINK — Detectar sección visible
  // ══════════════════════════════════════════
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(section => sectionObserver.observe(section));

  // ══════════════════════════════════════════
  // 9. TECLADO — ESC para cerrar modales
  // ══════════════════════════════════════════
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCart();
      closeVipModal();
      closeMobileMenu();
    }
  });

  // ── Inicialización ──
  cart.render();

  // ══════════════════════════════════════════
  // 10. FILTRO DE PRODUCTOS POR CATEGORÍA
  // ══════════════════════════════════════════
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card[data-filter-category]');
  const productsGrid = document.getElementById('productsGrid');

  // Mensaje de sin resultados
  let noResultsMsg = null;

  function filterProducts(category) {
    // Limpiar mensaje anterior
    if (noResultsMsg) { noResultsMsg.remove(); noResultsMsg = null; }

    let visible = 0;

    productCards.forEach(card => {
      const cardCat = card.dataset.filterCategory;
      const match = category === 'all' || cardCat === category;

      if (match) {
        // Mostrar: primero quitar display:none, luego animar
        card.style.display = '';
        requestAnimationFrame(() => {
          card.classList.remove('hidden');
        });
        visible++;
      } else {
        // Ocultar: animar primero, luego display:none
        card.classList.add('hidden');
        card.addEventListener('transitionend', () => {
          if (card.classList.contains('hidden')) {
            card.style.display = 'none';
          }
        }, { once: true });
      }
    });

    // Sin resultados
    if (visible === 0) {
      noResultsMsg = document.createElement('div');
      noResultsMsg.className = 'no-results-msg';
      noResultsMsg.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/>
        </svg>
        <p>No hay productos en esta categoría aún.<br><span>Contáctanos para solicitar disponibilidad.</span></p>
      `;
      productsGrid.appendChild(noResultsMsg);
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Actualizar botón activo
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      filterProducts(btn.dataset.filter);
    });
  });

  // También activar filtro desde las categorías del hero
  document.querySelectorAll('.category-card[data-category]').forEach(card => {
    card.addEventListener('click', () => {
      const cat = card.dataset.category;
      const matchBtn = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
      if (matchBtn) matchBtn.click();
      // Scroll a la sección productos
      const prodSection = document.getElementById('productos');
      if (prodSection) {
        window.scrollTo({ top: prodSection.offsetTop - 72, behavior: 'smooth' });
      }
    });
  });

  console.log('⚡ EliteSupply — Sistema iniciado correctamente');

})();
