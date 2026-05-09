/* ════════════════════════════════════
   SCRIPT — Junrel Envidiado Portfolio
════════════════════════════════════ */

/* ── Custom Cursor ── */
const ring = document.getElementById('cursorRing');
const dot  = document.getElementById('cursorDot');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.left  = mx + 'px';
  dot.style.top   = my + 'px';
});
function animCursor() {
  rx += (mx - rx) * 0.14;
  ry += (my - ry) * 0.14;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();
document.querySelectorAll('a,button,.proj-card,.hex,.sbadge').forEach(el => {
  el.addEventListener('mouseenter', () => ring.classList.add('hover'));
  el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
});

/* ── Navbar: scroll progress + active link + shadow ── */
const navbar   = document.getElementById('navbar');
const progress = document.getElementById('navProgress');
const sections = [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nav-link')];

window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  const maxScroll = document.body.scrollHeight - window.innerHeight;

  // Progress bar
  const pct = (sy / maxScroll) * 100;
  progress.style.width = pct + '%';

  // Shadow
  navbar.style.borderBottomColor = sy > 10
    ? 'rgba(184,150,46,.25)' : 'rgba(184,150,46,.1)';

  // Active section
  let current = '';
  sections.forEach(sec => {
    if (sy + 90 >= sec.offsetTop) current = sec.id;
  });
  navLinks.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
}, { passive: true });

/* ── Hamburger ── */
const hamburger = document.getElementById('hamburger');
const navList   = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navList.classList.toggle('open');
});
navList.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navList.classList.remove('open');
  });
});

/* ── Particle Canvas ── */
const canvas = document.getElementById('particleCanvas');
const ctx    = canvas.getContext('2d');
let W, H, particles = [];

function resize() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize, { passive: true });

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - .5) * .3;
    this.vy = (Math.random() - .5) * .3 - .2;
    this.r  = Math.random() * 1.4 + .3;
    this.a  = Math.random() * .4 + .05;
    this.life = Math.random();
    const roll = Math.random();
    this.color = roll < .4 ? '184,150,46' : roll < .7 ? '192,57,43' : '255,255,255';
  }
  update() {
    this.x += this.vx; this.y += this.vy;
    this.life -= .003;
    if (this.life <= 0 || this.y < -10) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.a * this.life * 2})`;
    ctx.fill();
  }
}
for (let i = 0; i < 100; i++) particles.push(new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const d  = Math.sqrt(dx*dx + dy*dy);
      if (d < 80) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(184,150,46,${.04 * (1 - d/80)})`;
        ctx.lineWidth = .5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animParticles);
}
animParticles();

/* ── 3D Tilt on Cards ── */
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    card.style.transform = `perspective(900px) rotateY(${x*10}deg) rotateX(${-y*8}deg) translateZ(8px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ── Hero card tilt ── */
const heroCard = document.getElementById('heroCard');
if (heroCard) {
  heroCard.addEventListener('mousemove', e => {
    const r = heroCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    heroCard.style.transform = `perspective(700px) rotateY(${x*16}deg) rotateX(${-y*12}deg)`;
  });
  heroCard.addEventListener('mouseleave', () => {
    heroCard.style.transform = '';
  });
}

/* ── Mac card tilt ── */
const macCard = document.getElementById('macCard');
if (macCard) {
  macCard.addEventListener('mousemove', e => {
    const r = macCard.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    macCard.style.transform = `perspective(800px) rotateY(${x*10}deg) rotateX(${-y*8}deg)`;
  });
  macCard.addEventListener('mouseleave', () => {
    macCard.style.transform = '';
  });
}

/* ── IntersectionObserver utility ── */
function observe(selector, callback, opts = {}) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { callback(e.target); obs.unobserve(e.target); } });
  }, { threshold: opts.threshold || .2, ...opts });
  document.querySelectorAll(selector).forEach(el => obs.observe(el));
}

/* ── Section titles ── */
observe('.sec-title', el => el.classList.add('vis'));

/* ── AOS elements ── */
observe('[data-aos]', el => {
  const delay = parseInt(el.getAttribute('data-delay') || 0);
  setTimeout(() => el.classList.add('vis'), delay);
}, { threshold: .12 });

/* ── Skill items ── */
observe('.skill-item', el => {
  const delay = parseInt(el.getAttribute('data-delay') || 0);
  setTimeout(() => {
    el.classList.add('vis');
    const prog = el.querySelector('.ski-prog');
    if (prog) {
      const pct = prog.getAttribute('data-pct');
      prog.querySelector('.sp-fill').style.width = pct + '%';
    }
  }, delay);
}, { threshold: .3 });

/* ── Project cards ── */
observe('.proj-card', el => {
  const delay = parseInt(el.getAttribute('data-delay') || 0);
  setTimeout(() => el.classList.add('vis'), delay);
}, { threshold: .1 });

/* ── Stat counters ── */
observe('.sn[data-target]', el => {
  const target = parseInt(el.getAttribute('data-target'));
  let current = 0;
  const step  = Math.ceil(target / 40);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + (target >= 10 ? '+' : '+');
    if (current >= target) clearInterval(timer);
  }, 40);
}, { threshold: .5 });

/* ── Glitch title periodic trigger ── */
const glitchEl = document.getElementById('glitchTitle');
if (glitchEl) {
  setInterval(() => {
    glitchEl.style.animation = 'none';
    glitchEl.offsetWidth;
    glitchEl.style.animation = '';
  }, 6000);
}

/* ── Contact send ── */
function handleSend() {
  const name  = document.getElementById('cname').value.trim();
  const email = document.getElementById('cemail').value.trim();
  const msg   = document.getElementById('cmsg').value.trim();
  const btn   = document.getElementById('sendBtn');

  if (!name || !email || !msg) {
    btn.style.animation = 'none';
    btn.offsetWidth;
    btn.style.animation = 'shake .4s ease';
    return;
  }
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);

  document.getElementById('cname').value  = '';
  document.getElementById('cemail').value = '';
  document.getElementById('cmsg').value   = '';
}

// Inject shake keyframes
const s = document.createElement('style');
s.textContent = `
@keyframes shake {
  0%,100%{transform:translateX(0);}
  20%{transform:translateX(-6px);}
  40%{transform:translateX(6px);}
  60%{transform:translateX(-4px);}
  80%{transform:translateX(4px);}
}`;
document.head.appendChild(s);

/* ── Smooth scroll offset for nav ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
    }
  });
});