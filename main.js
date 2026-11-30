// Shared by the homepage and the writing pages. Every block checks its elements exist.

const root = document.documentElement;
const $ = (sel) => document.querySelector(sel);

// Footer year
const year = $('#year');
if (year) year.textContent = String(new Date().getFullYear());

// Theme: follows the system until the visitor picks one; the choice is remembered.
const darkQuery = matchMedia('(prefers-color-scheme: dark)');
const currentTheme = () => root.getAttribute('data-theme') || (darkQuery.matches ? 'dark' : 'light');
const themeBtn = $('#theme-toggle');
function syncThemeButton() {
  if (!themeBtn) return;
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  themeBtn.setAttribute('aria-label', `Switch to ${next} theme`);
  themeBtn.title = `Switch to ${next} theme`;
}
themeBtn?.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch { /* private mode: still switches for this visit */ }
  syncThemeButton();
  drawContours();
});
syncThemeButton();

// Nav border once the page scrolls
const nav = $('.nav');
if (nav) {
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Mobile menu
const menuBtn = $('#menu-toggle');
const mobileNav = $('#mobile-nav');
function setMenu(open) {
  if (!menuBtn || !mobileNav) return;
  mobileNav.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn?.addEventListener('click', () => setMenu(mobileNav.hidden));
mobileNav?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileNav && !mobileNav.hidden) { setMenu(false); menuBtn.focus(); }
});
matchMedia('(min-width: 821px)').addEventListener?.('change', (e) => { if (e.matches) setMenu(false); });

// Highlight the section in view (homepage only)
const navLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')];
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

// Topographic contours behind the hero: a few "hills", each drawn as nested wobbly rings.
const canvas = $('.contours');
function drawContours() {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = getComputedStyle(root).getPropertyValue('--contour').trim() || 'rgba(10,107,79,.1)';
  ctx.lineWidth = 1;

  // Deterministic pseudo-random so the drawing is the same on every load
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  const hills = [
    { x: width * 0.94, y: height * 0.12, rings: 18, step: 22 },
    { x: width * 0.04, y: height * 0.98, rings: 12, step: 20 },
    { x: width * 0.55, y: height * 1.08, rings: 10, step: 24 },
  ];
  for (const h of hills) {
    const phases = Array.from({ length: 4 }, () => rand() * Math.PI * 2);
    const amps = [0.16, 0.09, 0.05, 0.03].map((a) => a * (0.7 + rand() * 0.6));
    for (let r = 1; r <= h.rings; r++) {
      const base = r * h.step;
      ctx.beginPath();
      for (let i = 0; i <= 160; i++) {
        const t = (i / 160) * Math.PI * 2;
        let k = 1;
        for (let n = 0; n < 4; n++) k += amps[n] * Math.sin((n + 2) * t + phases[n] + r * 0.06);
        const px = h.x + Math.cos(t) * base * k * 1.25;
        const py = h.y + Math.sin(t) * base * k;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
}
drawContours();
let resizeTimer;
window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawContours, 150); });
darkQuery.addEventListener?.('change', () => { syncThemeButton(); drawContours(); });
