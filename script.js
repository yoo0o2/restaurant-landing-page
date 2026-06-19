/* ═══════════════════════════════════════════════════════
   ROYAL FEAST · JavaScript
   Scroll animations · Parallax · Counter · Carousel · Lightbox
═══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ─── NAVBAR ──────────────────────────────────────── */
  const navbar   = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ─── HERO PARALLAX ───────────────────────────────── */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.2) {
        heroBg.style.transform = `scale(1.08) translateY(${y * 0.25}px)`;
      }
    }, { passive: true });
  }

  /* ─── HERO PARTICLES ──────────────────────────────── */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const count = 24;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      const size = Math.random() * 3 + 1;
      const x    = Math.random() * 100;
      const delay = Math.random() * 8;
      const dur   = Math.random() * 6 + 6;
      p.style.cssText = `
        position:absolute;
        left:${x}%;
        bottom:-10px;
        width:${size}px; height:${size}px;
        background:rgba(201,168,76,${Math.random() * 0.5 + 0.1});
        border-radius:50%;
        animation:floatParticle ${dur}s ${delay}s infinite ease-in-out;
        pointer-events:none;
      `;
      particlesContainer.appendChild(p);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes floatParticle {
        0%   { transform: translateY(0) scale(1); opacity: 0; }
        10%  { opacity: 1; }
        90%  { opacity: 0.6; }
        100% { transform: translateY(-${window.innerHeight + 100}px) scale(0.4); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ─── SCROLL REVEAL ───────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  // Hero elements reveal immediately
  document.querySelectorAll('.hero .reveal-up').forEach(el => {
    setTimeout(() => el.classList.add('revealed'), 200);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => {
    if (!el.closest('.hero')) revealObserver.observe(el);
  });

  /* ─── STAT COUNTER ────────────────────────────────── */
  const statNums = document.querySelectorAll('.stat-num[data-target]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target   = +el.dataset.target;
    const duration = 2000;
    const step     = 16;
    const steps    = duration / step;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, step);
  }

  /* ─── TESTIMONIAL CAROUSEL ────────────────────────── */
  const track   = document.getElementById('testiTrack');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  const dotsWrap = document.getElementById('testiDots');

  if (track && prevBtn && nextBtn) {
    const cards    = track.querySelectorAll('.testi-card');
    let current    = 0;
    let autoTimer;
    const visible  = () => window.innerWidth <= 768 ? 1 : 2;

    // Create dots
    cards.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap.querySelectorAll('.testi-dot');

    function goTo(idx) {
      const maxIdx = cards.length - visible();
      current = Math.max(0, Math.min(idx, maxIdx));
      const cardWidth = cards[0].offsetWidth + 24; // gap = 24px
      track.style.transform = `translateX(-${current * cardWidth}px)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    prevBtn.addEventListener('click', () => { clearInterval(autoTimer); goTo(current - 1); startAuto(); });
    nextBtn.addEventListener('click', () => { clearInterval(autoTimer); goTo(current + 1); startAuto(); });

    function startAuto() {
      autoTimer = setInterval(() => {
        const next = current + 1 >= cards.length - visible() + 1 ? 0 : current + 1;
        goTo(next);
      }, 5000);
    }
    startAuto();
    window.addEventListener('resize', () => goTo(current));
  }

  /* ─── GALLERY LIGHTBOX ────────────────────────────── */
  const lightbox     = document.getElementById('lightbox');
  const lightboxImg  = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.dataset.src || item.querySelector('img').src;
      const alt = item.querySelector('img').alt;
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lightboxImg.src = ''; }, 400);
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  /* ─── RESERVATION FORM ────────────────────────────── */
  const form        = document.getElementById('reservationForm');
  const formSuccess = document.getElementById('formSuccess');
  const dateInput   = document.getElementById('date');

  // Set min date to today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Processing…';
      btn.disabled = true;

      // Simulate async submission
      setTimeout(() => {
        form.style.display = 'none';
        formSuccess.classList.add('visible');
      }, 1400);
    });

    // Input focus glow
    form.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('focus', () => {
        input.parentElement.style.setProperty('--focus', '1');
      });
      input.addEventListener('blur', () => {
        input.parentElement.style.setProperty('--focus', '0');
      });
    });
  }

  /* ─── SMOOTH ACTIVE NAV ───────────────────────────── */
  const sections  = document.querySelectorAll('section[id]');
  const allLinks  = document.querySelectorAll('.nav-links a');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        allLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(sec => sectionObserver.observe(sec));

  /* ─── DISH CARD TILT ──────────────────────────────── */
  document.querySelectorAll('.dish-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect  = card.getBoundingClientRect();
      const x     = (e.clientX - rect.left) / rect.width  - 0.5;
      const y     = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `scale(1.02) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ─── WHY CARD GLOW TRACE ─────────────────────────── */
  document.querySelectorAll('.why-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(139,0,0,0.22) 0%, rgba(14,10,8,0.75) 60%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  console.log('%c♛ Royal Feast · Chennai', 'font-family:serif;font-size:18px;color:#C9A84C;');
  console.log('%cHandcrafted with care.', 'font-size:12px;color:#888;');
})();
