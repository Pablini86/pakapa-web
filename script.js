// Compartido por todas las páginas. Sin código en línea: lo exige la política de seguridad (vercel.json).
(() => {
  const $ = (s) => document.querySelector(s);
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  // Contenido con fecha: data-hasta se oculta al llegar la fecha; data-desde aparece.
  const now = Date.now();
  document.querySelectorAll('[data-hasta]').forEach((el) => { if (now >= Date.parse(el.dataset.hasta)) el.hidden = true; });
  document.querySelectorAll('[data-desde]').forEach((el) => { if (now >= Date.parse(el.dataset.desde)) el.hidden = false; });

  const header = $('#header');
  if (header && !header.classList.contains('scrolled')) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const toggle = $('#navToggle'), nav = $('#mobileNav');
  if (toggle && nav) {
    const setNav = (open) => {
      nav.classList.toggle('open', open);
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });
  }

  const insc = $('#inscripcion'), abrir = $('#abrirInscripcion');
  if (insc && insc.showModal) {
    const open = () => { if (!insc.open) insc.showModal(); };
    abrir.addEventListener('click', (e) => { e.preventDefault(); open(); });
    insc.querySelector('.insc__close').addEventListener('click', () => insc.close());
    insc.addEventListener('click', (e) => { if (e.target === insc) insc.close(); });
    const fromHash = () => { if (location.hash === '#inscripcion') open(); };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }
})();
