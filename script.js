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