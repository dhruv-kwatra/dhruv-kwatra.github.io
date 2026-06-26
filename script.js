/* ════════════════════════════════════════════════════
   DHRUV KWATRA — Portfolio Script (Fixed)
   ════════════════════════════════════════════════════ */

'use strict';

/* ── 1. LOADING SCREEN ─────────────────────────────── */
const loader = document.getElementById('loader');

function hideLoader() {
  loader.classList.add('hidden');
  document.body.style.overflow = '';
  // Start typing immediately after loader hides
  setTimeout(type, 300);
  // Run reveal on page load
  revealElements();
  triggerCounters();
}

// Hide loader after 1.8s max, or when page loads — whichever is first
const loaderTimer = setTimeout(hideLoader, 1800);
window.addEventListener('load', () => {
  clearTimeout(loaderTimer);
  hideLoader();
});


/* ── 2. STICKY NAV + ACTIVE LINK ──────────────────── */
const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
const backToTop = document.getElementById('backToTop');

function onScroll() {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  backToTop.classList.toggle('visible', window.scrollY > 400);

  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
  });

  triggerCounters();
  revealElements();
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', revealElements, { passive: true });


/* ── 3. HAMBURGER MENU ─────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinksEl.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', open);
  const spans = hamburger.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'translateY(7px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

navLinksEl.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
  });
});


/* ── 4. TYPING EFFECT ──────────────────────────────── */
const phrases = [
  'AI & ML Engineer',
  'LLM Developer',
  'Researcher',
  'Community Builder',
  'Future Tech Entrepreneur',
];

const typedEl    = document.getElementById('typedText');
let phraseIndex  = 0;
let charIndex    = 0;
let isDeleting   = false;
let typeTimeout  = null;

function type() {
  if (!typedEl) return;
  const current = phrases[phraseIndex];

  if (!isDeleting) {
    charIndex++;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      typeTimeout = setTimeout(type, 2000);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }

  const speed = isDeleting ? 40 : 85;
  typeTimeout = setTimeout(type, speed);
}


/* ── 5. SCROLL REVEAL ──────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

function revealElements() {
  const triggerBottom = window.innerHeight * 0.92;
  revealEls.forEach(el => {
    if (el.classList.contains('visible')) return;
    const top = el.getBoundingClientRect().top;
    if (top < triggerBottom) {
      // Find stagger index among siblings
      const siblings = Array.from(el.parentElement.children).filter(c => c.classList.contains('reveal'));
      const idx = siblings.indexOf(el);
      el.style.transitionDelay = `${Math.min(idx * 0.06, 0.4)}s`;
      el.classList.add('visible');
    }
  });
}


/* ── 6. STATS COUNTER ──────────────────────────────── */
const statNumbers     = document.querySelectorAll('.stat-number');
let countersStarted   = false;

function triggerCounters() {
  if (countersStarted) return;
  const statsSection = document.getElementById('stats');
  if (!statsSection) return;
  const rect = statsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.95) {
    countersStarted = true;
    statNumbers.forEach(el => animateCounter(el));
  }
}

function animateCounter(el) {
  const target   = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const start    = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }

  requestAnimationFrame(step);
}


/* ── 7. BACK TO TOP ────────────────────────────────── */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ── 8. SMOOTH ANCHOR SCROLL ───────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href   = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});


/* ── 9. SKILL TAG HOVER GLOW ───────────────────────── */
document.querySelectorAll('.skill-group').forEach(group => {
  group.addEventListener('mouseenter', () => {
    group.querySelectorAll('.skill-tags span').forEach((tag, i) => {
      setTimeout(() => {
        tag.style.background   = 'rgba(79,142,247,0.18)';
        tag.style.borderColor  = 'rgba(79,142,247,0.4)';
      }, i * 40);
    });
  });
  group.addEventListener('mouseleave', () => {
    group.querySelectorAll('.skill-tags span').forEach(tag => {
      tag.style.background  = '';
      tag.style.borderColor = '';
    });
  });
});


/* ── 10. PROJECT CARD TILT ─────────────────────────── */
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x    = (e.clientX - rect.left) / rect.width  - 0.5;
    const y    = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg) translateY(-3px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


/* ── 11. ACHIEVEMENT POP ANIMATION ─────────────────── */
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes achPop {
    0%   { transform: scale(0.88); opacity: 0.4; }
    100% { transform: scale(1);    opacity: 1; }
  }
`;
document.head.appendChild(styleSheet);

const achObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'achPop 0.45s cubic-bezier(0.34,1.56,0.64,1) forwards';
      achObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

document.querySelectorAll('.achievement-card').forEach(card => achObserver.observe(card));


/* ── 12. INITIAL RUN after DOM ready ───────────────── */
// Fallback: if loader was already hidden before scripts ran
if (document.readyState === 'complete') {
  hideLoader();
}
