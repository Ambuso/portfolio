// Footer year
document.getElementById('year').textContent = String(new Date().getFullYear());

// Nav border once the page scrolls, and highlight the section in view
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

const navLinks = [...document.querySelectorAll('.nav nav a')];
if ('IntersectionObserver' in window) {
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
const copyBtn = document.getElementById('copy-email');
copyBtn?.addEventListener('click', async () => {
  const email = document.getElementById('email').textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = 'Copied';
  } catch {
    const r = document.createRange();
    r.selectNodeContents(document.getElementById('email'));
    const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    copyBtn.textContent = 'Selected';
  }
  setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1800);
});

// Topographic contours behind the hero: a few "hills", each drawn as nested wobbly rings.
const canvas = document.querySelector('.contours');
function drawContours() {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--contour').trim() || 'rgba(10,107,79,.1)';
  ctx.lineWidth = 1;

  // Deterministic pseudo-random so the drawing is the same on every load
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  const hills = [
    { x: width * 0.92, y: height * 0.18, rings: 16, step: 22 },
    { x: width * 0.08, y: height * 0.95, rings: 12, step: 20 },
    { x: width * 0.62, y: height * 1.05, rings: 10, step: 24 },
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
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', drawContours);
