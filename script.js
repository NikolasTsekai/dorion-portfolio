/* ============================================================
   HAMBURGER / FULLSCREEN MENU
============================================================ */
const hamburger = document.getElementById('hamburger');
const fullscreenMenu = document.getElementById('fullscreenMenu');
const menuClose = document.getElementById('menuClose');

function openMenu() {
  fullscreenMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  fullscreenMenu.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openMenu);
hamburger.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openMenu(); });
menuClose.addEventListener('click', closeMenu);
fullscreenMenu.addEventListener('click', e => { if (e.target === fullscreenMenu) closeMenu(); });

/* ============================================================
   SCROLL FADE-IN
============================================================ */
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

/* ============================================================
   FAQ ACCORDION
============================================================ */
function toggleFaq(questionEl) {
  const item = questionEl.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));

  // Open clicked if it was closed
  if (!isOpen) {
    item.classList.add('open');
  }
}

/* ============================================================
   STICKY HEADER SHRINK
============================================================ */
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (window.scrollY > 60) {
    header.style.padding = '12px 40px';
  } else {
    header.style.padding = '20px 40px';
  }
});

/* ============================================================
   ACTIVE NAV LINK
============================================================ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-desktop a, .footer-nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#efefef';
    }
  });
}, { passive: true });
