'use strict';

(function () {
  const waNumber = '919137958519';
  const waUrl = (message) => `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

  document.querySelectorAll('[data-estimator]').forEach((shell) => {
    const steps = [...shell.querySelectorAll('.estimator-step')];
    const progress = [...shell.querySelectorAll('.estimator-progress span')];
    const result = shell.querySelector('[data-estimator-result]');
    let current = 0;
    let base = 7999;
    let selectedType = 'Landing page';
    let selectedPages = 'One to five pages';
    let selectedFeatures = [];

    const showStep = (index) => {
      current = Math.max(0, Math.min(index, steps.length - 1));
      steps.forEach((step, i) => step.classList.toggle('active', i === current));
      progress.forEach((item, i) => item.classList.toggle('active', i <= current));
      shell.querySelector('[data-estimator-back]').hidden = current === 0;
    };

    const calculate = () => {
      let low = base;
      const featureCost = selectedFeatures.reduce((sum, feature) => sum + (feature === 'Online payments' ? 12000 : feature === 'Booking / scheduling' ? 9000 : feature === 'Admin dashboard' ? 18000 : feature === 'AI chatbot' ? 5000 : feature === 'Client account / login' ? 10000 : 2500), 0);
      low += featureCost;
      let high = low + (selectedType === 'Custom web application' ? 50000 : selectedType === 'E-commerce' ? 25000 : 15000);
      if (selectedPages === 'Six to fifteen pages') { low += 7000; high += 15000; }
      if (selectedPages === 'More than fifteen pages') { low += 18000; high += 30000; }
      const format = (value) => `₹${value.toLocaleString('en-IN')}`;
      result.innerHTML = `<strong>${format(low)} – ${format(high)}</strong><span>Indicative starting range</span>`;
      const next = shell.querySelector('[data-estimator-next]');
      if (next) next.textContent = 'Send this brief';
    };

    shell.querySelectorAll('[data-estimator-option]').forEach((button) => {
      button.addEventListener('click', () => {
        const group = button.closest('.estimator-step');
        const kind = group.dataset.step;
        if (kind === 'features') {
          button.classList.toggle('selected');
          selectedFeatures = [...group.querySelectorAll('.selected')].map((item) => item.dataset.value);
        } else {
          group.querySelectorAll('[data-estimator-option]').forEach((item) => item.classList.remove('selected'));
          button.classList.add('selected');
          if (kind === 'type') {
            selectedType = button.dataset.value;
            base = selectedType === 'E-commerce' ? 34999 : selectedType === 'Custom web application' ? 69999 : selectedType === 'Business website' ? 14999 : selectedType === 'Premium website' ? 39999 : 7999;
          } else if (kind === 'pages') {
            selectedPages = button.dataset.value;
          }
        }
      });
    });

    shell.querySelector('[data-estimator-back]').addEventListener('click', () => showStep(current - 1));
    shell.querySelector('[data-estimator-next]').addEventListener('click', () => {
      if (current < steps.length - 1) {
        calculate();
        showStep(current + 1);
      } else {
        calculate();
        const message = `Hi SoftCrafta, I used the website project estimator.\n\nProject type: ${selectedType}\nPages: ${selectedPages}\nFeatures: ${selectedFeatures.join(', ') || 'Standard package'}\nEstimated range: ${result.querySelector('strong')?.textContent || 'To be discussed'}\n\nPlease help me plan the next step.`;
        window.open(waUrl(message), '_blank', 'noopener,noreferrer');
      }
    });
    showStep(0);
  });

  document.querySelectorAll('[data-project-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.projectFilter;
      button.parentElement.querySelectorAll('.filter-button').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      document.querySelectorAll('[data-project-category]').forEach((card) => {
        card.hidden = filter !== 'all' && card.dataset.projectCategory !== filter;
      });
    });
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      let valid = true;
      contactForm.querySelectorAll('[required]').forEach((field) => {
        const empty = !field.value.trim();
        field.style.borderColor = empty ? 'var(--error)' : '';
        if (empty) valid = false;
      });
      const email = contactForm.querySelector('[type="email"]');
      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = 'var(--error)';
        valid = false;
      }
      if (!valid) {
        contactForm.querySelector('.form-state-error')?.classList.add('active');
        return;
      }
      const data = new FormData(contactForm);
      const message = [
        'Hi SoftCrafta, I would like to discuss a project.',
        `Name: ${data.get('name')}`,
        `Business: ${data.get('business') || 'Not provided'}`,
        `Email: ${data.get('email')}`,
        `Phone: ${data.get('phone') || 'Not provided'}`,
        `Service: ${data.get('service')}`,
        `Budget: ${data.get('budget') || 'Not specified'}`,
        `Details: ${data.get('details')}`
      ].join('\n');
      window.open(waUrl(message), '_blank', 'noopener,noreferrer');
      contactForm.querySelector('.form-state-success')?.classList.add('active');
    });
  }

  document.querySelectorAll('[data-wa-service]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      window.open(waUrl(`Hi SoftCrafta, I am interested in ${link.dataset.waService}. Please share more details.`), '_blank', 'noopener,noreferrer');
    });
  });
})();
