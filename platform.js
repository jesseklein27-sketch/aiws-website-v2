(() => {
  'use strict';

  const form = document.querySelector('#inquiry');
  if (!form) return;
  const emailMode = form.dataset.channel === 'email';
  const requestedService = new URLSearchParams(window.location.search).get('interest');
  const service = Array.from(form.querySelectorAll('input[name="services"]'))
    .find(input => input.value === requestedService);
  if (service) {
    service.checked = true;
    document.querySelector('#services-details').open = true;
  }
  form.hidden = false;
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const initialLabel = button.innerHTML;
  const nativeLabels = {
    name: 'Name', business: 'Business', email: 'Email', phone: 'Phone', website: 'Website',
    industry: 'Industry', problem: 'Business problem', budget: 'Budget', timeframe: 'Timeframe',
    requirements: 'Additional requirements'
  };

  // Netlify can reliably store repeated selections as a single named field.
  form.addEventListener('formdata', event => {
    const services = event.formData.getAll('services').join(', ');
    event.formData.set('services', services);
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled) return;
    const message = new FormData(form);
    if (emailMode) {
      const lines = Object.entries(nativeLabels)
        .filter(([key]) => message.get(key))
        .map(([key, label]) => `${label}: ${message.get(key)}`);
      if (message.get('services')) lines.push(`Services of interest: ${message.get('services')}`);
      const href = `mailto:jesseklein@aisystemswealth.com?subject=AIWS%20project%20inquiry&body=${encodeURIComponent(lines.join('\r\n'))}`;
      if (href.length > 1900) {
        status.textContent = 'This brief is too long to open in an email link. Shorten it or copy it into a new email to Jesse.';
        return;
      }
      status.textContent = 'Review and send the draft in your email app.';
      window.location.href = href;
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending…';
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending your inquiry.';
    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(message),
        signal: AbortSignal.timeout(15000)
      });
      if (!response.ok) throw new Error('Submission failed');
      window.location.assign(form.action);
    } catch {
      status.textContent = 'We couldn’t confirm your inquiry. Your details are still here. You can retry or email Jesse directly.';
      button.disabled = false;
      button.innerHTML = initialLabel;
      form.removeAttribute('aria-busy');
    }
  });
})();
