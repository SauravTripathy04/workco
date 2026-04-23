const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');
    menuToggle.textContent = mainNav.classList.contains('open') ? 'Close' : 'Menu';
  });
}

document.querySelectorAll('.main-nav a, .hero-actions a').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    if (targetId && targetId.startsWith('#')) {
      event.preventDefault();
      document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
      if (mainNav?.classList.contains('open')) {
        mainNav.classList.remove('open');
        menuToggle.textContent = 'Menu';
      }
    }
  });
});
