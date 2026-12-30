'use strict';

/* ── Utilidades ── */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ================================================================
   1. HEADER STICKY
================================================================ */
(function () {
  const header    = $('#header');
  const backToTop = $('#backToTop');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 80);
    if (y > 400) backToTop.removeAttribute('hidden');
    else         backToTop.setAttribute('hidden', '');
    updateActiveNav();
  }, { passive: true });
})();

/* ================================================================
   2. SCROLLSPY — enlace activo
================================================================ */
function updateActiveNav() {
  const sections = $$('section[id]');
  const links    = $$('.nav__link');
  let current = '';
  sections.forEach(s => { if (s.getBoundingClientRect().top <= 100) current = s.id; });
  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
}

/* ================================================================
   3. MENÚ HAMBURGUESA
================================================================ */
(function () {
  const toggle = $('#navToggle');
  const nav    = $('#nav');
  const links  = $$('.nav__link');

  const open  = () => { nav.classList.add('open'); toggle.classList.add('open'); toggle.setAttribute('aria-expanded','true');  document.body.style.overflow='hidden'; };
  const close = () => { nav.classList.remove('open'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); document.body.style.overflow=''; };

  toggle.addEventListener('click', () => nav.classList.contains('open') ? close() : open());
  links.forEach(l => l.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

/* ================================================================
   4. SMOOTH SCROLL
================================================================ */
$$('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = $(id);
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 80;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset + 1, behavior: 'smooth' });
  });
});

/* ================================================================
   5. BOTÓN VOLVER AL INICIO
================================================================ */
$('#backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ================================================================
   6. ANIMACIONES SCROLL (Intersection Observer)
================================================================ */
(function () {
  const els = $$('[data-animate]');
  els.forEach(el => { el.style.transitionDelay = `${el.dataset.delay || 0}ms`; });

  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

  els.forEach(el => obs.observe(el));
})();

/* ================================================================
   7. FILTROS DE PROYECTOS
================================================================ */
(function () {
  const filters = $$('.projects__filter');
  const cards   = $$('.project-card');

  // Inyectar animación
  const s = document.createElement('style');
  s.textContent = `@keyframes cardIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`;
  document.head.appendChild(s);

  filters.forEach(btn => {
    btn.addEventListener('click', function () {
      filters.forEach(f => { f.classList.remove('active'); f.setAttribute('aria-selected','false'); });
      this.classList.add('active');
      this.setAttribute('aria-selected','true');
      const filter = this.dataset.filter;
      let idx = 0;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !show);
        if (show) {
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animationDelay = `${idx++ * 60}ms`;
          card.style.animation = 'cardIn .4s ease forwards';
        }
      });
    });
  });
})();

/* ================================================================
   8. MODAL DE PROYECTOS
================================================================ */
(function () {
  const modal    = $('#projectModal');
  const backdrop = $('#modalBackdrop');
  const closeBtn = $('#modalClose');
  const catEl    = $('#modalCategory');
  const titleEl  = $('#modalTitle');
  const descEl   = $('#modalDesc');
  const metaEl   = $('#modalMeta');
  const phEl     = $('#modalPlaceholder');

  if (!modal) return;

  function open(btn) {
    catEl.textContent  = btn.dataset.category || '';
    titleEl.textContent= btn.dataset.title    || '';
    descEl.textContent = btn.dataset.desc     || '';
    const loc  = btn.dataset.loc  || '';
    const year = btn.dataset.year || '';
    metaEl.innerHTML =
      `<span><i class="fa-solid fa-location-dot"></i> ${loc}</span>
       <span><i class="fa-solid fa-calendar"></i> ${year}</span>`;
    // Icono del placeholder según categoría del botón padre
    const icon = btn.closest('.project-card').querySelector('.project-card__placeholder i');
    if (icon && phEl) phEl.innerHTML = `<i class="${icon.className}"></i>`;
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => closeBtn.focus(), 50);
  }

  function close() {
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  $$('.project-card__zoom').forEach(btn => btn.addEventListener('click', () => open(btn)));
  closeBtn.addEventListener('click', close);
  backdrop.addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hasAttribute('hidden')) close(); });
})();

/* ================================================================
   9. FORMULARIO DE CONTACTO
================================================================ */
(function () {
  const form    = $('#contactForm');
  if (!form) return;

  const rules = {
    contactName:    { el: $('#nameError'),    fn: v => (!v.trim() ? 'Ingrese su nombre.' : v.trim().length < 3 ? 'Mínimo 3 caracteres.' : null) },
    contactEmail:   { el: $('#emailError'),   fn: v => (!v.trim() ? 'Ingrese su correo.' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Correo no válido.' : null) },
    contactSubject: { el: $('#subjectError'), fn: v => (!v ? 'Seleccione un asunto.' : null) },
    contactMessage: { el: $('#messageError'), fn: v => (!v.trim() ? 'Escriba su mensaje.' : v.trim().length < 15 ? 'Mínimo 15 caracteres.' : null) }
  };

  function validate(id) {
    const inp = $(`#${id}`);
    const r   = rules[id];
    if (!inp || !r) return true;
    const err = r.fn(inp.value);
    r.el.textContent = err || '';
    inp.classList.toggle('error', !!err);
    return !err;
  }

  Object.keys(rules).forEach(id => {
    const inp = $(`#${id}`);
    if (!inp) return;
    inp.addEventListener('blur',  () => validate(id));
    inp.addEventListener('input', () => { if (inp.classList.contains('error')) validate(id); });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const ok = Object.keys(rules).map(validate).every(Boolean);
    if (!ok) { form.querySelector('.error')?.focus(); return; }

    const btn = $('#submitBtn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

    // Conectar con backend real aquí
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Enviar solicitud';
      form.reset();
      const ok = $('#formSuccess');
      ok.removeAttribute('hidden');
      ok.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      setTimeout(() => ok.setAttribute('hidden',''), 6000);
    }, 1500);
  });
})();

/* ================================================================
   10. AÑO EN FOOTER + LOGO FALLBACK
================================================================ */
(function () {
  const y = $('#footerYear');
  if (y) y.textContent = new Date().getFullYear();

  // Fallback tipográfico: si la imagen del logo no carga, mostrar texto
  $$('.header__logo-img').forEach(img => {
    // Si ya falló antes de que JS cargara
    if (!img.complete || img.naturalWidth === 0) {
      img.style.display = 'none';
      const fallback = img.nextElementSibling;
      if (fallback) fallback.style.display = 'flex';
    }
    img.addEventListener('error', function () {
      this.style.display = 'none';
      const fallback = this.nextElementSibling;
      if (fallback) fallback.style.display = 'flex';
    });
  });

  $$('.footer__logo-img').forEach(img => {
    img.addEventListener('error', function () { this.style.display = 'none'; });
  });
})();

/* ================================================================
   12. MODAL DEL LOGO
================================================================ */
(function () {
  const logoBtn   = $('#logoBtn');
  const modal     = $('#logoModal');
  const backdrop  = $('#logoModalBackdrop');
  const closeBtn  = $('#logoModalClose');

  if (!logoBtn || !modal) return;

  function openLogo() {
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    setTimeout(() => closeBtn.focus(), 50);
  }

  function closeLogo() {
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  logoBtn.addEventListener('click', openLogo);
  closeBtn.addEventListener('click', closeLogo);
  backdrop.addEventListener('click', closeLogo);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hasAttribute('hidden')) closeLogo();
  });
})();
(function () {
  const btn = $('#whatsappFloat');
  if (!btn) return;
  let last = window.scrollY;
  window.addEventListener('scroll', () => {
    const cur = window.scrollY;
    btn.style.opacity   = cur > last + 60 ? '0.45' : '1';
    btn.style.transform = cur > last + 60 ? 'scale(0.88)' : '';
    last = cur;
  }, { passive: true });
})();
