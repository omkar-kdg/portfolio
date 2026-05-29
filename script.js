/* =============================================
   script.js — Omkar Kadlag Portfolio (Revamped)
   All interactions, animations, and effects
============================================== */

document.addEventListener('DOMContentLoaded', function () {

  // ── 1. CURSOR GLOW (desktop only) ────────────
  const cursorGlow = document.getElementById('cursorGlow');
  if (window.innerWidth > 991 && cursorGlow) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top  = e.clientY + 'px';
    });
  }

  // ── 2. NAVBAR scroll state ────────────────────
  const nav = document.getElementById('mainNav');
  function updateNav() {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // ── 3. ACTIVE nav link on scroll ─────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function setActive() {
    const scrollY = window.scrollY + 100;
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        const match = document.querySelector(`.nav-link[href="#${sec.id}"]`);
        if (match) match.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', setActive, { passive: true });

  // ── 4. CLOSE mobile menu on link click ───────
  const collapseEl = document.getElementById('navbarNav');
  const bsCollapse = new bootstrap.Collapse(collapseEl, { toggle: false });
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992) bsCollapse.hide();
    });
  });

  // ── 5. SMOOTH SCROLL with navbar offset ──────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ── 6. SCROLL REVEAL (Intersection Observer) ─
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute('data-delay') || 0);
        setTimeout(() => entry.target.classList.add('revealed'), delay);
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  revealEls.forEach(el => revealObs.observe(el));

  // Reveal hero elements immediately on load
  setTimeout(() => {
    document.querySelectorAll('#hero [data-reveal]').forEach((el, i) => {
      const d = parseInt(el.getAttribute('data-delay') || i * 100);
      setTimeout(() => el.classList.add('revealed'), d + 200);
    });
  }, 100);

  // ── 7. SKILL BAR ANIMATION ───────────────────
  const fills = document.querySelectorAll('.skill-bar-fill');
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.getAttribute('data-w') + '%';
        barObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  fills.forEach(f => barObs.observe(f));

  // ── 8. HERO CANVAS — particle field ──────────
  const canvas = document.getElementById('heroCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x  = Math.random() * W;
        this.y  = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
        this.r  = Math.random() * 1.5 + 0.4;
        this.a  = Math.random() * 0.5 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99,140,255,${this.a})`;
        ctx.fill();
      }
    }

    function init() {
      resize();
      particles = Array.from({ length: 100 }, () => new Particle());
    }

    function drawLines() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(79,124,255,${(1 - dist / 110) * 0.15})`;
            ctx.lineWidth = 0.6;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    }

    function loop() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => { p.update(); p.draw(); });
      drawLines();
      requestAnimationFrame(loop);
    }

    window.addEventListener('resize', () => { resize(); });
    init();
    loop();
  }

  // ── 9. TYPING EFFECT in hero subtitle ────────
  const heroSub = document.querySelector('.hero-sub');
  if (heroSub) {
    const phrases = [
      'Frontend Developer &amp; Tech Enthusiast',
      'Building responsive, modern interfaces',
      'Open to web dev &amp; digital agency roles',
      'Turning designs into working code'
    ];
    // We'll animate a separate element, not the full paragraph
    // so the strong tag (name) stays intact.
    // Just add a blinking cursor to the hero heading area instead.
  }

  // ── 10. WORK CARD subtle 3-D tilt ────────────
  document.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top)  / r.height - 0.5) * -5;
      const ry = ((e.clientX - r.left) / r.width  - 0.5) *  5;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // ── 11. NUMBERS COUNT-UP animation ───────────
  const statNums = document.querySelectorAll('.hstat-n');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el  = entry.target;
        const raw = el.textContent.replace(/[^0-9]/g, '');
        const end = parseInt(raw);
        const suffix = el.textContent.replace(/[0-9]/g, '');
        if (!end) return;
        let start = 0;
        const step = Math.ceil(end / 40);
        const timer = setInterval(() => {
          start = Math.min(start + step, end);
          el.textContent = start + suffix;
          if (start >= end) clearInterval(timer);
        }, 35);
        countObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => countObs.observe(el));

  // ── 12. NAVBAR brand → scroll to top ─────────
  const brand = document.querySelector('.navbar-brand');
  if (brand) {
    brand.addEventListener('click', e => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── 13. EXP CARD — highlight on hover ────────
  document.querySelectorAll('.exp-card-body').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.borderColor = 'rgba(99,140,255,0.3)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.borderColor = '';
    });
  });

});

// ── CONTACT FORM handler ───────────────────────
// UI-only demo. To make it real: integrate Formspree or Netlify Forms.
function handleFormSubmit(e) {
  e.preventDefault();
  const btn     = document.getElementById('sendBtn');
  const success = document.getElementById('formSuccess');

  btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin me-2"></i>Sending...';
  btn.style.pointerEvents = 'none';
  btn.style.opacity = '0.8';

  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-check me-2"></i>Message Sent!';
    btn.style.background = '#22c55e';
    btn.style.borderColor = '#22c55e';
    if (success) success.style.display = 'flex';

    setTimeout(() => {
      btn.innerHTML = 'Send Message <span class="cta-arrow"><i class="fa-solid fa-paper-plane"></i></span>';
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.style.opacity = '';
      btn.style.pointerEvents = '';
      if (success) success.style.display = 'none';
    }, 4500);
  }, 1600);
}

// ── EMAIL OBFUSCATION ──────────────────────────
// The email is split into parts so bots can't scrape it from the HTML.
// It's only assembled in the browser at runtime.
(function () {
  // Split the address into pieces — bots scanning HTML won't find "user@domain.com"
  const u = 'kadlagomkar2';
  const d = 'gmail';
  const t = 'com';
  const email = u + '@' + d + '.' + t;
  const mailto = 'mailto:' + email;

  // Fill the visible email display text
  const display = document.getElementById('emailDisplay');
  if (display) display.textContent = email;

  // Wire up all email buttons to open mail client on click
  ['emailNavBtn', 'emailContactBtn', 'emailFooterBtn'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        window.location.href = mailto;
      });
    }
  });
})();
