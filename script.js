/* ==========================================================================
   ROMANTIC LOVE LETTER WEBSITE - MASTER 3D ANIMATIC SCRIPT
   Handles: 3D Card Tilting & Specular Sheen, Cursor Sparkle Trail, 3D Petals,
   Secret Password, Canvas Golden Spiral Flower Bloom, Sequential Welcome Reveal,
   Scroll Entrance Animations, Timeline Modals, and Local Storage Notes.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  initAmbientParticles();
  init3DPetals();
  initCursorSparkleTrail();
  init3DTiltCards();
  initScrollReveals();
  initAudioToggle();
  initLockForm();
  initFlipCards();
  loadSavedNotes();
}

/* ==========================================================================
   1. 3D INTERACTIVE CARD TILT & SPECULAR LIGHT SHEEN ENGINE
   ========================================================================== */
function init3DTiltCards() {
  const cards = document.querySelectorAll('[data-tilt]');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Max 3D tilt angles
      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`;

      // Specular sheen light position
      const mouseXPercent = (x / rect.width) * 100;
      const mouseYPercent = (y / rect.height) * 100;
      card.style.setProperty('--mouse-x', `${mouseXPercent}%`);
      card.style.setProperty('--mouse-y', `${mouseYPercent}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
    });
  });
}

/* ==========================================================================
   2. CONTINUOUS 3D FALLING ROSE PETALS GENERATOR
   ========================================================================== */
function init3DPetals() {
  const container = document.getElementById('petals-3d-container');
  if (!container) return;

  const petalCount = 20;
  for (let i = 0; i < petalCount; i++) {
    const p = document.createElement('div');
    p.className = 'petal-3d-item';
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDelay = `${Math.random() * 12}s`;
    p.style.animationDuration = `${Math.random() * 8 + 10}s`;
    
    // Randomize petal shape & color gradient
    const scale = 0.6 + Math.random() * 0.6;
    p.style.transform = `scale(${scale})`;
    container.appendChild(p);
  }
}

/* ==========================================================================
   3. GOLDEN CURSOR SPARKLE TRAIL CANVAS
   ========================================================================== */
function initCursorSparkleTrail() {
  const canvas = document.getElementById('cursor-trail-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  let mouse = { x: -100, y: -100 };

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;

    // Spawn sparkles under mouse
    for (let i = 0; i < 2; i++) {
      particles.push({
        x: mouse.x,
        y: mouse.y,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5 - 0.5,
        size: Math.random() * 3 + 2,
        color: Math.random() > 0.4 ? '#E5C158' : '#B76E79',
        life: 1,
        decay: Math.random() * 0.02 + 0.015
      });
    }
  });

  function renderTrail() {
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(renderTrail);
  }

  renderTrail();
}

/* ==========================================================================
   4. 3D SCROLL ENTRANCE REVEAL SYSTEM
   ========================================================================== */
function initScrollReveals() {
  const reveals = document.querySelectorAll('.scroll-reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.15 });

  reveals.forEach(el => observer.observe(el));
}

/* ==========================================================================
   5. AMBIENT PARTICLES
   ========================================================================== */
function initAmbientParticles() {
  const container = document.getElementById('ambient-particle-container');
  if (!container) return;

  const particleCount = 28;
  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 8 + 4;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDelay = `${Math.random() * 12}s`;
    p.style.animationDuration = `${Math.random() * 8 + 10}s`;
    container.appendChild(p);
  }
}

/* ==========================================================================
   6. AUDIO TOGGLE CONTROL
   ========================================================================== */
function initAudioToggle() {
  const btn = document.getElementById('audio-toggle-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isPlaying = window.romanticAudio.toggle();
    if (isPlaying) {
      btn.classList.add('playing');
      btn.querySelector('.audio-text').textContent = 'Music: Playing';
    } else {
      btn.classList.remove('playing');
      btn.querySelector('.audio-text').textContent = 'Ambient Piano';
    }
  });
}

/* ==========================================================================
   7. SCREEN 1: LOCK & PASSWORD SYSTEM (SECRET CODE: 703208)
   ========================================================================== */
const SECRET_CODE = "703208";

function initLockForm() {
  const form = document.getElementById('lock-form');
  const input = document.getElementById('secret-code-input');
  const errorMsg = document.getElementById('lock-error-msg');
  const lockCard = document.querySelector('.lock-card');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value.trim();

    if (val === SECRET_CODE) {
      errorMsg.textContent = "";
      unlockSequence();
    } else {
      // Trigger Shake animation
      lockCard.classList.remove('shake-anim');
      void lockCard.offsetWidth; // Trigger reflow
      lockCard.classList.add('shake-anim');

      errorMsg.textContent = "That's not our secret code yet, try again my love ❤️";
      input.value = "";
      input.focus();
    }
  });
}

function unlockSequence() {
  const lockCard = document.querySelector('.lock-card');
  const flashOverlay = document.getElementById('flash-overlay');
  const lockScreen = document.getElementById('lock-screen');

  // Play unlock audio chime
  if (window.romanticAudio) {
    window.romanticAudio.playUnlockSFX();
    if (!window.romanticAudio.isPlaying) {
      window.romanticAudio.startAmbient();
      const btn = document.getElementById('audio-toggle-btn');
      if (btn) {
        btn.classList.add('playing');
        btn.querySelector('.audio-text').textContent = 'Music: Playing';
      }
    }
  }

  // 1. Play padlock SVG unlock animation
  lockCard.classList.add('unlocking');

  // 2. Flash to white after 800ms
  setTimeout(() => {
    flashOverlay.classList.add('active');

    setTimeout(() => {
      lockScreen.classList.add('hidden');
      flashOverlay.classList.remove('active');

      // 3. Trigger Canvas Magical Flower Spiral Bloom
      startFlowerSpiralAnimation();
    }, 400);
  }, 800);
}

/* ==========================================================================
   8. SCREEN 2: MAGICAL CANVAS FLOWER BLOOM (GOLDEN SPIRAL)
   ========================================================================== */
function startFlowerSpiralAnimation() {
  const canvas = document.getElementById('flower-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.classList.add('active');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const flowers = [];
  const petals = [];
  const maxFlowers = 220;
  const centerX = width / 2;
  const centerY = height / 2;

  const colors = [
    { main: '#F7D6D0', accent: '#B76E79', center: '#E5C158' },
    { main: '#FFF0F3', accent: '#E8C5C8', center: '#DFB15B' },
    { main: '#E6E0F8', accent: '#B8A6E6', center: '#F3E5AB' },
    { main: '#FDF2F0', accent: '#F7D6D0', center: '#E5C158' }
  ];

  let frameCount = 0;
  let phase = 'spiral';

  for (let i = 0; i < maxFlowers; i++) {
    const angle = i * 0.45;
    const radius = 18 * Math.sqrt(i) * 1.8;
    
    flowers.push({
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
      targetScale: 0.6 + Math.random() * 0.7,
      scale: 0,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.02,
      spawnFrame: i * 1.6,
      color: colors[i % colors.length],
      type: i % 3,
      opacity: 1
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    frameCount++;

    if (phase === 'spiral' || phase === 'hold') {
      let allBloomed = true;

      flowers.forEach(f => {
        if (frameCount >= f.spawnFrame) {
          if (f.scale < f.targetScale) {
            f.scale += (f.targetScale - f.scale) * 0.08;
            allBloomed = false;
          }
          f.rotation += f.rotSpeed;
          drawFlower(ctx, f);
        } else {
          allBloomed = false;
        }
      });

      if (allBloomed && frameCount > 300) {
        phase = 'hold';
      }

      if (frameCount > 380) {
        phase = 'dissolve';
        flowers.forEach(f => {
          for (let p = 0; p < 8; p++) {
            petals.push({
              x: f.x + (Math.random() - 0.5) * 40,
              y: f.y + (Math.random() - 0.5) * 40,
              vx: (Math.random() - 0.5) * 2.5,
              vy: Math.random() * 2 + 1.2,
              scale: f.scale * (0.3 + Math.random() * 0.4),
              rotation: Math.random() * Math.PI * 2,
              rotSpeed: (Math.random() - 0.5) * 0.04,
              color: f.color.main,
              opacity: 1
            });
          }
        });
      }
    }

    if (phase === 'dissolve') {
      let alivePetals = 0;
      petals.forEach(p => {
        if (p.opacity > 0) {
          alivePetals++;
          p.x += p.vx + Math.sin(frameCount * 0.03) * 0.8;
          p.y += p.vy;
          p.rotation += p.rotSpeed;
          p.opacity -= 0.007;

          drawSinglePetal(ctx, p);
        }
      });

      if (alivePetals === 0 || frameCount > 520) {
        canvas.classList.remove('active');
        showWelcomeScreen();
        return;
      }
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}

function drawFlower(ctx, f) {
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.scale(f.scale, f.scale);
  ctx.rotate(f.rotation);
  ctx.globalAlpha = f.opacity;

  ctx.shadowColor = 'rgba(183, 110, 121, 0.25)';
  ctx.shadowBlur = 12;

  const petalCount = f.type === 0 ? 8 : (f.type === 1 ? 5 : 12);

  for (let layer = 2; layer >= 1; layer--) {
    const layerScale = layer === 2 ? 1 : 0.65;
    for (let i = 0; i < petalCount; i++) {
      const angle = (i * 2 * Math.PI) / petalCount + (layer * 0.2);
      ctx.save();
      ctx.rotate(angle);
      ctx.scale(layerScale, layerScale);

      ctx.fillStyle = layer === 2 ? f.color.main : f.color.accent;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-25, -45, 25, -45, 0, 0);
      ctx.fill();

      ctx.restore();
    }
  }

  ctx.shadowBlur = 0;
  ctx.fillStyle = f.color.center;
  ctx.beginPath();
  ctx.arc(0, 0, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawSinglePetal(ctx, p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(p.scale, p.scale);
  ctx.rotate(p.rotation);
  ctx.globalAlpha = Math.max(0, p.opacity);

  ctx.fillStyle = p.color;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(-15, -30, 15, -30, 0, 0);
  ctx.fill();

  ctx.restore();
}

/* ==========================================================================
   9. SCREEN 3: SEQUENTIAL WELCOME MESSAGE
   ========================================================================== */
function showWelcomeScreen() {
  const welcomeScreen = document.getElementById('welcome-screen');
  const lines = document.querySelectorAll('.welcome-line');
  const skipBtn = document.getElementById('skip-welcome-btn');

  if (!welcomeScreen) return;

  welcomeScreen.classList.remove('hidden');

  lines.forEach((line, index) => {
    setTimeout(() => {
      line.classList.add('visible');
    }, 600 + index * 1400);
  });

  setTimeout(() => {
    welcomeScreen.classList.add('all-visible');
  }, 600 + lines.length * 1400);

  const autoTimer = setTimeout(() => {
    transitionToMainWebsite();
  }, 14000);

  skipBtn.addEventListener('click', () => {
    clearTimeout(autoTimer);
    transitionToMainWebsite();
  });
}

function transitionToMainWebsite() {
  const welcomeScreen = document.getElementById('welcome-screen');
  const mainWebsite = document.getElementById('main-website');

  welcomeScreen.style.opacity = '0';

  setTimeout(() => {
    welcomeScreen.classList.add('hidden');
    mainWebsite.classList.remove('hidden');
    void mainWebsite.offsetWidth;
    mainWebsite.classList.add('visible');
  }, 1200);
}

/* ==========================================================================
   10. MAIN WEBSITE INTERACTIVE FEATURES
   ========================================================================== */

// Memory Modal
const memoryDetails = {
  met: {
    title: "The First Time We Met",
    subtitle: "A day painted in golden memories",
    body: "I can still recall what you were wearing, the sound of your laugh, and the immediate warmth I felt around you. It felt as if time stood still for a split second just so my heart could take a picture of you."
  },
  date: {
    title: "Our First Official Date",
    subtitle: "Butterflies, nervous smiles & pure joy",
    body: "I was so nervous before meeting you, but within five minutes of talking, all my worries melted away. We talked for hours until the venue started closing, and I never wanted the night to end."
  },
  realization: {
    title: "When I Realized I Loved You",
    subtitle: "The quiet moment everything became clear",
    body: "It wasn't a loud epiphany—it was a quiet, serene moment when I looked at you laughing and realized: 'This is the person I want to care for, protect, and stand beside for the rest of my days.'"
  },
  storms: {
    title: "Overcoming Storms Together",
    subtitle: "Learning, growing, and loving deeper",
    body: "Relationships aren't always easy, and I've made mistakes along the way. But seeing how we talk through our flaws and fight FOR each other rather than against each other proved how irreplaceable our bond is."
  },
  today: {
    title: "Today & Forever",
    subtitle: "Choosing you every single sunrise",
    body: "Every day with you is a gift. I promise to keep learning you, surprising you, holding your hand through life's adventures, and loving you unconditionally."
  }
};

function openMemoryModal(key) {
  const modal = document.getElementById('memory-modal');
  const area = document.getElementById('modal-content-area');
  const data = memoryDetails[key];

  if (!modal || !data) return;

  area.innerHTML = `
    <span class="timeline-date">${data.subtitle}</span>
    <h3 style="font-family: var(--font-serif); font-size: 1.8rem; margin: 8px 0 16px; color: var(--rose-gold-dark);">${data.title}</h3>
    <p style="font-size: 1.05rem; color: var(--text-primary); line-height: 1.7;">${data.body}</p>
  `;

  modal.classList.remove('hidden');
}

function closeMemoryModal(e) {
  const modal = document.getElementById('memory-modal');
  if (modal) modal.classList.add('hidden');
}

// Flip Cards Mobile Tap Support
function initFlipCards() {
  const cards = document.querySelectorAll('.flip-card');
  cards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });
}

// Personal Response Note Storage
function togglePersonalNoteEditor() {
  const drawer = document.getElementById('personal-note-drawer');
  if (drawer) drawer.classList.toggle('hidden');
}

function savePersonalNote() {
  const input = document.getElementById('personal-note-input');
  const msg = document.getElementById('note-saved-msg');
  const val = input.value.trim();

  if (!val) return;

  const notes = JSON.parse(localStorage.getItem('love_letter_notes') || '[]');
  notes.push({ text: val, date: new Date().toLocaleDateString() });
  localStorage.setItem('love_letter_notes', JSON.stringify(notes));

  input.value = '';
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 3000);

  loadSavedNotes();
}

function loadSavedNotes() {
  const container = document.getElementById('saved-notes-container');
  if (!container) return;

  const notes = JSON.parse(localStorage.getItem('love_letter_notes') || '[]');
  container.innerHTML = notes.map(n => `
    <div class="saved-note-card">
      <p>"${n.text}"</p>
      <span style="font-size:0.75rem; color:var(--text-light); display:block; margin-top:4px;">${n.date}</span>
    </div>
  `).join('');
}

// Shared Future Cards Toggle
function toggleDreamCheck(card) {
  card.classList.toggle('promised');
  const label = card.querySelector('.status-label');
  const heart = card.querySelector('.heart-checkbox');

  if (card.classList.contains('promised')) {
    label.textContent = "Promised & Sealed ❤️";
    heart.textContent = "❤️";
    if (window.romanticAudio) window.romanticAudio.playHeartBurstSFX();
  } else {
    label.textContent = "Click to mark as our promise";
    heart.textContent = "♡";
  }
}

// Interactive Heart Burst Effect
function triggerHeartBurst(event) {
  if (window.romanticAudio) window.romanticAudio.playHeartBurstSFX();

  const count = 18;
  const clickX = event.clientX || window.innerWidth / 2;
  const clickY = event.clientY || window.innerHeight / 2;

  const hearts = ['❤️', '💖', '🌸', '✨', '💕', '🌹'];

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart-burst-particle';
    heart.textContent = hearts[i % hearts.length];

    const dx = (Math.random() - 0.5) * 300;
    const dy = (Math.random() - 0.7) * 350;
    const rot = (Math.random() - 0.5) * 360;

    heart.style.left = `${clickX}px`;
    heart.style.top = `${clickY}px`;
    heart.style.setProperty('--dx', `${dx}px`);
    heart.style.setProperty('--dy', `${dy}px`);
    heart.style.setProperty('--rot', `${rot}deg`);

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 1800);
  }
}
