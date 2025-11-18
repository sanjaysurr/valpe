import './style.css';

// === Mobile Menu Toggle ===
// Wait for DOM to be ready (ES modules are deferred, but ensure elements exist)
function initMobileMenu() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!navToggle || !navMenu) {
    console.error('Mobile menu elements not found');
    return;
  }

  console.log('Mobile menu initialized');
  
  // Close menu when clicking outside
  let justToggled = false;
  
  // Toggle menu on button click
  navToggle.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    justToggled = true;
    setTimeout(() => { justToggled = false; }, 100);
    
    const isActive = navMenu.classList.contains('active');
    
    if (isActive) {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      document.body.style.overflow = '';
    } else {
      navMenu.classList.add('active');
      navToggle.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
    
    console.log('Menu toggled, isActive:', !isActive);
  });

  // Close menu when clicking on links
  const menuLinks = navMenu.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      navToggle.classList.remove('active');
      document.body.style.overflow = '';
    });
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', function(e) {
    if (justToggled) return;
    
    if (navMenu.classList.contains('active')) {
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
      }
    }
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMobileMenu);
} else {
  // DOM is already ready
  initMobileMenu();
}

// === Scroll Animations: General Fade-Up ===
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-show');
      fadeObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
});


function initReveal() {
  const sections = document.querySelectorAll('section');
  sections.forEach(sec => {
    sec.classList.add('reveal-init');
    fadeObserver.observe(sec);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initReveal);
} else {
  initReveal();
}



function initStaggerReveals() {
  const selectors = [
    '.matrix-stage',
    '.service-card-v2',
    '.team-member',
    '.contact-item',
    '.case-card-v2',
    '.stat'
  ];
  const items = document.querySelectorAll(selectors.join(','));
  let idx = 0;
  items.forEach(el => {
    el.classList.add('reveal-init');
    el.style.transitionDelay = `${(idx % 8) * 90}ms`;
    fadeObserver.observe(el);
    idx += 1;
  });
}

function animateCount(el, to) {
  const duration = 1800;
  const start = performance.now();
  const from = 0;
  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = from + (to - from) * eased;
    el.textContent = formatNumber(val, el.dataset.suffix || '', el.dataset.prefix || '');
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function formatNumber(n, suffix, prefix) {
  const isInt = Math.abs(n - Math.round(n)) < 0.001;
  const base = isInt ? Math.round(n).toString() : n.toFixed(1);
  return `${prefix}${base}${suffix}`;
}

function initCountUp() {
  const values = document.querySelectorAll('.stat .stat-value');
  if (!values.length) return;
  values.forEach(el => {
    const raw = el.textContent.trim();
    const match = raw.match(/([-+]?\d*\.?\d+)/);
    const number = match ? parseFloat(match[1]) : 0;
    const prefix = raw.startsWith(match ? match[1] : '') ? '' : raw.slice(0, raw.indexOf(match ? match[1] : ''));
    const suffix = raw.replace(prefix, '').replace(match ? match[1] : '', '');
    el.dataset.prefix = prefix;
    el.dataset.suffix = suffix;
    el.dataset.target = String(number);
    el.textContent = `${prefix}0${suffix}`;
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target || '0');
        animateCount(el, target);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.3, rootMargin: '0px' });

  values.forEach(el => obs.observe(el));
}

function initEffects() {
  initStaggerReveals();
  initCountUp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initEffects);
} else {
  initEffects();
}

