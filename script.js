// ============================================================
//  UNITED CASHEW — Main Script
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ==================== NAVBAR SCROLL ====================
  const mainNav = document.getElementById('mainNav');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      mainNav.classList.add('scrolled');
    } else {
      mainNav.classList.remove('scrolled');
    }
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==================== ACTIVE NAV LINK ====================
  const navLinks = document.querySelectorAll('.uc-navbar .nav-link');
  const sections = document.querySelectorAll('section[id]');

  const observerNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.uc-navbar .nav-link[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observerNav.observe(s));

  // ==================== SCROLL REVEAL ====================
  const reveals = document.querySelectorAll('.reveal');
  const observerReveal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observerReveal.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observerReveal.observe(el));

  // Add reveal class to key sections dynamically
  const revealTargets = document.querySelectorAll(
    '.product-card, .why-card, .contact-card, .about-text, .ah-item'
  );
  revealTargets.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    observerReveal.observe(el);
  });

  // ==================== GRADE BADGE CLICK (hero) ====================
  const gradeBadges = document.querySelectorAll('.grade-badge');
  gradeBadges.forEach(badge => {
    badge.addEventListener('click', () => {
      gradeBadges.forEach(b => b.classList.remove('active'));
      badge.classList.add('active');
      // Pre-fill quote grade
      const gradeText = badge.textContent.trim().split('\n')[0].trim();
      const gradeSelect = document.getElementById('productGrade');
      if (gradeSelect) {
        for (const opt of gradeSelect.options) {
          if (opt.value.startsWith(gradeText)) {
            gradeSelect.value = opt.value;
            break;
          }
        }
      }
    });
  });

  // ==================== PRODUCT CARD QUOTE PRE-FILL ====================
  document.querySelectorAll('.product-card .uc-btn-green').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = btn.closest('.product-card');
      const grade = card.getAttribute('data-grade');
      const gradeSelect = document.getElementById('productGrade');
      if (gradeSelect && grade) {
        for (const opt of gradeSelect.options) {
          if (opt.value === grade) {
            gradeSelect.value = opt.value;
            break;
          }
        }
      }
    });
  });

  // ==================== QUOTE FORM ====================
  const quoteForm = document.getElementById('quoteForm');
  const quoteSuccess = document.getElementById('quoteSuccess');

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();

      quoteForm.classList.add('was-validated');

      const qty = parseInt(document.getElementById('quantity').value);
      const qtyInput = document.getElementById('quantity');
      if (qty < 100) {
        qtyInput.setCustomValidity('Minimum order is 100 kg.');
      } else {
        qtyInput.setCustomValidity('');
      }

      if (quoteForm.checkValidity()) {
        // Simulate submission
        const submitBtn = document.getElementById('submitQuote');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Submitting...';

        setTimeout(() => {
          quoteForm.classList.add('d-none');
          quoteSuccess.classList.remove('d-none');
          quoteSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 1400);
      }
    });

    // Live quantity validation
    document.getElementById('quantity').addEventListener('input', function () {
      if (parseInt(this.value) < 100) {
        this.setCustomValidity('Minimum order is 100 kg.');
      } else {
        this.setCustomValidity('');
      }
    });
  }

  // ==================== CONTACT FORM ====================
  const contactForm = document.getElementById('contactForm');
  const contactSuccess = document.getElementById('contactSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();
      contactForm.classList.add('was-validated');

      if (contactForm.checkValidity()) {
        const btn = contactForm.querySelector('button[type="submit"]');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

        setTimeout(() => {
          contactForm.reset();
          contactForm.classList.remove('was-validated');
          btn.disabled = false;
          btn.innerHTML = '<i class="bi bi-send me-2"></i>Send Message';
          contactSuccess.classList.remove('d-none');
          setTimeout(() => contactSuccess.classList.add('d-none'), 6000);
        }, 1200);
      }
    });
  }

  // ==================== ORDER TRACKING ====================
  // Demo order data
  const demoOrders = {
    'UC-2024-00101': {
      ref: 'UC-2024-00101',
      grade: 'W320 Standard Grade',
      qty: '500 kg',
      buyer: 'Metro Foods Ltd',
      status: 'delivered',
      statusLabel: 'Delivered',
      steps: [
        { label: 'Order Confirmed', date: '12 Nov 2024', done: true },
        { label: 'Processing & Grading', date: '14 Nov 2024', done: true },
        { label: 'Dispatched from India', date: '18 Nov 2024', done: true },
        { label: 'Arrived UK Port', date: '02 Dec 2024', done: true },
        { label: 'Delivered to Warehouse', date: '05 Dec 2024', done: true },
      ]
    },
    'UC-2024-00147': {
      ref: 'UC-2024-00147',
      grade: 'W240 Premium Grade',
      qty: '250 kg',
      buyer: 'Spice World Wholesale',
      status: 'shipped',
      statusLabel: 'In Transit',
      steps: [
        { label: 'Order Confirmed', date: '28 Nov 2024', done: true },
        { label: 'Processing & Grading', date: '30 Nov 2024', done: true },
        { label: 'Dispatched from India', date: '04 Dec 2024', done: true },
        { label: 'Arrived UK Port', date: 'Expected 18 Dec 2024', done: false, active: true },
        { label: 'Delivered to Warehouse', date: 'Estimated 20 Dec 2024', done: false },
      ]
    },
    'UC-2024-00162': {
      ref: 'UC-2024-00162',
      grade: 'W180 Jumbo Grade',
      qty: '100 kg',
      buyer: 'Premium Nut Co.',
      status: 'processing',
      statusLabel: 'Processing',
      steps: [
        { label: 'Order Confirmed', date: '05 Dec 2024', done: true },
        { label: 'Processing & Grading', date: 'In Progress', done: false, active: true },
        { label: 'Dispatched from India', date: 'Pending', done: false },
        { label: 'Arrived UK Port', date: 'Pending', done: false },
        { label: 'Delivered to Warehouse', date: 'Pending', done: false },
      ]
    }
  };

  const trackBtn = document.getElementById('trackBtn');
  const trackingInput = document.getElementById('trackingInput');
  const trackingResult = document.getElementById('trackingResult');

  function runTracking() {
    const ref = trackingInput.value.trim().toUpperCase();
    if (!ref) {
      trackingInput.focus();
      return;
    }

    trackBtn.disabled = true;
    trackBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-1"></span>';

    setTimeout(() => {
      trackBtn.disabled = false;
      trackBtn.innerHTML = 'Track';
      trackingResult.classList.remove('d-none');

      const order = demoOrders[ref];
      if (!order) {
        trackingResult.innerHTML = `
          <div class="d-flex align-items-center gap-3 mb-2">
            <span class="tracking-status-badge status-not-found">
              <i class="bi bi-x-circle-fill"></i> Not Found
            </span>
          </div>
          <p class="mb-0 text-muted" style="font-size:.88rem;">No order found for reference <strong>${ref}</strong>. Please check the reference in your confirmation email, or <a href="#contact" class="text-success fw-semibold">contact our team</a>.</p>
        `;
        return;
      }

      const statusClass = {
        delivered: 'status-delivered',
        shipped: 'status-shipped',
        processing: 'status-processing'
      }[order.status];

      const stepsHtml = order.steps.map(step => `
        <div class="track-step">
          <div class="track-dot ${step.done ? 'done' : step.active ? 'active' : 'pending'}">
            <i class="bi bi-${step.done ? 'check' : step.active ? 'arrow-right' : 'circle'}"></i>
          </div>
          <div class="track-info">
            <strong>${step.label}</strong>
            <span>${step.date}</span>
          </div>
        </div>
      `).join('');

      trackingResult.innerHTML = `
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <div>
            <div style="font-size:.78rem;color:var(--grey-mid);text-transform:uppercase;letter-spacing:.06em;font-weight:600;">Order Reference</div>
            <div style="font-size:1.1rem;font-weight:700;color:var(--green-deep);">${order.ref}</div>
          </div>
          <span class="tracking-status-badge ${statusClass}">
            <i class="bi bi-circle-fill" style="font-size:.5rem;"></i> ${order.statusLabel}
          </span>
        </div>
        <div class="row g-2 mb-3" style="font-size:.85rem;">
          <div class="col-6"><span style="color:var(--grey-mid);">Product:</span><br><strong>${order.grade}</strong></div>
          <div class="col-6"><span style="color:var(--grey-mid);">Quantity:</span><br><strong>${order.qty}</strong></div>
        </div>
        <div class="track-timeline">${stepsHtml}</div>
        <p class="mb-0 mt-3" style="font-size:.78rem;color:var(--grey-mid);">For queries about this order, contact us quoting your reference number.</p>
      `;
    }, 900);
  }

  if (trackBtn) trackBtn.addEventListener('click', runTracking);
  if (trackingInput) {
    trackingInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') runTracking();
    });
  }

  // ==================== SMOOTH SCROLL for anchor links ====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
        // Close mobile nav if open
        const navCollapse = document.getElementById('navMenu');
        if (navCollapse && navCollapse.classList.contains('show')) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapse);
          bsCollapse.hide();
        }
      }
    });
  });

  // ==================== HERO FADE IN ====================
  const heroElements = document.querySelectorAll('.hero-eyebrow, .hero-title, .hero-sub, .hero-actions, .hero-stats');
  heroElements.forEach((el, i) => {
    el.classList.add('animate-fadeup');
    el.style.animationDelay = `${0.1 + i * 0.12}s`;
  });

});
