(() => {
  'use strict';

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const PHONE_PATTERN = /^[+\d\s()-]{7,20}$/;

  const setStatus = (element, message, type = '') => {
    if (!element) return;
    element.textContent = message;
    element.classList.remove('form-status--success', 'form-status--error');
    if (type) element.classList.add(`form-status--${type}`);
  };

  const setFieldError = (field, message = '') => {
    const form = field.closest('form');
    const error = form?.querySelector(`[data-error-for="${field.id}"]`);
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (error) error.textContent = message;
  };

  const validateRequiredField = (field) => {
    const value = field.value.trim();
    let message = '';

    if (field.required && !value) message = 'Este campo es obligatorio.';
    else if (field.type === 'email' && value && !EMAIL_PATTERN.test(value)) message = 'Ingresa un correo electrónico válido.';
    else if (field.type === 'tel' && value && !PHONE_PATTERN.test(value)) message = 'Ingresa un número de teléfono válido.';
    else if (field.minLength > 0 && value.length < field.minLength) message = `Escribe al menos ${field.minLength} caracteres.`;

    setFieldError(field, message);
    return !message;
  };

  const initNavbar = () => {
    const navbar = document.querySelector('[data-navbar]');
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-menu]');
    if (!navbar || !toggle || !menu) return;

    const closeMenu = () => {
      navbar.classList.remove('navbar--open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
    };

    toggle.addEventListener('click', () => {
      const willOpen = !navbar.classList.contains('navbar--open');
      navbar.classList.toggle('navbar--open', willOpen);
      toggle.setAttribute('aria-expanded', String(willOpen));
      toggle.setAttribute('aria-label', willOpen ? 'Cerrar menú' : 'Abrir menú');
    });

    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!navbar.contains(event.target)) closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768) closeMenu();
    });

    const updateNavbar = () => navbar.classList.toggle('navbar--scrolled', window.scrollY > 24);
    updateNavbar();
    window.addEventListener('scroll', updateNavbar, { passive: true });
  };

  const initCurrentYear = () => {
    document.querySelectorAll('[data-current-year]').forEach((node) => {
      node.textContent = new Date().getFullYear();
    });
  };

  const initAmbientVideo = () => {
    const video = document.querySelector('[data-ambient-video]');
    if (!video || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: 0.15 });

    observer.observe(video);
  };

  const initNewsletter = () => {
    document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
      const email = form.querySelector('input[type="email"]');
      const privacy = form.querySelector('input[name="privacy"]');
      const status = form.querySelector('[data-form-status]');

      email.addEventListener('input', () => validateRequiredField(email));
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        setStatus(status, '');
        const emailValid = validateRequiredField(email);
        const privacyValid = privacy.checked;

        if (!privacyValid) {
          setStatus(status, 'Debes aceptar la política de privacidad.', 'error');
          privacy.focus();
          return;
        }
        if (!emailValid) {
          setStatus(status, 'Revisa el correo electrónico.', 'error');
          email.focus();
          return;
        }

        // Punto de integración: reemplaza esta simulación por tu servicio de newsletter.
        setStatus(status, '¡Gracias! Tu suscripción de demostración fue registrada.', 'success');
        form.reset();
        setFieldError(email, '');
      });
    });
  };

  const initContactForm = () => {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;
    const fields = [...form.querySelectorAll('input, select, textarea')].filter((field) => field.type !== 'submit');
    const status = form.querySelector('[data-form-status]');

    fields.forEach((field) => field.addEventListener('blur', () => validateRequiredField(field)));
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      setStatus(status, '');
      const valid = fields.map(validateRequiredField).every(Boolean);
      if (!valid) {
        setStatus(status, 'Revisa los campos marcados antes de enviar.', 'error');
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }

      // Punto de integración: conecta aquí tu endpoint de contacto.
      setStatus(status, 'Mensaje validado correctamente. Esta demostración no realiza un envío real.', 'success');
      form.reset();
      fields.forEach((field) => setFieldError(field, ''));
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initCurrentYear();
    initAmbientVideo();
    initNewsletter();
    initContactForm();
  });
})();
