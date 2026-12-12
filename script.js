// Cascus! Learning Centre — small progressive-enhancement layer.
(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');

  const closeMenu = () => {
    nav?.classList.remove('is-open');
    nav?.style.removeProperty('transform');
    document.body.classList.remove('menu-open');
    menuButton?.setAttribute('aria-expanded', 'false');
  };

  menuButton?.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    document.body.classList.toggle('menu-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

  // Match native mobile navigation behavior: Escape and light-dismiss close the drawer.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav?.classList.contains('is-open')) {
      closeMenu();
      menuButton?.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!nav?.classList.contains('is-open')) return;
    if (!nav.contains(event.target) && !menuButton?.contains(event.target)) {
      closeMenu();
    }
  });

  // Allow a native-feeling right swipe to dismiss the mobile drawer.
  let swipeStartX = 0;
  let swipeStartY = 0;
  let swipeDeltaX = 0;
  nav?.addEventListener('pointerdown', (event) => {
    if (window.matchMedia('(min-width: 801px)').matches || !nav.classList.contains('is-open')) return;
    swipeStartX = event.clientX;
    swipeStartY = event.clientY;
    swipeDeltaX = 0;
    nav.setPointerCapture?.(event.pointerId);
    nav.style.transition = 'none';
  });
  nav?.addEventListener('pointermove', (event) => {
    if (!swipeStartX || !nav.classList.contains('is-open')) return;
    const deltaY = event.clientY - swipeStartY;
    swipeDeltaX = event.clientX - swipeStartX;
    if (swipeDeltaX > 0 && Math.abs(swipeDeltaX) > Math.abs(deltaY)) {
      event.preventDefault();
      nav.style.transform = `translateX(${Math.min(swipeDeltaX, nav.offsetWidth)}px)`;
    }
  });
  const finishSwipe = () => {
    if (!swipeStartX) return;
    nav.style.transition = '';
    if (swipeDeltaX > Math.min(120, nav.offsetWidth * 0.28)) closeMenu();
    else nav.style.removeProperty('transform');
    swipeStartX = 0;
    swipeDeltaX = 0;
  };
  nav?.addEventListener('pointerup', finishSwipe);
  nav?.addEventListener('pointercancel', finishSwipe);

  // Keep scroll reveals visible and reliable in browsers without scroll-driven CSS.
  const motionAllowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scrollTimelineSupported = window.CSS?.supports('animation-timeline: view()') && window.CSS?.supports('animation-range: entry 0% cover 40%');
  if (motionAllowed && !scrollTimelineSupported && 'IntersectionObserver' in window) {
    document.body.classList.add('scroll-fallback');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
  }

  // Native exclusive details support is progressively enhanced with a small fallback.
  if (window.HTMLDetailsElement && !Object.hasOwn(HTMLDetailsElement.prototype, 'name')) {
    document.addEventListener('toggle', (event) => {
      const details = event.target;
      if (!(details instanceof HTMLDetailsElement) || !details.open || !details.name) return;
      document.querySelectorAll(`details[name="${CSS.escape(details.name)}"]`).forEach((other) => {
        if (other !== details) other.open = false;
      });
    }, { capture: true });
  }

  // Keep the number in one place. Replace with the owner-approved WhatsApp number
  // in international format, without +, spaces, or dashes (example: 628123456789).
  const whatsappNumber = '';
  const message = 'Hello Cascus! Learning Centre. I would like to ask about the English tutoring program for my child. Could you share information about the available classes, schedules, and tuition fees?';
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : `https://wa.me/?text=${encodeURIComponent(message)}`;

  document.querySelectorAll('[data-whatsapp-link]').forEach((link) => {
    link.setAttribute('href', whatsappUrl);
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
