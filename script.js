/* ── THE BANGALORE GYM — script.js ── */

// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── HAMBURGER MENU ──
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => navLinks.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);


// ── PARALLAX ON HERO IMAGE ──
const heroBg = document.getElementById('hero-bg');
window.addEventListener('scroll', () => {
  const offset = window.scrollY * 0.25;
  if (heroBg) heroBg.style.transform = `scale(1.07) translateY(${offset}px)`;
});

// ── REVEAL ON SCROLL ──
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

// ── ANIMATED COUNTERS ──
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const duration = 2000;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString() + suffix;
  }, 16);
}
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const target = parseInt(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      animateCounter(el, target, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter-num').forEach(el => counterObserver.observe(el));

// ── PRICING TOGGLE ──
const toggleSwitch = document.getElementById('toggle-switch');
const monthlyPrices = document.querySelectorAll('.price-monthly');
const annualPrices  = document.querySelectorAll('.price-annual');
const periodLabels  = document.querySelectorAll('.plan-period');
let isAnnual = false;
toggleSwitch?.addEventListener('click', () => {
  isAnnual = !isAnnual;
  toggleSwitch.classList.toggle('active', isAnnual);
  monthlyPrices.forEach(el => el.style.display = isAnnual ? 'none' : '');
  annualPrices.forEach(el  => el.style.display = isAnnual ? '' : 'none');
  periodLabels.forEach(el  => el.textContent = isAnnual ? 'per month, billed annually' : 'per month');
});

// ── TESTIMONIAL CAROUSEL ──
let currentSlide = 0;
const track  = document.querySelector('.carousel-track');
const cards  = document.querySelectorAll('.testimonial-card');
const dots   = document.querySelectorAll('.dot');

function goToSlide(n) {
  currentSlide = (n + cards.length) % cards.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}
document.getElementById('prev-btn')?.addEventListener('click', () => goToSlide(currentSlide - 1));
document.getElementById('next-btn')?.addEventListener('click', () => goToSlide(currentSlide + 1));
dots.forEach((d, i) => d.addEventListener('click', () => goToSlide(i)));
setInterval(() => goToSlide(currentSlide + 1), 5000);

// ── SMOOTH SCROLL FOR NAV LINKS ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
