// Utility: select
const $ = (sel, all = false, ctx = document) => all ? [...ctx.querySelectorAll(sel)] : ctx.querySelector(sel);

// Mobile nav toggle
const navToggle = $('.nav-toggle');
const navLinks = $('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
  // Close on link click (mobile)
  $('.nav-links', true).forEach(() => {});
  navLinks.addEventListener('click', e => {
    if (e.target.matches('a')) navLinks.classList.remove('open');
  });
}

// Smooth scroll for internal links (improves native behavior)
$('body').addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (id.length > 1) {
    const el = $(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.pushState(null, '', id);
    }
  }
});

// Reveal on scroll
const reveals = $('.reveal', true);
if ('IntersectionObserver' in window && reveals.length) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach(el => io.observe(el));
} else {
  reveals.forEach(el => el.classList.add('visible'));
}

// Lightbox for gallery
const lightbox = $('#lightbox');
if (lightbox) {
  const lightImg = $('.lightbox-image', false, lightbox);
  const lightCap = $('.lightbox-caption', false, lightbox);
  const closeBtn = $('.lightbox-close', false, lightbox);
  $('.gallery-grid img', true).forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      lightImg.src = img.src;
      lightImg.alt = img.alt || 'Preview image';
      lightCap.textContent = img.closest('figure')?.querySelector('figcaption')?.textContent || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
  const close = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// Theme toggle (persist to localStorage)
const themeBtn = $('.theme-toggle');
const applyTheme = (mode) => {
  if (mode === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
};
try {
  const saved = localStorage.getItem('theme');
  if (saved) applyTheme(saved);
} catch {}
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const next = isDark ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch {}
  });
}

// Back to top
const backToTop = $('.back-to-top');
if (backToTop) {
  const onScroll = () => {
    const show = window.scrollY > 400;
    backToTop.classList.toggle('show', show);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  onScroll();
}

// Footer year
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
