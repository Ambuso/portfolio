// Shared by the homepage and the writing pages. Every block checks its elements exist.

const root = document.documentElement;
const $ = (sel) => document.querySelector(sel);

// Footer year
const year = $('#year');
if (year) year.textContent = String(new Date().getFullYear());

// Theme: follows the system until the visitor picks one; the choice is remembered.
// The button's visible word comes from CSS, so it is right before this script runs.
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => root.getAttribute('data-theme') || (darkQuery.matches ? 'dark' : 'light');
const themeBtn = $('#theme-toggle');
function syncThemeButton() {
  if (!themeBtn) return;
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  themeBtn.setAttribute('aria-label', `Switch to ${next} theme`);
}
themeBtn?.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch { /* private mode: still switches for this visit */ }
  syncThemeButton();
});
syncThemeButton();
darkQuery.addEventListener?.('change', syncThemeButton);

// Mobile menu
const menuBtn = $('#menu-toggle');
const mobileNav = $('#mobile-nav');
function setMenu(open) {
  if (!menuBtn || !mobileNav) return;
  mobileNav.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? 'Close' : 'Menu';
}
menuBtn?.addEventListener('click', () => setMenu(mobileNav.hidden));
mobileNav?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileNav && !mobileNav.hidden) { setMenu(false); menuBtn.focus(); }
});
matchMedia('(min-width: 821px)').addEventListener?.('change', (e) => { if (e.matches) setMenu(false); });

// Underline the section in view (homepage only)
const navLinks = [...document.querySelectorAll('.top-links a[href^="#"]')];
if (navLinks.length && 'IntersectionObserver' in window) {
  const byId = new Map(navLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      navLinks.forEach((a) => a.classList.remove('active'));
      byId.get(e.target.id)?.classList.add('active');
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

// Copy email
const copyBtn = $('#copy-email');
copyBtn?.addEventListener('click', async () => {
  const emailEl = $('#email');
  try {
    await navigator.clipboard.writeText(emailEl.textContent.trim());
    copyBtn.textContent = 'Copied';
  } catch {
    const r = document.createRange();
    r.selectNodeContents(emailEl);
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    copyBtn.textContent = 'Selected';
  }
  setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1800);
});

// Map lightbox. Without JS (or without <dialog>) the links open the full image.
const lightbox = $('#lightbox');
if (lightbox && typeof lightbox.showModal === 'function') {
  const img = lightbox.querySelector('img');
  const caption = lightbox.querySelector('figcaption');
  document.querySelectorAll('.map').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      const thumb = link.querySelector('img');
      // Size the box from the thumbnail so it doesn't jump while the full map loads.
      if (thumb) { img.width = thumb.width; img.height = thumb.height; }
      img.src = link.href;
      img.alt = thumb?.alt || '';
      caption.textContent = link.querySelector('span')?.textContent || '';
      lightbox.showModal();
    });
  });
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  // A click on the dark backdrop (the dialog itself, not its content) closes it.
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.close(); });
}
