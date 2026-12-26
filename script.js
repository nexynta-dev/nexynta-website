/* Public configuration only. Never place API keys or private credentials here. */
const NEXYNTA_CONFIG = {
  bookingUrl: 'mailto:nishtha@nexynta.com?subject=Book%20a%20consultation',
  formEndpoint: '', // Add a provider endpoint, e.g. Formspree, before production launch.
  analytics: { enabled: false, measurementId: '' }
};

const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  });
}, { threshold: 0.12 }) : null;
document.querySelectorAll('.reveal').forEach((element) => observer ? observer.observe(element) : element.classList.add('visible'));

const menuToggle = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
if (menuToggle && header) {
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!open));
    header.classList.toggle('nav-open', !open);
  });
  document.querySelectorAll('.desktop-nav a').forEach((link) => link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false'); header.classList.remove('nav-open');
  }));
}

document.querySelectorAll('[data-booking-link]').forEach((link) => {
  link.href = NEXYNTA_CONFIG.bookingUrl;
});

document.querySelectorAll('[data-form-type]').forEach((form) => {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = form.querySelector('.form-status');
    const data = Object.fromEntries(new FormData(form).entries());
    if (!NEXYNTA_CONFIG.formEndpoint) {
      const subject = encodeURIComponent(`Nexynta ${form.dataset.formType} request`);
      const body = encodeURIComponent(Object.entries(data).map(([key, value]) => `${key}: ${value}`).join('\n'));
      window.location.href = `mailto:nishtha@nexynta.com?subject=${subject}&body=${body}`;
      if (status) status.textContent = 'Opening your email client…';
      return;
    }
    const submit = form.querySelector('button[type="submit"]');
    if (submit) submit.disabled = true;
    try {
      const response = await fetch(NEXYNTA_CONFIG.formEndpoint, { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, formType: form.dataset.formType }) });
      if (!response.ok) throw new Error('Form submission failed');
      form.reset(); if (status) status.textContent = 'Thanks — your request has been sent.';
    } catch (error) {
      if (status) status.textContent = 'We could not send this automatically. Please email nishtha@nexynta.com.';
    } finally { if (submit) submit.disabled = false; }
  });
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

if (NEXYNTA_CONFIG.analytics.enabled && NEXYNTA_CONFIG.analytics.measurementId) {
  const id = encodeURIComponent(NEXYNTA_CONFIG.analytics.measurementId);
  const script = document.createElement('script'); script.async = true; script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`; document.head.appendChild(script);
  window.dataLayer = window.dataLayer || []; window.gtag = function gtag(){ window.dataLayer.push(arguments); };
  window.gtag('js', new Date()); window.gtag('config', NEXYNTA_CONFIG.analytics.measurementId, { anonymize_ip: true });
}
