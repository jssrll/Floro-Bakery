/* ============================================================
   FLORO'S BAKERY — script.js
   Nav scroll · Mobile drawer · Scroll reveal · Smooth scroll
   ============================================================ */
(function () {
  'use strict';

  /* ── 1. NAV: dark/light mode on scroll ── */
  const nav = document.getElementById('nav');
  const darkSections = ['hero','enutribun','certification'];

  function updateNav () {
    const scrollY = window.scrollY;

    // Solid when scrolled
    if (scrollY > 10) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }

    // Dark variant when over a dark section
    const atDark = darkSections.some(id => {
      const el = document.getElementById(id);
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top <= 52 && rect.bottom > 52;
    });
    nav.classList.toggle('dark', atDark || scrollY < 100);
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── 2. Mobile burger / drawer ── */
  const burger  = document.getElementById('navBurger');
  const drawer  = document.getElementById('navDrawer');

  function toggleMenu (open) {
    burger.classList.toggle('open', open);
    drawer.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    drawer.setAttribute('aria-hidden', !open);
  }

  burger.addEventListener('click', () => toggleMenu(!burger.classList.contains('open')));

  // Close when any drawer link clicked
  drawer.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => toggleMenu(false))
  );

  // Close on outside click
  document.addEventListener('click', e => {
    if (!nav.contains(e.target)) toggleMenu(false);
  });

  /* ── 3. Smooth anchor scroll (offset by nav height) ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = nav.offsetHeight + 8;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── 4. Scroll-reveal (IntersectionObserver) ── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

  document.querySelectorAll('.anim').forEach(el => revealObs.observe(el));

  /* ── 5. Hero items: trigger immediately on load ── */
  window.addEventListener('load', () => {
    document.querySelectorAll('.s-hero .anim').forEach((el, i) => {
      setTimeout(() => el.classList.add('in'), 120 + i * 110);
    });
  });

  /* ── 6. Active nav link (scrollspy) ── */
  const sections   = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav__links a');

  function scrollspy () {
    const mid = window.scrollY + window.innerHeight * 0.4;
    let current = '';
    sections.forEach(s => { if (s.offsetTop <= mid) current = s.id; });
    navAnchors.forEach(a => {
      const active = a.getAttribute('href') === `#${current}`;
      a.style.opacity = active ? '1' : '';
    });
  }
  window.addEventListener('scroll', scrollspy, { passive: true });
  scrollspy();

  /* ── 7. Counter animation for stat numbers ── */
  function animCount (el, target, suffix, duration) {
    const start = performance.now();
    const update = now => {
      const p = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(ease * target) + suffix;
      if (p < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  const countObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.suffix ?? '';
      if (!isNaN(target)) animCount(el, target, suffix, 1200);
      countObs.unobserve(el);
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.js-count').forEach(el => countObs.observe(el));

  /* ── 8. Product card: subtle scale on hover (already in CSS, JS adds 3D tilt) ── */
  document.querySelectorAll('.p-tile').forEach(tile => {
    tile.addEventListener('mousemove', e => {
      const r = tile.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - 0.5) * 8;
      const y = ((e.clientY - r.top)  / r.height - 0.5) * -8;
      tile.style.transform = `scale(1.015) rotateX(${y}deg) rotateY(${x}deg)`;
      tile.style.transition = 'transform 0.08s ease';
    });
    tile.addEventListener('mouseleave', () => {
      tile.style.transform = '';
      tile.style.transition = 'transform 0.5s ease';
    });
  });

  /* ── 9. Story cards: hover glow border ── */
  document.querySelectorAll('.s-card').forEach(c => {
    c.addEventListener('mouseenter', () => {
      c.style.borderColor = 'rgba(191,136,51,0.35)';
    });
    c.addEventListener('mouseleave', () => {
      c.style.borderColor = '';
    });
  });

})();