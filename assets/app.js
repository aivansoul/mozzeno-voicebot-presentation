/* Dossier Mozzeno — interactions. Zéro dépendance. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Reveal au scroll --- */
  var revealed = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealed.forEach(function (el) { io.observe(el); });
    /* filet de sécurité : rien ne doit rester invisible (impression, captures, IO capricieux) */
    setTimeout(function () {
      revealed.forEach(function (el) { el.classList.add('in'); });
    }, 1800);
  } else {
    revealed.forEach(function (el) { el.classList.add('in'); });
  }

  /* --- Compteurs animés : <span class="count" data-to="87" data-suffix=" %"> --- */
  function animateCount(el) {
    var to = parseFloat(el.dataset.to);
    var suffix = el.dataset.suffix || '';
    var prefix = el.dataset.prefix || '';
    var decimals = (el.dataset.to.split('.')[1] || '').length;
    var dur = 900, t0 = null;
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + (to * eased).toFixed(decimals).replace('.', ',') + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var counts = document.querySelectorAll('.count');
  if ('IntersectionObserver' in window && !reduced) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCount(e.target); io2.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counts.forEach(function (el) { io2.observe(el); });
  } else {
    counts.forEach(function (el) {
      el.textContent = (el.dataset.prefix || '') + el.dataset.to.replace('.', ',') + (el.dataset.suffix || '');
    });
  }

  /* --- Onglets architecture : .arch button[data-panel] + #panneaux --- */
  var archBtns = document.querySelectorAll('.arch button');
  var panels = document.querySelectorAll('.arch-panel [data-brick]');
  archBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      archBtns.forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
      panels.forEach(function (p) { p.hidden = p.dataset.brick !== btn.dataset.panel; });
    });
  });

  /* --- Navigation clavier ← → entre pages --- */
  var prev = document.querySelector('.console .prev');
  var next = document.querySelector('.console .next');
  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowLeft' && prev) location.href = prev.getAttribute('href');
    if (e.key === 'ArrowRight' && next) location.href = next.getAttribute('href');
  });
})();
