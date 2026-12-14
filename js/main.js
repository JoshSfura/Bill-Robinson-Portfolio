/* =============================================================
   Bill Robinson — Portfolio
   main.js — navigation, scroll behaviour, reveals, placeholders
   Vanilla JS, no dependencies.
   ============================================================= */

(function () {
  'use strict';

  /* -----------------------------------------------------------
     1. MOBILE NAVIGATION
     ----------------------------------------------------------- */
  const nav       = document.getElementById('nav');
  const toggle    = document.getElementById('navToggle');
  const menu      = document.getElementById('navMenu');
  const navLinks  = Array.from(document.querySelectorAll('.nav__link'));

  function closeMenu() {
    if (!menu || !toggle) return;
    menu.classList.remove('is-open');
    toggle.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      const open = menu.classList.toggle('is-open');
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    });

    // Close when a link is chosen
    navLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!menu.classList.contains('is-open')) return;
      if (!menu.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });

    // Close on resize past the breakpoint
    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }


  /* -----------------------------------------------------------
     2. STICKY NAV STATE
     ----------------------------------------------------------- */
  function onScroll() {
    if (!nav) return;
    if (window.scrollY > 24) {
      nav.classList.add('is-stuck');
    } else {
      nav.classList.remove('is-stuck');
    }
    highlightNav();
  }

  window.addEventListener('scroll', onScroll, { passive: true });


  /* -----------------------------------------------------------
     3. ACTIVE SECTION HIGHLIGHT
     ----------------------------------------------------------- */
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function highlightNav() {
    if (!sections.length) return;
    const y = window.scrollY + window.innerHeight * 0.32;
    let currentId = sections[0].id;

    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= y) currentId = sections[i].id;
    }

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href') || '';
      link.classList.toggle('is-active', href === '#' + currentId);
    });
  }


  /* -----------------------------------------------------------
     4. SCROLL REVEAL
     ----------------------------------------------------------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    // No observer support — show everything immediately
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }


  /* -----------------------------------------------------------
     5. SMOOTH SCROLL FOR ANCHORS
     (native scroll-behavior handles most; this covers older
      browsers and keeps the offset right)
     ----------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      const navH = nav ? nav.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - navH + 1;

      window.scrollTo({
        top: top,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });

      if (history.replaceState) history.replaceState(null, '', id);
    });
  });

  function prefersReducedMotion() {
    return window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }


  /* -----------------------------------------------------------
     6. IMAGE FALLBACKS
     Any image that fails to load gets a labelled placeholder
     instead of a broken-image icon, so the layout stays intact
     while the real photos are being added to the repo.
     ----------------------------------------------------------- */
  function gracefulImage(img) {
    function markMissing() {
      img.classList.add('is-missing');
      const figure = img.closest('figure');
      if (figure) figure.classList.add('is-missing');
      const host = img.closest('.headshot, .project__media');
      if (host) host.classList.add('is-missing');
    }
    function markPresent() {
      img.classList.remove('is-missing');
    }

    if (img.complete) {
      if (img.naturalWidth === 0) markMissing(); else markPresent();
    } else {
      img.addEventListener('error', markMissing);
      img.addEventListener('load', markPresent);
    }
  }

  document.querySelectorAll('img').forEach(gracefulImage);


  /* -----------------------------------------------------------
     7. FOOTER YEAR
     ----------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());


  /* -----------------------------------------------------------
     8. INIT
     ----------------------------------------------------------- */
  onScroll();
  window.addEventListener('load', onScroll);

})();
