(() => {
  'use strict';

  const SERVICES = {
    relajante: { label: 'Masaje relajante', basePrice: 25000, defaultDuration: '60' },
    descontracturante: { label: 'Masaje descontracturante', basePrice: 30000, defaultDuration: '60' },
    'piedras-calientes': { label: 'Masaje con piedras calientes', basePrice: 38000, defaultDuration: '90' }
  };

  const DURATION_FACTOR = { '30': 0.6, '60': 1, '90': 1.4, '120': 1.8 };
  const PHONE_PATTERN = /^[+\d\s()-]{7,20}$/;
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const formatCurrency = (value) => new Intl.NumberFormat('es-CR', {
    style: 'currency', currency: 'CRC', maximumFractionDigits: 0
  }).format(value);

  const localISODate = (date = new Date()) => {
    const offset = date.getTimezoneOffset();
    return new Date(date.getTime() - offset * 60000).toISOString().split('T')[0];
  };

  const formatDate = (value) => {
    if (!value) return 'Sin seleccionar';
    return new Intl.DateTimeFormat('es-CR', { dateStyle: 'long' }).format(new Date(`${value}T12:00:00`));
  };

  const initAppointmentForm = () => {
    const form = document.querySelector('#appointment-form');
    if (!form) return;

    const elements = {
      name: form.querySelector('#full-name'), phone: form.querySelector('#phone'), email: form.querySelector('#email'),
      date: form.querySelector('#appointment-date'), time: form.querySelector('#appointment-time'),
      service: form.querySelector('#service'), duration: form.querySelector('#duration'),
      collaborator: form.querySelector('#collaborator'), notes: form.querySelector('#notes'),
      privacy: form.querySelector('#appointment-privacy'), status: form.querySelector('[data-appointment-status]')
    };

    const summary = {
      service: document.querySelector('[data-summary-service]'), duration: document.querySelector('[data-summary-duration]'),
      date: document.querySelector('[data-summary-date]'), time: document.querySelector('[data-summary-time]'),
      collaborator: document.querySelector('[data-summary-collaborator]'), price: document.querySelector('[data-summary-price]')
    };

    elements.date.min = localISODate();

    const requestedService = new URLSearchParams(window.location.search).get('servicio');
    if (requestedService && SERVICES[requestedService]) {
      elements.service.value = requestedService;
      elements.duration.value = SERVICES[requestedService].defaultDuration;
    }

    const setError = (field, message = '') => {
      const error = form.querySelector(`[data-error-for="${field.id}"]`);
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (error) error.textContent = message;
    };

    const validate = (field) => {
      const value = field.type === 'checkbox' ? field.checked : field.value.trim();
      let message = '';
      if (field.required && !value) message = 'Este campo es obligatorio.';
      else if (field === elements.name && field.value.trim().length < 3) message = 'Escribe tu nombre completo.';
      else if (field === elements.email && !EMAIL_PATTERN.test(field.value.trim())) message = 'Ingresa un correo válido.';
      else if (field === elements.phone && !PHONE_PATTERN.test(field.value.trim())) message = 'Ingresa un teléfono válido.';
      else if (field === elements.date && field.value < localISODate()) message = 'Selecciona una fecha de hoy en adelante.';
      setError(field, message);
      return !message;
    };

    const updateSummary = () => {
      const service = SERVICES[elements.service.value];
      const duration = elements.duration.value;
      summary.service.textContent = service?.label || 'Sin seleccionar';
      summary.duration.textContent = duration ? `${duration} minutos` : 'Sin seleccionar';
      summary.date.textContent = formatDate(elements.date.value);
      summary.time.textContent = elements.time.value || 'Sin seleccionar';
      summary.collaborator.textContent = elements.collaborator.selectedOptions[0]?.textContent || 'Sin seleccionar';
      summary.price.textContent = service && duration ? formatCurrency(Math.round(service.basePrice * DURATION_FACTOR[duration] / 500) * 500) : '—';
    };

    [elements.service, elements.duration, elements.date, elements.time, elements.collaborator].forEach((field) => field.addEventListener('change', updateSummary));
    [elements.name, elements.phone, elements.email, elements.date, elements.time, elements.service, elements.duration, elements.collaborator].forEach((field) => field.addEventListener('blur', () => validate(field)));

    elements.service.addEventListener('change', () => {
      const service = SERVICES[elements.service.value];
      if (service && !elements.duration.value) elements.duration.value = service.defaultDuration;
      updateSummary();
    });

    elements.notes.addEventListener('input', () => {
      document.querySelector('[data-character-count]').textContent = elements.notes.value.length;
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      elements.status.textContent = '';
      elements.status.className = 'form-status';
      const fields = [elements.name, elements.phone, elements.email, elements.date, elements.time, elements.service, elements.duration, elements.collaborator];
      const valid = fields.map(validate).every(Boolean);

      if (!elements.privacy.checked) {
        elements.status.textContent = 'Debes aceptar la política de privacidad.';
        elements.status.classList.add('form-status--error');
        elements.privacy.focus();
        return;
      }
      if (!valid) {
        elements.status.textContent = 'Revisa los campos señalados antes de confirmar.';
        elements.status.classList.add('form-status--error');
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }

      const booking = Object.fromEntries(new FormData(form).entries());
      const submitted = await submitAppointment(booking);
      if (submitted) {
        elements.status.textContent = '¡Cita validada! Esta es una demostración: todavía no se envió a un servidor.';
        elements.status.classList.add('form-status--success');
        form.reset();
        elements.date.min = localISODate();
        fields.forEach((field) => setError(field, ''));
        document.querySelector('[data-character-count]').textContent = '0';
        updateSummary();
      }
    });

    updateSummary();
  };

  // Reemplaza el contenido de esta función por fetch('/api/citas', { ... }) cuando exista un backend.
  const submitAppointment = async (booking) => {
    console.info('Reserva de demostración validada:', booking);
    await new Promise((resolve) => setTimeout(resolve, 350));
    return true;
  };

  document.addEventListener('DOMContentLoaded', initAppointmentForm);
})();
