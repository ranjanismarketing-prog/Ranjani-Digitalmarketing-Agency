// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== BILLING TOGGLE =====
const billingToggle = document.getElementById('billingToggle');
const lblMonthly = document.getElementById('lbl-monthly');
const lblYearly = document.getElementById('lbl-yearly');

billingToggle.addEventListener('change', () => {
  const isYearly = billingToggle.checked;
  document.querySelectorAll('.monthly-price').forEach(el => el.style.display = isYearly ? 'none' : 'inline');
  document.querySelectorAll('.yearly-price').forEach(el => el.style.display = isYearly ? 'inline' : 'none');
  document.querySelectorAll('.monthly-period').forEach(el => el.style.display = isYearly ? 'none' : 'inline');
  document.querySelectorAll('.yearly-period').forEach(el => el.style.display = isYearly ? 'inline' : 'none');
  lblMonthly.classList.toggle('active-label', !isYearly);
  lblYearly.classList.toggle('active-label', isYearly);
});

// ===== AOS SCROLL ANIMATION =====
const aosElements = document.querySelectorAll('[data-aos]');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('aos-visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
aosElements.forEach(el => observer.observe(el));

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message 🚀';
    btn.disabled = false;
    formSuccess.style.display = 'block';
    contactForm.reset();
    setTimeout(() => formSuccess.style.display = 'none', 4000);
  }, 1200);
});

// ===== SMOOTH ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? 'var(--clr-primary)' : '';
  });
});
