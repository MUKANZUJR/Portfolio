/* ============================================================
   Mukanzu Royd | Portfolio — script.js
   ============================================================ */

/* ---- SCROLL EVENTS ---- */
window.addEventListener('scroll', () => {

  /* Scroll progress bar */
  const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  document.getElementById('scroll-progress').style.width = scrolled + '%';

  /* Back to top button */
  document.getElementById('back-top').classList.toggle('visible', window.scrollY > 400);

  /* Sticky header */
  document.getElementById('main-header').classList.toggle('scrolled', window.scrollY > 50);

  /* Active nav link highlighting */
  const sections = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
  sections.forEach(id => {
    const sec = document.getElementById(id);
    if (!sec) return;
    const top    = sec.offsetTop - 100;
    const bottom = top + sec.offsetHeight;
    if (window.scrollY >= top && window.scrollY < bottom) {
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) link.classList.add('active');
    }
  });
});

/* ---- HERO CANVAS PARTICLE NETWORK ---- */
const canvas = document.getElementById('hero-canvas');
const ctx    = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const PARTICLE_COUNT = 80;
const particles = [];

class Particle {
  constructor() { this.reset(); }

  reset() {
    this.x     = Math.random() * canvas.width;
    this.y     = Math.random() * canvas.height;
    this.vx    = (Math.random() - 0.5) * 0.4;
    this.vy    = (Math.random() - 0.5) * 0.4;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.r     = Math.random() * 1.5 + 0.5;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
      this.reset();
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(0,229,255,${this.alpha})`;
    ctx.fill();
  }
}

for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

function drawLines() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx   = particles[i].x - particles[j].x;
      const dy   = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(0,229,255,${0.08 * (1 - dist / 120)})`;
        ctx.lineWidth   = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  drawLines();
  requestAnimationFrame(animParticles);
}
animParticles();

/* ---- TYPING EFFECT ---- */
const phrases = [
  'Full-Stack Web Developer',
  'Systems Programmer',
  'Psycho-Social Counselor',
  'Youth Advocate & Humanitarian',
];

let phraseIdx = 0, charIdx = 0, deleting = false, pause = false;
const typedEl = document.getElementById('typed-text');

function typeLoop() {
  if (pause) { setTimeout(typeLoop, 1400); pause = false; return; }
  const current = phrases[phraseIdx];

  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) { pause = true; deleting = true; }
    setTimeout(typeLoop, 65);
  } else {
    typedEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting  = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
    setTimeout(typeLoop, 35);
  }
}
setTimeout(typeLoop, 600);

/* ---- SCROLL REVEAL (IntersectionObserver) ---- */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObs.observe(el));

/* ---- PROJECT FILTER ---- */
document.querySelectorAll('.filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.opacity       = show ? '1'       : '0.2';
      card.style.transform     = show ? ''        : 'scale(0.95)';
      card.style.pointerEvents = show ? ''        : 'none';
    });
  });
});

/* ---- HAMBURGER / MOBILE MENU ---- */
const ham       = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  ham.setAttribute('aria-expanded', ham.classList.contains('open'));
  mobileNav.classList.toggle('open');
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    ham.setAttribute('aria-expanded', 'false');
    ham.classList.remove('open');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ---- CONTACT FORM (opens the visitor's email app) ---- */
document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const val = id => document.getElementById(id).value.trim();
  const subject = val('f-subject') || 'Portfolio enquiry';
  const body = `${val('f-message')}\n\nFrom: ${val('f-name')} (${val('f-email')})`;
  window.location.href = `mailto:mukanzuroyd@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById('form-success').style.display = 'block';
});

/* ---- BACK TO TOP ---- */
document.getElementById('back-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---- PROJECTS DROPDOWN (click or tap) ---- */
const drop       = document.querySelector('.has-drop');
const dropToggle = drop.querySelector('.drop-toggle');
const setDrop = open => {
  drop.classList.toggle('open', open);
  dropToggle.setAttribute('aria-expanded', open);
};
dropToggle.addEventListener('click', e => {
  e.preventDefault();
  setDrop(!drop.classList.contains('open'));
});
document.addEventListener('click', e => {
  if (!dropToggle.contains(e.target)) setDrop(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setDrop(false);
});

const mobileDrop = document.querySelector('.mobile-drop');
mobileDrop.addEventListener('click', () => {
  const open = document.querySelector('.mobile-subs').classList.toggle('open');
  mobileDrop.setAttribute('aria-expanded', open);
});
