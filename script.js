/* =============================================
   BEADED BY ARI — script.js
============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // 1. NAVBAR — shrink on scroll
  // ============================================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ============================================
  // 2. HAMBURGER MENU
  // ============================================
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ============================================
  // 3. FLOATING BEADS (Hero background)
  // ============================================
  const floatingBeadsContainer = document.getElementById('floatingBeads');
  const beadColors = [
    '#C9A84C', '#F2C4CE', '#ffffff22', '#E2C06A',
    '#9b59b6', '#e74c3c', '#3498db', '#C9A84C'
  ];

  function createFloatingBead() {
    const bead = document.createElement('div');
    bead.classList.add('floating-bead');

    const size = Math.random() * 10 + 6;
    const left = Math.random() * 100;
    const duration = Math.random() * 12 + 10;
    const delay = Math.random() * 8;
    const color = beadColors[Math.floor(Math.random() * beadColors.length)];

    bead.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${left}%;
      bottom: -20px;
      background: ${color};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
      box-shadow: 0 0 ${size * 1.5}px ${color}55;
    `;

    floatingBeadsContainer.appendChild(bead);

    setTimeout(() => bead.remove(), (duration + delay) * 1000 + 500);
  }

  // Spawn beads continuously
  let beadInterval = setInterval(createFloatingBead, 600);
  // Initial burst
  for (let i = 0; i < 12; i++) createFloatingBead();

  // ============================================
  // 4. BEAD STRAND DIVIDERS
  // ============================================
  const strandColors = ['#C9A84C', '#F2C4CE', '#E2C06A', '#ffffff44', '#C9A84C', '#9b59b6', '#e74c3c'];

  function buildBeadStrand(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Build enough beads to fill 2x viewport width for seamless loop
    const totalBeads = Math.ceil((window.innerWidth * 2) / 18) + 10;
    let html = '';

    for (let i = 0; i < totalBeads; i++) {
      const color = strandColors[i % strandColors.length];
      const size = Math.random() > 0.8 ? 16 : 12;
      html += `<div class="bead-dot" style="width:${size}px;height:${size}px;background:${color};box-shadow:0 0 6px ${color}66;"></div>`;
    }

    // Duplicate for seamless loop
    container.innerHTML = html + html;
  }

  buildBeadStrand('beadStrand1');
  buildBeadStrand('beadStrand2');
  buildBeadStrand('beadStrand3');

  // ============================================
  // 5. SCROLL ANIMATIONS (Intersection Observer)
  // ============================================
  const animateEls = document.querySelectorAll('[data-animate], .shop-card, .testimonial-card, .faq-item, .about-img-wrap, .about-text, .contact-box');

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const delay = el.dataset.delay || 0;

        setTimeout(() => {
          el.classList.add('animated');
        }, parseInt(delay));

        observer.unobserve(el);
      }
    });
  }, observerOptions);

  animateEls.forEach(el => observer.observe(el));

  // ============================================
  // 6. FAQ ACCORDION
  // ============================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all
      faqItems.forEach(i => i.classList.remove('open'));

      // Open clicked if it was closed
      if (!isOpen) item.classList.add('open');
    });
  });

  // ============================================
  // 7. SMOOTH ACTIVE NAV HIGHLIGHT
  // ============================================
  const sections = document.querySelectorAll('section[id]');
  const navLinksAll = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinksAll.forEach(link => {
          link.style.color = link.getAttribute('href') === `#${id}` ? 'var(--ivory)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  // ============================================
  // 8. HERO TITLE — character reveal
  // ============================================
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.style.opacity = '0';
    heroTitle.style.transform = 'translateY(20px)';
    heroTitle.style.transition = 'opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroTitle.style.opacity = '1';
        heroTitle.style.transform = 'translateY(0)';
      });
    });
  }

  // Hero eyebrow and subtitle staggered reveal
  const heroEyebrow = document.querySelector('.hero-eyebrow');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroBtns = document.querySelector('.hero-btns');

  [heroEyebrow, heroSubtitle, heroBtns].forEach((el, i) => {
    if (!el) return;
    el.style.opacity = '0';
    el.style.transform = 'translateY(15px)';
    el.style.transition = `opacity 0.7s ease ${0.2 + i * 0.15}s, transform 0.7s ease ${0.2 + i * 0.15}s`;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  });

  // ============================================
  // 9. GALLERY — lightbox-style hover zoom hint
  // ============================================
  const galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.zIndex = '2';
    });
    item.addEventListener('mouseleave', () => {
      item.style.zIndex = '';
    });
  });

});
