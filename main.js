async function loadPages() {
  const pages = ['home', 'about', 'services', 'esg', 'careers', 'contact'];

  const container = document.getElementById('pages-container');
  if (!container) return;

  // Prevent duplicates / partial old content lingering
  container.innerHTML = '';

  for (const page of pages) {
    try {
      const url = `pages/${page}.html?v=${Date.now()}`;
      const res = await fetch(url, { cache: 'no-store' });
      const html = await res.text();
      container.insertAdjacentHTML('beforeend', html);
    } catch (err) {
      console.error(`Failed loading page: ${page}`, err);
    }
  }

  showPage('home');

  // Initialize icons after all pages are loaded
  if (window.feather) {
    window.feather.replace();
  }
  if (window.lucide && window.lucide.createIcons) {
    window.lucide.createIcons();
  }
}

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

  // In this template, nav links don't consistently have a shared class.
  // Use the container instead.
  document.querySelectorAll('#navLinks a').forEach(a => a.classList.remove('active'));

  const page = document.getElementById('page-' + id);
  if (page) page.classList.add('active');

  const nav = document.getElementById('nav-' + id);
  if (nav) nav.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  const navLinks = document.getElementById('navLinks');
  if (navLinks) navLinks.classList.remove('open');
}

function toggleMenu() {
  document.getElementById('navLinks')?.classList.toggle('open');
}

function submitForm(successId) {
  const el = document.getElementById(successId);
  if (!el) return;

  el.style.display = 'block';
  setTimeout(() => {
    el.style.display = 'none';
  }, 5000);
}

function initNavigation() {
  document.addEventListener('click', function (e) {
    const target = e.target.closest('[data-page]');
    if (!target) return;

    e.preventDefault();
    const page = target.getAttribute('data-page');
    if (page) showPage(page);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadPages();
  initNavigation();
  document.getElementById('hamburger')?.addEventListener('click', toggleMenu);
});