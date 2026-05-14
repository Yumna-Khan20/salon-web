// Velvet Glow Beauty Salon — Interactions

// Scroll header
const header = document.querySelector('.header');
const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll); onScroll();

// Mobile menu
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));

// Active link
const path = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
});

// Fade-up on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => io.observe(el));

// Lightbox (gallery)
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  const lbImg = lightbox.querySelector('img');
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      lbImg.src = item.querySelector('img').src;
      lightbox.classList.add('open');
    });
  });
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-close')) lightbox.classList.remove('open');
  });
}

// FAQ
document.querySelectorAll('.faq-item').forEach(item => {
  item.querySelector('.faq-q').addEventListener('click', () => item.classList.toggle('open'));
});

// Toast
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// Booking form validation
const bookForm = document.getElementById('book-form');
bookForm?.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  bookForm.querySelectorAll('[required]').forEach(input => {
    const field = input.closest('.field');
    const ok = input.value.trim().length > 0 && (input.type !== 'email' || /^[^@]+@[^@]+\.[^@]+$/.test(input.value));
    field.classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });
  if (!valid) { showToast('Please complete all required fields'); return; }
  showToast('Appointment requested ✦ We will confirm shortly');
  bookForm.reset();
});

// Contact form
const contactForm = document.getElementById('contact-form');
contactForm?.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;
  contactForm.querySelectorAll('[required]').forEach(input => {
    const ok = input.value.trim().length > 0;
    input.closest('.field').classList.toggle('invalid', !ok);
    if (!ok) valid = false;
  });
  if (!valid) { showToast('Please complete all required fields'); return; }
  showToast('Message sent ✦ Thank you, beautiful');
  contactForm.reset();
});

// Year
document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
