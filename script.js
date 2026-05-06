// ═══════════════════════════════════
// THEME TOGGLE (Light / Dark)
// ═══════════════════════════════════
const html        = document.documentElement;
const themeToggle = document.getElementById('themeToggle');

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ═══════════════════════════════════
// SMOOTH SCROLL
// ═══════════════════════════════════
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// ═══════════════════════════════════
// MOBILE MENU
// ═══════════════════════════════════
const menuToggle = document.getElementById('menuToggle');
const navLinks   = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ═══════════════════════════════════
// ACTIVE NAV ON SCROLL
// ═══════════════════════════════════
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 140;
  sections.forEach(section => {
    const top    = section.offsetTop;
    const height = section.offsetHeight;
    const id     = section.getAttribute('id');
    const link   = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (!link) return;
    if (scrollY >= top && scrollY < top + height) {
      document.querySelectorAll('.nav-links a').forEach(a => a.removeAttribute('style'));
      link.style.color = 'var(--accent2)';
    }
  });
}, { passive: true });

// ═══════════════════════════════════
// SCROLL ANIMATION (IntersectionObserver)
// ═══════════════════════════════════
const animEls = document.querySelectorAll('[data-anim]');

const animObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    // Stagger for siblings in grid/list
    const parent = entry.target.parentElement;
    const siblings = parent ? [...parent.querySelectorAll('[data-anim]')] : [];
    const idx = siblings.indexOf(entry.target);
    const delay = idx * 80;

    setTimeout(() => {
      entry.target.classList.add('visible');
    }, delay);

    animObserver.unobserve(entry.target);
  });
}, { threshold: 0.1 });

animEls.forEach(el => animObserver.observe(el));

// ═══════════════════════════════════
// SKILL BAR ANIMATION
// ═══════════════════════════════════
const skillFills = document.querySelectorAll('.skill-fill');

const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const fill  = entry.target;
    const width = fill.getAttribute('data-width');
    fill.style.width = width + '%';
    skillObserver.unobserve(fill);
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

// ═══════════════════════════════════
// COUNT-UP ANIMATION
// ═══════════════════════════════════
function countUp(el) {
  const target   = parseInt(el.getAttribute('data-count'));
  const suffix   = el.nextElementSibling; // the .stat-suffix span
  const duration = 1400;
  const steps    = duration / 16;
  let current    = 0;

  const interval = setInterval(() => {
    current += target / steps;
    if (current >= target) {
      current = target;
      clearInterval(interval);
    }
    el.textContent = Math.floor(current);
  }, 16);
}

const statsEl  = document.querySelector('.hero-stats');
let   counted  = false;

if (statsEl) {
  const statsObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      document.querySelectorAll('.stat-num[data-count]').forEach(countUp);
    }
  }, { threshold: 0.5 });

  statsObserver.observe(statsEl);
}

// ═══════════════════════════════════
// NAVBAR SHADOW ON SCROLL
// ═══════════════════════════════════
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });
