'use strict';

jQuery(function ($) {
  const desktop = matchMedia('(min-width: 1140px) and (hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const face = document.getElementById('face');
  const menu = $('.icon-nav');
  const nav = $('#primary-nav');

  function setMenu(open) {
    menu.toggleClass('active', open).attr('aria-expanded', String(open));
    nav.stop(true, true).slideToggle(reducedMotion.matches ? 0 : 180);
  }

  menu.on('click', function () {
    setMenu(menu.attr('aria-expanded') !== 'true');
  });

  $(document).on('keydown', function (event) {
    if (event.key === 'Escape' && menu.attr('aria-expanded') === 'true') {
      setMenu(false);
      menu.trigger('focus');
    }
  });

  window.addEventListener('resize', function () {
    if (!menu.is(':visible')) {
      nav.stop(true, true).css('display', '');
      menu.removeClass('active').attr('aria-expanded', 'false');
    }
  });

  $('a').filter(function () {
    return this.hash === '#top' && this.pathname === location.pathname;
  }).on('click', function (event) {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
  });

  $(document).on('click', '[data-original-contact]', function () {
    location.href = this.dataset.originalContact;
  });

  $('.wpcf7-form').on('submit', function (event) {
    event.preventDefault();
    const contact = this.querySelector('[data-original-contact]');
    if (contact) location.href = contact.dataset.originalContact;
  });

  if (!face) return;

  const hero = face.closest('section');
  const designer = document.getElementById('designer-img');
  const coder = document.getElementById('coder-img');
  const designerBg = document.getElementById('designer-bg');
  const coderBg = document.getElementById('coder-bg');
  const designerText = document.getElementById('designer-desc');
  const coderText = document.getElementById('coder-desc');
  let position = 0;
  let target = 0;
  let frame = 0;

  function draw() {
    const halfPortrait = 420;
    const paintWidth = halfPortrait * (1 + position);
    designer.style.width = paintWidth + 'px';
    coder.style.width = 2 * halfPortrait - paintWidth + 'px';
    designerBg.style.left = 100 + position * 15 + 'px';
    coderBg.style.right = 100 - position * 15 + 'px';
    designerBg.style.opacity = 1 + Math.min(0, position);
    coderBg.style.opacity = 1 - Math.max(0, position);
    designerText.style.opacity = Math.max(0.12, Number(designerBg.style.opacity));
    coderText.style.opacity = Math.max(0.12, Number(coderBg.style.opacity));
  }

  function tick() {
    frame = 0;
    position += (target - position) * 0.19;
    if (Math.abs(target - position) < 0.003) position = target;
    draw();
    if (position !== target) frame = requestAnimationFrame(tick);
  }

  function moveTo(next) {
    target = next;
    if (!frame) frame = requestAnimationFrame(tick);
  }

  hero.addEventListener('pointermove', function (event) {
    if (!desktop.matches || reducedMotion.matches || event.pointerType !== 'mouse') return;
    const bounds = hero.getBoundingClientRect();
    const edge = 16;
    const progress = (event.clientX - bounds.left - edge) / (bounds.width - 2 * edge);
    moveTo(Math.max(-1, Math.min(1, 1 - 2 * progress)));
  });

  hero.addEventListener('pointerleave', () => moveTo(0));
  desktop.addEventListener('change', () => moveTo(0));
  reducedMotion.addEventListener('change', () => moveTo(0));
});
