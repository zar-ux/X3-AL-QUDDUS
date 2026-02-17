// ═══════════════════════════════════
//  X3 AL-QUDDUS — SHARED JS
// ═══════════════════════════════════

// ── THEME ──
const html = document.documentElement;
const themeBtn = document.getElementById('themeBtn');
const saved = localStorage.getItem('theme') || 'dark';
html.dataset.theme = saved;
if (themeBtn) themeBtn.textContent = saved === 'dark' ? '☀️' : '🌙';

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isDark = html.dataset.theme === 'dark';
    html.dataset.theme = isDark ? 'light' : 'dark';
    themeBtn.textContent = isDark ? '🌙' : '☀️';
    localStorage.setItem('theme', html.dataset.theme);
  });
}

// ── BURGER NAV ──
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ── ACTIVE NAV LINK ──
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage) a.classList.add('active');
});

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.classList.add('visible');
      }, e.target.dataset.delay ? parseInt(e.target.dataset.delay) : 0);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach((el, i) => {
  if (!el.dataset.delay) el.dataset.delay = (i % 6) * 80;
  observer.observe(el);
});

// ── LIGHTBOX ──
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lightboxImg');
  const lbClose  = document.getElementById('lightboxClose');
  if (!lightbox) return;

  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.lightbox;
      if (!src) return;
      lbImg.src = src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  lbClose.addEventListener('click', closeLb);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  function closeLb() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}
initLightbox();

// ── COUNTDOWN ──
function initCountdown() {
  const el = document.getElementById('countdown');
  if (!el) return;
  const target = new Date(el.dataset.target);
  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) { el.innerHTML = '<span>Hari ini! 🎉</span>'; return; }
    const d = Math.floor(diff/86400000);
    const h = Math.floor((diff%86400000)/3600000);
    const m = Math.floor((diff%3600000)/60000);
    const s = Math.floor((diff%60000)/1000);
    el.querySelectorAll('.cd-num')[0].textContent = String(d).padStart(2,'0');
    el.querySelectorAll('.cd-num')[1].textContent = String(h).padStart(2,'0');
    el.querySelectorAll('.cd-num')[2].textContent = String(m).padStart(2,'0');
    el.querySelectorAll('.cd-num')[3].textContent = String(s).padStart(2,'0');
  }
  tick();
  setInterval(tick, 1000);
}
initCountdown();

// ── COPY IG ──
document.querySelectorAll('.copy-ig').forEach(btn => {
  btn.addEventListener('click', () => {
    const text = btn.dataset.ig;
    navigator.clipboard.writeText(text).then(() => {
      const orig = btn.innerHTML;
      btn.innerHTML = '✅ Disalin!';
      setTimeout(() => btn.innerHTML = orig, 1500);
    });
  });
});

// ── MEMBER FILTER ──
function initFilter() {
  const filterBtns = document.querySelectorAll('[data-filter]');
  const cards      = document.querySelectorAll('[data-role]');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active-filter'));
      btn.classList.add('active-filter');
      const f = btn.dataset.filter;
      cards.forEach(c => {
        const show = f === 'all' || c.dataset.role === f;
        c.style.display = show ? '' : 'none';
      });
    });
  });
}
initFilter();

// ── SEARCH MEMBER ──
function initSearch() {
  const inp = document.getElementById('memberSearch');
  if (!inp) return;
  inp.addEventListener('input', () => {
    const q = inp.value.toLowerCase();
    document.querySelectorAll('[data-name]').forEach(el => {
      el.style.display = el.dataset.name.includes(q) ? '' : 'none';
    });
  });
}
initSearch();
