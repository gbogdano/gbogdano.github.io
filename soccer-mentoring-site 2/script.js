// Mobile nav toggle
const toggle = document.querySelector('.nav__toggle');
const menu = document.querySelector('#nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  // Close menu when clicking a link (mobile)
  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (menu.classList.contains('is-open')) {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// Footer year
const y = document.querySelector('#year');
if (y) y.textContent = new Date().getFullYear();

// Lightweight CTA tracking (optional). Replace with your analytics if desired.
document.querySelectorAll('[data-cta]').forEach((el) => {
  el.addEventListener('click', () => {
    // eslint-disable-next-line no-console
    console.log('CTA click:', el.getAttribute('data-cta'));
  });
});
