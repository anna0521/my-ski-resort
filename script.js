/* ===========================
   Navbar — scroll effect
=========================== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

/* ===========================
   Mobile nav toggle
=========================== */
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ===========================
   Snowflake generator
=========================== */
const snowContainer = document.getElementById('snowflakes');
const SYMBOLS = ['❄', '❅', '❆', '✻', '✼'];
const FLAKE_COUNT = 40;

function createFlake() {
  const el = document.createElement('span');
  el.className = 'snowflake';
  el.textContent = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];

  const size  = 0.7 + Math.random() * 1.2;
  const left  = Math.random() * 100;
  const delay = Math.random() * 12;
  const dur   = 8 + Math.random() * 12;

  el.style.cssText = `
    left: ${left}%;
    font-size: ${size}rem;
    animation-duration: ${dur}s;
    animation-delay: -${delay}s;
    opacity: ${0.4 + Math.random() * 0.5};
  `;
  return el;
}
for (let i = 0; i < FLAKE_COUNT; i++) {
  snowContainer.appendChild(createFlake());
}

/* ===========================
   Snow report — live-ish counter animation
=========================== */
function animateValue(el, end, suffix, duration) {
  const start = 0;
  const startTime = performance.now();
  const run = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(start + (end - start) * eased) + suffix;
    if (progress < 1) requestAnimationFrame(run);
  };
  requestAnimationFrame(run);
}

const snowObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateValue(document.getElementById('snowDepth'), 320, ' cm', 1400);
      animateValue(document.getElementById('newSnow'),   18,  ' cm', 1000);
      snowObserver.disconnect();
    }
  });
}, { threshold: 0.4 });
snowObserver.observe(document.querySelector('.snow-bar'));

/* ===========================
   Slope cards — entrance animation
=========================== */
const slopeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = `fadeUp 0.6s ${i * 0.12}s ease both`;
      slopeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.slope-card, .facility-item').forEach(el => {
  el.style.opacity = '0';
  slopeObserver.observe(el);
});

/* ===========================
   Smooth active nav link highlight
=========================== */
const sections = document.querySelectorAll('section[id], div[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}`
      ? 'var(--white)'
      : '';
  });
}, { passive: true });
