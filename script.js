(function () {
  'use strict';

  // ── Sticky nav scroll state ──
  const nav = document.getElementById('nav');
  const hero = document.querySelector('.hero');
  let heroBottom = 0;
  function updateHeroBottom() { heroBottom = hero.offsetTop + hero.offsetHeight - 64; }
  updateHeroBottom();
  window.addEventListener('resize', updateHeroBottom);

  function onScroll() {
    nav.classList.toggle('nav--solid', window.scrollY > 40);
    // Mobile sticky CTA
    const cta = document.querySelector('.mobile-cta');
    if (cta) cta.classList.toggle('visible', window.scrollY > heroBottom);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Hamburger ──
  const hamburger = document.getElementById('hamburger');
  const navMobile = document.getElementById('navMobile');
  hamburger.addEventListener('click', function () {
    const open = hamburger.classList.toggle('nav__hamburger--open');
    navMobile.classList.toggle('nav__mobile--open', open);
    hamburger.setAttribute('aria-expanded', open);
  });
  navMobile.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      hamburger.classList.remove('nav__hamburger--open');
      navMobile.classList.remove('nav__mobile--open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // ── Product tour tabs ──
  var tabBtns = document.querySelectorAll('.tabs__btn');
  var tabPanels = document.querySelectorAll('.tabs__panel');
  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.dataset.tab;
      tabBtns.forEach(function (b) { b.classList.remove('tabs__btn--active'); });
      tabPanels.forEach(function (p) { p.classList.remove('tabs__panel--active'); });
      btn.classList.add('tabs__btn--active');
      document.querySelector('[data-panel="' + target + '"]').classList.add('tabs__panel--active');
    });
  });

  // ── Pricing toggle ──
  var toggleBtns = document.querySelectorAll('.toggle__btn');
  var amounts = document.querySelectorAll('.plan__amount');
  toggleBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var period = btn.dataset.period;
      toggleBtns.forEach(function (b) { b.classList.remove('toggle__btn--active'); });
      btn.classList.add('toggle__btn--active');
      amounts.forEach(function (el) {
        var val = el.dataset[period];
        if (val) el.textContent = val;
      });
    });
  });

  // ── FAQ accordion (one at a time) ──
  var faqItems = document.querySelectorAll('.faq__item');
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (item.open) {
        faqItems.forEach(function (other) {
          if (other !== item) other.removeAttribute('open');
        });
      }
    });
  });

  // ── Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ── Reveal animation on scroll ──
  var revealEls = document.querySelectorAll(
    '.feature, .testimonial, .plan, .addon, .metric, .faq__item, .tabs__bar, .logobar__logos'
  );
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .5s ease, transform .5s ease';
    observer.observe(el);
  });
  // CSS class
  var style = document.createElement('style');
  style.textContent = '.revealed { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);
})();
