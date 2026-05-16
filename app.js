// ===========================
//  FLOATING PETALS
// ===========================
const petalEmojis = ['🌸', '🌹', '❤️', '✨', '💕', '🌺', '🌷'];

function createPetal() {
  const container = document.getElementById('petals');
  const petal = document.createElement('div');
  petal.classList.add('petal');
  petal.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
  petal.style.left = Math.random() * 100 + 'vw';
  petal.style.fontSize = (10 + Math.random() * 14) + 'px';
  const dur = 8 + Math.random() * 10;
  petal.style.animationDuration = dur + 's';
  petal.style.animationDelay = (Math.random() * 3) + 's';
  petal.style.opacity = 0.2 + Math.random() * 0.45;
  container.appendChild(petal);
  setTimeout(() => petal.remove(), (dur + 3) * 1000);
}

setInterval(createPetal, 600);
for (let i = 0; i < 12; i++) setTimeout(createPetal, i * 180);


// ===========================
//  SCROLL REVEAL
// ===========================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), idx * 110);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


// ===========================
//  LIGHTBOX
// ===========================
function openLightbox(el) {
  const img = el.querySelector('img');
  document.getElementById('lb-img').src = img.src;
  document.getElementById('lb-cap').textContent = el.dataset.cap;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });


// ===========================
//  CURSOR TRAIL (desktop only)
// ===========================
if (window.matchMedia('(pointer: fine)').matches) {
  document.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.88) {
      const trail = document.createElement('div');
      trail.textContent = '♥';
      trail.style.cssText = `
        position: fixed; pointer-events: none; z-index: 9999;
        left: ${e.clientX - 5}px; top: ${e.clientY - 5}px;
        font-size: ${8 + Math.random() * 10}px;
        color: rgba(192,68,90,${0.4 + Math.random() * 0.4});
        transition: transform 1s ease, opacity 1s ease;
      `;
      document.body.appendChild(trail);
      requestAnimationFrame(() => {
        trail.style.transform = 'translateY(-38px) scale(0)';
        trail.style.opacity = '0';
      });
      setTimeout(() => trail.remove(), 1000);
    }
  });
}


// ===========================
//  PAGE TITLE CYCLE
// ===========================
const titles = ['Happy Birthday, Razan 🌹', '♥ I Love You ♥', 'You Are My Everything ✨', 'Forever Yours 🌸'];
let titleIdx = 0;
setInterval(() => {
  titleIdx = (titleIdx + 1) % titles.length;
  document.title = titles[titleIdx];
}, 3000);