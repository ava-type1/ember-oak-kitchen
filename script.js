// ====== NAV ======
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ====== MENU TABS ======
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.menu-panel').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.getElementById('tab-' + tab.dataset.tab).classList.add('active');
  });
});

// ====== PARTICLES ======
const particlesEl = document.getElementById('particles');
function createParticles() {
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      bottom:-10px;
      animation-duration:${Math.random()*6+6}s;
      animation-delay:${Math.random()*8}s;
    `;
    particlesEl.appendChild(p);
  }
}
createParticles();

// ====== SCROLL REVEAL ======
const revealEls = document.querySelectorAll('.section-label, .section-title, .section-subtitle, .menu-tabs, .menu-panel.active, .about-image, .about-text, .hours-info, .hours-map, .reserve-info, .reserve-form-wrap, .about-stats, .reserve-features');
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => observer.observe(el));

// ====== DATE DEFAULT ======
const dateInput = document.getElementById('date');
if (dateInput) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.min = tomorrow.toISOString().split('T')[0];
  dateInput.value = tomorrow.toISOString().split('T')[0];
}

// ====== FORM ======
const form = document.getElementById('reserveForm');
if (form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const origText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(r => {
      if (r.ok) {
        btn.textContent = '✓ Reservation Requested!';
        btn.style.background = '#4caf50';
        form.reset();
        setTimeout(() => { btn.textContent = origText; btn.style.background = ''; btn.disabled = false; }, 4000);
      } else {
        throw new Error();
      }
    }).catch(() => {
      btn.textContent = 'Error — Try Again';
      btn.style.background = '#e53935';
      btn.disabled = false;
      setTimeout(() => { btn.textContent = origText; btn.style.background = ''; }, 3000);
    });
  });
}

// ====== DUPLICATE GALLERY FOR INFINITE SCROLL ======
const track = document.querySelector('.gallery-track');
if (track) { track.innerHTML += track.innerHTML; }
