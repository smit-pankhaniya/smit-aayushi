/* SMIT ♥ Aayushi — emotional journey (no gamification) */

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

/* ── Mouse follower ── */
const mouseFollower = $('#mouseFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  mouseFollower.classList.add('visible');
});

function updateFollower() {
  followerX += (mouseX - followerX) * 0.15;
  followerY += (mouseY - followerY) * 0.15;
  mouseFollower.style.left = `${followerX}px`;
  mouseFollower.style.top = `${followerY}px`;
  requestAnimationFrame(updateFollower);
}
updateFollower();

/* ── Particles ── */
const canvas = $('#particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset(true);
  }
  reset(randomY = false) {
    this.x = Math.random() * canvas.width;
    this.y = randomY ? Math.random() * canvas.height : canvas.height + 10;
    this.size = Math.random() * 8 + 4;
    this.speed = Math.random() * 0.35 + 0.12;
    this.opacity = Math.random() * 0.18 + 0.04;
    this.drift = (Math.random() - 0.5) * 0.25;
    this.char = Math.random() > 0.85 ? '✦' : '♥';
  }
  update() {
    this.y -= this.speed;
    this.x += this.drift;
    if (this.y < -15) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = '#de8a8a';
    ctx.font = `${this.size}px serif`;
    ctx.fillText(this.char, this.x, this.y);
    ctx.restore();
  }
}

for (let i = 0; i < 22; i++) particles.push(new Particle());

(function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
})();

function gentleBurst(x, y, count = 12) {
  for (let i = 0; i < count; i++) {
    const p = new Particle();
    p.x = x + (Math.random() - 0.5) * 60;
    p.y = y + (Math.random() - 0.5) * 30;
    p.speed = Math.random() * 1.5 + 0.5;
    p.opacity = Math.random() * 0.35 + 0.15;
    p.size = Math.random() * 10 + 6;
    particles.push(p);
    setTimeout(() => {
      const idx = particles.indexOf(p);
      if (idx > -1) particles.splice(idx, 1);
    }, 2200);
  }
}

/* ── Intro typewriter ── */
const introLines = [
  'hey, Aayushi...',
  'i made something for you.',
  'not perfect. just... us.',
  'ready?'
];

function runTypewriter() {
  const el = $('#typewriter');
  let lineIdx = 0;
  let charIdx = 0;

  function type() {
    if (lineIdx >= introLines.length) {
      $('#beginBtn').classList.remove('hidden');
      return;
    }
    const line = introLines[lineIdx];
    if (charIdx < line.length) {
      el.textContent += line[charIdx];
      charIdx++;
      setTimeout(type, 50 + Math.random() * 35);
    } else if (lineIdx < introLines.length - 1) {
      setTimeout(() => {
        el.textContent = '';
        lineIdx++;
        charIdx = 0;
        type();
      }, 1300);
    } else {
      lineIdx++;
      setTimeout(type, 700);
    }
  }
  type();
}

runTypewriter();

$('#beginBtn').addEventListener('click', () => {
  $('#curtain').classList.add('gone');
  gentleBurst(window.innerWidth / 2, window.innerHeight / 2, 18);
});

/* ── Scroll reveals ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

$$('.reveal').forEach(el => revealObserver.observe(el));

/* Poem lines in beginning section */
const beginningWords = $('.beginning-words');
if (beginningWords) {
  const poemObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.4 });
  poemObserver.observe(beginningWords);
}

/* ── Shuffled memory pile ── */
const viewer = $('#memoryViewer');
const viewerImg = $('#viewerImg');
const viewerCaption = $('#viewerCaption');
const viewerNote = $('#viewerNote');
const memoryCards = $$('.memory-card');
let highestZ = 10;

// Shuffle and scatter the cards
function setupMemoryPile() {
  const container = document.getElementById('memoryPile');
  if (!container) return;
  
  const romanticElements = container.querySelectorAll('.romantic-element');
  romanticElements.forEach((el, index) => {
    const posX = 10 + Math.random() * 80; // 10-90%
    const posY = 10 + Math.random() * 80; // 10-90%
    const duration = 6 + Math.random() * 6; // 6-12s
    const delay = index * 0.5 + Math.random() * 1; // Staggered delay
    const rotation = (Math.random() - 0.5) * 40; // -20 to 20 degrees
    
    el.style.left = `${posX}%`;
    el.style.top = `${posY}%`;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${delay}s`;
    el.style.transform = `rotate(${rotation}deg)`;
  });
  
  const shuffled = [...memoryCards].sort(() => Math.random() - 0.5);
  
  shuffled.forEach((card, index) => {
    // Random rotation between -25 and 25 degrees (much more varied)
    const rotation = (Math.random() - 0.5) * 50;
    
    // Use percentage-based positioning for responsiveness, wider spread (less bounded)
    const posXPercent = 50 + (Math.random() - 0.5) * 70; // 15% to 85% from left
    const posYPercent = 50 + (Math.random() - 0.5) * 75; // 12.5% to 87.5% from top
    
    // Random float animation duration (5-9s), vertical offset (8-18px), and horizontal offset (3-10px)
    const floatDuration = 5 + Math.random() * 4;
    const floatOffset = 8 + Math.random() * 10;
    const floatX = 3 + Math.random() * 7;
    
    card.style.left = `${posXPercent}%`;
    card.style.top = `${posYPercent}%`;
    card.style.setProperty('--rotation', `${rotation}deg`);
    card.style.setProperty('--float-offset', `${floatOffset}px`);
    card.style.setProperty('--float-x', `${floatX}px`);
    card.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
    card.style.zIndex = index + 1;
    card.style.opacity = '0';
    card.style.transition = 'opacity 0.8s ease, transform 0.5s cubic-bezier(0.22,1,0.36,1), box-shadow 0.4s ease, z-index 0s';
    card.style.animationDelay = `${index * 0.35 + Math.random() * 0.4}s`; // Stagger float animations with more randomness
    card.style.animationDuration = `${floatDuration}s`; // Random float duration
    
    // Stagger the entrance with more randomness
    setTimeout(() => {
      card.style.opacity = '1';
    }, index * 100 + Math.random() * 100);
  });
}

// Wait for DOM to load and container to have dimensions
window.addEventListener('load', setupMemoryPile);

// Romantic text snippets for left/right positions
const romanticSnippets = [
  "you're my favorite dream",
  "my heart beats for you",
  "forever & always",
  "you complete me",
  "my everything",
  "all of me loves all of you",
  "you're my sunshine",
  "my one & only"
];

// Add interactions to each memory card
memoryCards.forEach(card => {
  // Click to bring to top and open viewer
  card.addEventListener('click', (e) => {
    // Bring card to front
    highestZ++;
    card.style.zIndex = highestZ;
    
    // Get random snippets
    const snippet1 = romanticSnippets[Math.floor(Math.random() * romanticSnippets.length)];
    let snippet2;
    do {
      snippet2 = romanticSnippets[Math.floor(Math.random() * romanticSnippets.length)];
    } while (snippet2 === snippet1);
    
    // Update viewer content
    viewerImg.src = card.querySelector('img').src;
    document.getElementById('viewerTextTop').textContent = card.dataset.caption;
    document.getElementById('viewerTextBottom').textContent = card.dataset.note;
    document.getElementById('viewerTextLeft').textContent = snippet1;
    document.getElementById('viewerTextRight').textContent = snippet2;
    
    // Open viewer
    viewer.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    gentleBurst(e.clientX, e.clientY, 20);
  });

  // Mouse move tilt effect
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      
      const rotateY = x * 8;
      const rotateX = -y * 6;
      
      card.style.transform = `translate(-50%, -50%) perspective(1000px) rotate(${rotation}deg) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.08)`;
      highestZ++;
      card.style.zIndex = highestZ;
    });

    // Reset on mouse leave
    card.addEventListener('mouseleave', () => {
      card.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
    });
});

function closeViewer() {
  viewer.classList.add('hidden');
  document.body.style.overflow = '';
}

$('.viewer-close').addEventListener('click', closeViewer);
viewer.querySelector('.viewer-backdrop').addEventListener('click', closeViewer);

/* ── Letter — gentle tap to open ── */
const waxSeal = $('.wax-seal');
const letterContents = $('#letterContents');
const letterWax = $('#letterWax');
let letterOpen = false;

function openLetter() {
  if (letterOpen) return;
  letterOpen = true;
  waxSeal.classList.add('opening');
  setTimeout(() => {
    letterWax.style.display = 'none';
    letterContents.classList.remove('hidden');
    gentleBurst(window.innerWidth / 2, window.innerHeight / 2, 15);
  }, 750);
}

waxSeal.addEventListener('click', openLetter);

/* ── Click interactions for names and hearts ── */
$$('.intro-name, .intro-heart, .sky-name, .sky-heart, .finale-heart, .finale-us span').forEach(el => {
  el.addEventListener('click', (e) => {
    gentleBurst(e.clientX, e.clientY, 16);
    mouseFollower.classList.add('pulse');
    setTimeout(() => mouseFollower.classList.remove('pulse'), 500);
  });
});

/* ── Heart rain for finale ── */
function heartRain() {
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const p = new Particle();
      p.x = Math.random() * canvas.width;
      p.y = -20;
      p.speed = Math.random() * 2 + 1;
      p.opacity = Math.random() * 0.5 + 0.2;
      p.size = Math.random() * 10 + 6;
      p.char = '♥';
      particles.push(p);
      setTimeout(() => {
        const idx = particles.indexOf(p);
        if (idx > -1) particles.splice(idx, 1);
      }, 3000 + Math.random() * 2000);
    }, i * 40);
  }
}

/* ── Finale hug button with heart rain ── */
$('#hugBtn').addEventListener('click', () => {
  $('#hugMsg').classList.remove('hidden');
  $('#hugBtn').style.display = 'none';
  heartRain();
  heartRain();
  setTimeout(heartRain, 300);
});

/* ── Subtle parallax on scroll ── */
window.addEventListener('scroll', () => {
  const scroll = window.scrollY;
  const introHeart = $('.intro-heart');
  if (introHeart) {
    introHeart.style.transform = `translateY(${scroll * 0.08}px) scale(${1 + scroll * 0.0001})`;
  }
  const introOrbs = $$('.orb');
  introOrbs.forEach((orb, i) => {
    orb.style.transform = `translate(${scroll * 0.02 * (i % 2 === 0 ? 1 : -1)}px, ${scroll * 0.015}px) scale(${1 + scroll * 0.00005})`;
  });
  const floatingStars = $$('.floating-stars span');
  floatingStars.forEach((star, i) => {
    const offset = (i % 3 + 1) * 0.01;
    star.style.transform = `translateY(${scroll * offset}px)`;
  });
}, { passive: true });
