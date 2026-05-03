/**
 * iHeart NOLA — Site-wide vanilla JS enhancements
 * - Scroll-reveal animation observer
 * - Reading progress bar
 * - Smooth back-to-top
 */

// ---- Scroll Reveal ----
function initReveal() {
  const targets = document.querySelectorAll(
    '.post-card, .category-card, .category-item, .tag-cloud-item, .about-stat, .about-card'
  );
  if (!targets.length) return;

  targets.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach(el => io.observe(el));
}

// ---- Reading Progress Bar ----
function initProgressBar() {
  const article = document.querySelector('.post-content');
  if (!article) return;

  const bar = document.createElement('div');
  bar.id = 'reading-progress';
  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-label', 'Reading progress');
  bar.style.cssText = `
    position: fixed; top: 0; left: 0; z-index: 200;
    height: 3px; width: 0%;
    background: var(--gold);
    transition: width 100ms linear;
    box-shadow: 0 0 8px var(--gold);
  `;
  document.body.prepend(bar);

  const update = () => {
    const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
    const total = scrollHeight - clientHeight;
    const pct = total > 0 ? (scrollTop / total) * 100 : 0;
    bar.style.width = `${Math.min(100, pct)}%`;
    bar.setAttribute('aria-valuenow', String(Math.round(pct)));
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ---- Back to Top ----
function initBackToTop() {
  const btn = document.createElement('button');
  btn.id = 'back-to-top';
  btn.setAttribute('aria-label', 'Back to top');
  btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" stroke-width="2" width="20" height="20">
    <polyline points="18 15 12 9 6 15"/>
  </svg>`;
  btn.style.cssText = `
    position: fixed; bottom: 28px; right: 28px; z-index: 150;
    width: 44px; height: 44px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    color: var(--text-2);
    cursor: pointer;
    opacity: 0; pointer-events: none;
    transition: opacity 300ms, background 150ms, border-color 150ms, color 150ms, transform 150ms;
    box-shadow: var(--shadow-md);
  `;
  document.body.appendChild(btn);

  const toggle = () => {
    const visible = window.scrollY > 500;
    btn.style.opacity = visible ? '1' : '0';
    btn.style.pointerEvents = visible ? 'auto' : 'none';
  };

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  btn.addEventListener('mouseenter', () => {
    btn.style.background = 'var(--gold)';
    btn.style.borderColor = 'var(--gold)';
    btn.style.color = 'var(--text-inv)';
    btn.style.transform = 'translateY(-2px)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.background = 'var(--surface)';
    btn.style.borderColor = 'var(--border)';
    btn.style.color = 'var(--text-2)';
    btn.style.transform = 'none';
  });

  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
}

// ---- Staggered card animation delays ----
function initStagger() {
  const grids = document.querySelectorAll('.posts-grid, .categories-grid, .featured-grid');
  grids.forEach(grid => {
    const cards = grid.querySelectorAll('.reveal');
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 60}ms`;
    });
  });
}

// ---- Header scroll shadow ----
function initHeaderShadow() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const update = () => {
    header.style.boxShadow = window.scrollY > 8
      ? '0 2px 20px rgba(0,0,0,0.4)'
      : 'none';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ---- Init all ----
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initStagger();
  initProgressBar();
  initBackToTop();
  initHeaderShadow();
});
