// Mobile menu, active link highlight, footer year
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');

function setMenu(open) {
  menu.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Apply scoped background image to the hero section only
const heroBgSection = document.querySelector('.hero-bg-section[data-bg-image]');
if (heroBgSection) {
  const bgUrl = heroBgSection.dataset.bgImage;
  heroBgSection.style.setProperty('--hero-bg-url', `url("${bgUrl}")`);
}

const links = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));

document.getElementById('year').textContent = new Date().getFullYear();

// Testimonial carousel. Replace these placeholders with real client feedback.
const testimonials = [
  { type: 'civil', quote: 'Sample: The structural work followed the agreed milestones and we were kept informed throughout.', name: 'Client Name', project: 'Civil · Residential building', place: 'Location', rating: 5 },
  { type: 'electrical', quote: 'Sample: Wiring and panel installation were neat, tested and explained clearly before handover.', name: 'Client Name', project: 'Electrical · Commercial space', place: 'Location', rating: 5 },
  { type: 'turnkey', quote: 'Sample: Having one team for civil and electrical work saved us from chasing multiple contractors.', name: 'Client Name', project: 'Turnkey · Complete project', place: 'Location', rating: 4 },
];

const card = document.getElementById('testimonial-card');
const counter = document.getElementById('counter');
const chips = document.querySelectorAll('.chip');
let filtered = testimonials;
let index = 0;

function render() {
  const t = filtered[index];
  card.innerHTML = `
    <div class="stars" role="img" aria-label="${t.rating} out of 5 stars">${'★'.repeat(t.rating)}${'☆'.repeat(5 - t.rating)}</div>
    <blockquote>"${t.quote}"</blockquote>
    <strong>${t.name}</strong>
    <small>${t.project} · ${t.place}</small>`;
  counter.textContent = `${index + 1} / ${filtered.length}`;
}

function move(step) {
  index = (index + step + filtered.length) % filtered.length;
  render();
}
document.getElementById('prev-btn').addEventListener('click', () => move(-1));
document.getElementById('next-btn').addEventListener('click', () => move(1));

chips.forEach((chip) => chip.addEventListener('click', () => {
  chips.forEach((c) => {
    c.classList.toggle('active', c === chip);
    c.setAttribute('aria-pressed', String(c === chip));
  });
  const f = chip.dataset.filter;
  filtered = f === 'all' ? testimonials : testimonials.filter((t) => t.type === f);
  index = 0;
  render();
}));

render();

// Form validation and confirmation. Nothing is sent anywhere yet.
const select = document.getElementById('service-select');

// "Request Info" and "Get Quote" pre-select the service
document.querySelectorAll('[data-service]').forEach((el) => {
  el.addEventListener('click', () => { select.value = el.dataset.service; });
});

function isValidContact(value) {
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const phone = /^\+?[\d\s-]+$/.test(value) && value.replace(/\D/g, '').length >= 10;
  return email || phone;
}

function handleSubmit(event) {
  event.preventDefault();
  const form = event.target;
  const status = form.querySelector('.form-status');
  let valid = true;

  form.querySelectorAll('input, select, textarea').forEach((field) => {
    const value = field.value.trim();
    const ok = value !== '' && (field.name !== 'contact' || isValidContact(value));
    field.classList.toggle('invalid', !ok);
    field.setAttribute('aria-invalid', String(!ok));
    if (!ok) valid = false;
  });

  status.classList.toggle('error', !valid);
  if (!valid) {
    status.textContent = 'Please fill in all fields with a valid phone number or email.';
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  // TODO: send `data` to your backend here, e.g. fetch('/api/enquiry', {...})

  status.textContent = `Demo mode: this enquiry has not been sent yet. Summary: ${data.name.trim()} | ${data.contact.trim()} | ${data.service.trim()} | ${data.message.trim()}`;
  form.reset();
}

document.getElementById('enquiry-form').addEventListener('submit', handleSubmit);
document.getElementById('contact-form').addEventListener('submit', handleSubmit);

// Build With Us modal & 2-step project intake flow
(function initBuildFlow() {
  const modal = document.getElementById('build-with-us-modal');
  const openBtn = document.getElementById('open-build-modal');
  const footerBuildLink = document.getElementById('footer-build-link');
  const closeBtn = document.getElementById('close-build-modal');
  const leadForm = document.getElementById('build-lead-form');
  const leadStatus = document.getElementById('build-lead-status');

  const mainLanding = document.getElementById('main-landing');
  const intakeView = document.getElementById('project-intake-page');
  const intakeSummary = document.getElementById('intake-lead-summary');
  const backBtn = document.getElementById('back-to-home-btn');
  const detailsForm = document.getElementById('project-details-form');
  const intakeStatus = document.getElementById('intake-form-status');

  if (!modal || !leadForm || !detailsForm) return;

  let capturedLead = null;

  function openModal(e) {
    if (e) e.preventDefault();
    leadStatus.textContent = '';
    leadStatus.classList.remove('error');
    modal.classList.add('open');
  }

  function closeModal() {
    modal.classList.remove('open');
  }

  openBtn?.addEventListener('click', openModal);
  footerBuildLink?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  leadForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = leadForm.leadName.value.trim();
    const phone = leadForm.leadPhone.value.trim();
    const email = leadForm.leadEmail.value.trim();

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const phoneOk = phone.replace(/\D/g, '').length >= 10;

    if (!name || !phoneOk || !emailOk) {
      leadStatus.classList.add('error');
      leadStatus.textContent = 'Please enter your name, a valid contact number, and a valid email ID.';
      return;
    }

    capturedLead = { name, phone, email };
    sessionStorage.setItem('jmj_build_lead', JSON.stringify(capturedLead));

    closeModal();
    if (mainLanding) mainLanding.style.display = 'none';
    intakeView?.classList.add('active');
    if (intakeSummary) intakeSummary.textContent = `${name} · ${phone} · ${email}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  backBtn?.addEventListener('click', () => {
    intakeView?.classList.remove('active');
    if (mainLanding) mainLanding.style.display = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  detailsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const projectType = detailsForm.projectType.value.trim();
    const location = detailsForm.location.value.trim();
    const areaSqft = detailsForm.areaSqft.value.trim();
    const details = detailsForm.details.value.trim();

    if (!projectType || !location || !areaSqft || !details) {
      intakeStatus.classList.add('error');
      intakeStatus.textContent = 'Please complete the project type, location, area, and details.';
      return;
    }

    const lead = capturedLead || JSON.parse(sessionStorage.getItem('jmj_build_lead') || '{}');
    intakeStatus.classList.remove('error');
    intakeStatus.textContent = `Submitted for ${lead.name || 'Customer'} (${lead.email || ''}) — ${projectType} at ${location} (${areaSqft} sq.ft).`;
    detailsForm.reset();
  });
})();
