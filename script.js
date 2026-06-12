/* ─── SCROLL REVEAL (Efectos de entrada suave) ─── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('on');
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ─── MOBILE NAV (Menú Hamburguesa) ───────────────── */
const toggle   = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const spans    = toggle ? [...toggle.querySelectorAll('span')] : [];

function closeNav() {
  if (!navLinks) return;
  navLinks.classList.remove('open');
  if (spans.length === 3) {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
}

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    if (open && spans.length === 3) {
      spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      closeNav();
    }
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));
}

/* ─── ACTIVE NAV LINK ON SCROLL ──────────────────── */
const secs    = document.querySelectorAll('section[id]');
const navAs   = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => {
    if (window.scrollY >= s.offsetTop - 150) {
      cur = s.id;
    }
  });
  navAs.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--cyan)' : '';
  });
}, { passive: true });

/* ─── DINAMIC FOOTER YEAR ────────────────────────── */
const yr = document.getElementById('year');
if (yr) yr.textContent = new Date().getFullYear();

/* ─── SMOOTH ANCHOR SCROLLING ───────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const targetId = a.getAttribute('href');
    if (targetId === '#') return;
    const t = document.querySelector(targetId);
    if (t) { 
      e.preventDefault(); 
      t.scrollIntoView({ behavior: 'smooth' }); 
    }
  });
});

/* ─── SKILL CARD 3D TILT EFFECT ──────────────────── */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) - 0.5;
    const y = ((e.clientY - r.top) / r.height) - 0.5;
    
    // Rotación suave basada en la posición del puntero
    card.style.transform = `perspective(1000px) rotateX(${y * -12}deg) rotateY(${x * 12}deg) translateY(-3px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});