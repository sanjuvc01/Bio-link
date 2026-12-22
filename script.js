(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
      menu.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll('.section, .racing, .outro');
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealTargets.forEach(section => section.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.06 });
    revealTargets.forEach(section => observer.observe(section));
  }
  // Hero portrait: colour only while the pointer is over the image; return to B&W on exit.
  const heroImage = document.querySelector('.hero-image');
  const finePointerForHero = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (heroImage && finePointerForHero && !reduceMotion) {
    heroImage.addEventListener('pointerenter', () => heroImage.classList.add('is-color'));
    heroImage.addEventListener('pointerleave', () => heroImage.classList.remove('is-color'));
  }

  // Recreate the original V1 pointer-following spotlight on cards (mouse/trackpad only).
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('.movie-card, .social-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }, { passive: true });
    });
  }

  // Keep the F1 photograph resilient if the original Wikimedia file is unavailable.
  const maxPhoto = document.querySelector('.race-photo');
  if (maxPhoto) {
    maxPhoto.addEventListener('error', () => {
      if (!maxPhoto.dataset.fallbackUsed) {
        maxPhoto.dataset.fallbackUsed = 'true';
        maxPhoto.src = 'https://upload.wikimedia.org/wikipedia/commons/8/85/2026_Chinese_GP_-_Red_Bull_-_Max_Verstappen_-_Sprint_Qualifying.jpg';
      }
    });
  }

})();
