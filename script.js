// ── Scroll Reveal ──
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('vis'), i * 60);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.07, rootMargin: '0px 0px -24px 0px' });

document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// ── Active Nav Highlight ──
const secs = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) cur = s.id;
  });
  navLinks.forEach(l => {
    l.style.color = l.getAttribute('href') === `#${cur}` ? 'var(--blue-lt)' : '';
  });
}, { passive: true });
