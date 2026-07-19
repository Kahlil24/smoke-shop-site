const nav = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks?.addEventListener('click', (event) => {
    if (!(event.target instanceof HTMLAnchorElement)) {
      return;
    }

    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });

  window.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
      return;
    }

    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
}
