// Hamburger menu toggle
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');

menuBtn.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

// Close menu when a link is clicked or when clicking outside
document.addEventListener('click', (e) => {
  const isClickInside = menuBtn.contains(e.target) || mobileNav.contains(e.target);
  if (!isClickInside) {
    mobileNav.classList.remove('open');
  }
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});
