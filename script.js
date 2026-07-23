/**
 * NUESTRA HISTORIA DE AMOR - FASES 1, 2, 3, AUDIO & FLORES ANIMADAS GITHUB
 * Script Principal: Reproductor Audio, Canvas de Flores Amarillas & Rosas Procedurales (GitHub style),
 * Conteo Dinámico Fluido, Polaroid 3D, Sobre Multi-Foto, Raspa Dual y Conteo Progresivo.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 0. REPRODUCTOR DE AUDIO Y FADE-IN
  // ==========================================
  const bgMusic = document.getElementById('bg-music');
  const audioControlBtn = document.getElementById('audio-control-btn');
  let isMusicPlaying = false;
  let fadeInterval = null;

  function fadeInAudio(targetVolume = 0.75, durationMs = 3000) {
    if (!bgMusic) return;

    if (fadeInterval) clearInterval(fadeInterval);

    bgMusic.volume = 0;
    const playPromise = bgMusic.play();

    if (playPromise !== undefined) {
      playPromise.then(() => {
        isMusicPlaying = true;
        if (audioControlBtn) audioControlBtn.classList.add('playing');

        const stepTime = 50;
        const volumeIncrement = targetVolume / (durationMs / stepTime);

        fadeInterval = setInterval(() => {
          if (bgMusic.volume + volumeIncrement < targetVolume) {
            bgMusic.volume += volumeIncrement;
          } else {
            bgMusic.volume = targetVolume;
            clearInterval(fadeInterval);
          }
        }, stepTime);

      }).catch(err => {
        console.log("Autoplay bloqueado por el navegador hasta interacción del usuario:", err);
      });
    }
  }

  function toggleAudio() {
    if (!bgMusic) return;

    if (isMusicPlaying) {
      bgMusic.pause();
      isMusicPlaying = false;
      if (audioControlBtn) {
        audioControlBtn.classList.remove('playing');
        const textSpan = audioControlBtn.querySelector('.audio-status-text');
        if (textSpan) textSpan.textContent = 'Música en pausa ⏸';
      }
    } else {
      bgMusic.play();
      isMusicPlaying = true;
      if (audioControlBtn) {
        audioControlBtn.classList.add('playing');
        const textSpan = audioControlBtn.querySelector('.audio-status-text');
        if (textSpan) textSpan.textContent = 'Until I Found You';
      }
    }
  }

  if (audioControlBtn) {
    audioControlBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleAudio();
    });
  }


  // ==========================================
  // 1. CONFIGURACIÓN Y CONTADOR EN VIVO (JS)
  // ==========================================
  const START_DATE = new Date('2024-07-23T00:00:00');

  const elYears = document.getElementById('count-years');
  const elMonths = document.getElementById('count-months');
  const elDays = document.getElementById('count-days');
  const elHours = document.getElementById('count-hours');
  const elMinutes = document.getElementById('count-minutes');
  const elSeconds = document.getElementById('count-seconds');
  
  const elHeaderTimer = document.getElementById('compact-timer-text');
  const elCardSubtitleDate = document.getElementById('card-subtitle-date');

  let currentScreen = 0; // 0 = Cover/Portada, 1 = Tarjetas
  let currentCardIndex = 0;
  let isFinaleActive = false;

  function calculateTimeDifference(fromDate, toDate = new Date()) {
    let years = toDate.getFullYear() - fromDate.getFullYear();
    let months = toDate.getMonth() - fromDate.getMonth();
    let days = toDate.getDate() - fromDate.getDate();
    let hours = toDate.getHours() - fromDate.getHours();
    let minutes = toDate.getMinutes() - fromDate.getMinutes();
    let seconds = toDate.getSeconds() - fromDate.getSeconds();

    if (seconds < 0) { seconds += 60; minutes--; }
    if (minutes < 0) { minutes += 60; hours--; }
    if (hours < 0) { hours += 24; days--; }
    if (days < 0) {
      const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
      days += prevMonth.getDate();
      months--;
    }
    if (months < 0) { months += 12; years--; }

    return { years, months, days, hours, minutes, seconds };
  }

  function updateLiveCounter() {
    if (!isFinaleActive) {
      const diff = calculateTimeDifference(START_DATE, new Date());
      const pad = (num) => String(num).padStart(2, '0');

      if (elYears) elYears.textContent = diff.years;
      if (elMonths) elMonths.textContent = diff.months;
      if (elDays) elDays.textContent = diff.days;
      if (elHours) elHours.textContent = pad(diff.hours);
      if (elMinutes) elMinutes.textContent = pad(diff.minutes);
      if (elSeconds) elSeconds.textContent = pad(diff.seconds);

      if (elHeaderTimer) {
        elHeaderTimer.innerHTML = `💕 ${diff.years} Años, ${diff.months} Meses, ${diff.days} Días &bull; ${pad(diff.hours)}:${pad(diff.minutes)}:${pad(diff.seconds)}`;
      }
    }
  }

  function updateHeaderForActiveCard() {
    updateLiveCounter();
    if (elCardSubtitleDate) {
      elCardSubtitleDate.textContent = "Explora cada capítulo de nuestra trayectoria juntos 💕";
    }
  }

  updateLiveCounter();
  setInterval(updateLiveCounter, 1000);


  // ==========================================
  // 2. FONDO INTERACTIVO & FLORES PROCEDURALES (GITHUB "FLORES AMARILLAS" LOGIC)
  // ==========================================
  const bgCanvas = document.getElementById('bg-canvas');
  const ctx = bgCanvas.getContext('2d');

  let width = (bgCanvas.width = window.innerWidth);
  let height = (bgCanvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = bgCanvas.width = window.innerWidth;
    height = bgCanvas.height = window.innerHeight;
  });

  const flowers = [];
  const particles = [];
  const ambientParticles = [];
  const gardenBranches = [];

  for (let i = 0; i < 45; i++) {
    ambientParticles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.2,
      vy: -(Math.random() * 0.4 + 0.1),
      vx: (Math.random() - 0.5) * 0.2,
    });
  }

  const FLOWER_PALETTES = [
    { petal: '#ffd166', petalHighlight: '#fff0f3', center: '#f77f00' }, // Flores Amarillas
    { petal: '#ff4e88', petalHighlight: '#ff758f', center: '#ffd166' }, // Rosas Románticas
    { petal: '#ff758f', petalHighlight: '#ffb3c1', center: '#fff0f3' },
    { petal: '#f72585', petalHighlight: '#ff4d6d', center: '#ffd166' }
  ];

  class InteractiveFlower {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.maxRadius = Math.random() * 24 + 22;
      this.radius = 0;
      this.petalCount = Math.floor(Math.random() * 3) + 6;
      this.growthSpeed = Math.random() * 1.5 + 1.2;
      this.palette = FLOWER_PALETTES[Math.floor(Math.random() * FLOWER_PALETTES.length)];
      this.alpha = 1;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.02;
    }

    update() {
      if (this.radius < this.maxRadius) {
        this.radius += this.growthSpeed;
      }
      this.rotation += this.rotSpeed;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = this.alpha;

      for (let i = 0; i < this.petalCount; i++) {
        const angle = (i * 2 * Math.PI) / this.petalCount;
        ctx.save();
        ctx.rotate(angle);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(this.radius * 0.6, -this.radius * 0.6, 0, -this.radius);
        ctx.quadraticCurveTo(-this.radius * 0.6, -this.radius * 0.6, 0, 0);

        const grad = ctx.createRadialGradient(0, -this.radius * 0.5, 0, 0, -this.radius * 0.5, this.radius);
        grad.addColorStop(0, this.palette.petalHighlight);
        grad.addColorStop(1, this.palette.petal);

        ctx.fillStyle = grad;
        ctx.shadowColor = 'rgba(255, 209, 102, 0.5)';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      }

      ctx.beginPath();
      ctx.arc(0, 0, this.radius * 0.28, 0, Math.PI * 2);
      ctx.fillStyle = this.palette.center;
      ctx.shadowColor = 'rgba(255, 209, 102, 0.8)';
      ctx.shadowBlur = 12;
      ctx.fill();

      ctx.restore();
    }
  }

  class FloatingPetal {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.size = Math.random() * 8 + 6;
      this.vx = (Math.random() - 0.5) * 2;
      this.vy = -(Math.random() * 2 + 1);
      this.alpha = 1;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.05;
      this.color = FLOWER_PALETTES[Math.floor(Math.random() * FLOWER_PALETTES.length)].petalHighlight;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.alpha -= 0.015;
      this.rotation += this.rotSpeed;
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.globalAlpha = Math.max(0, this.alpha);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(this.size, -this.size, 0, -this.size * 1.5);
      ctx.quadraticCurveTo(-this.size, -this.size, 0, 0);
      ctx.fillStyle = this.color;
      ctx.fill();

      ctx.restore();
    }
  }

  // Clase YellowFlowerBranch: Crecimiento de Flores Amarillas/Rosas en Canvas (Basado en el proyecto de GitHub)
  class YellowFlowerBranch {
    constructor(x, targetHeight) {
      this.x = x;
      this.targetHeight = targetHeight;
      this.currentHeight = 0;
      this.growSpeed = Math.random() * 2.5 + 2.0;
      this.bloomRatio = 0;
      this.maxBloom = Math.random() * 28 + 24;
      this.palette = FLOWER_PALETTES[Math.floor(Math.random() * FLOWER_PALETTES.length)];
      this.curve = (Math.random() - 0.5) * 45;
      this.leaves = [
        { progress: 0.35, side: -1, size: Math.random() * 18 + 14 },
        { progress: 0.65, side: 1, size: Math.random() * 20 + 16 }
      ];
    }

    update() {
      if (this.currentHeight < this.targetHeight) {
        this.currentHeight += this.growSpeed;
      } else if (this.bloomRatio < this.maxBloom) {
        this.bloomRatio += 0.8;
      }
    }

    draw() {
      ctx.save();
      const currentY = height - this.currentHeight;

      // Tallo verde curvado
      ctx.beginPath();
      ctx.moveTo(this.x, height);
      ctx.quadraticCurveTo(this.x + this.curve, height - this.currentHeight / 2, this.x, currentY);
      ctx.strokeStyle = '#2a9d8f';
      ctx.lineWidth = 4;
      ctx.stroke();

      // Hojas verdes a los costados
      this.leaves.forEach(leaf => {
        if (this.currentHeight >= this.targetHeight * leaf.progress) {
          const leafY = height - this.currentHeight * leaf.progress;
          ctx.save();
          ctx.translate(this.x + (this.curve * leaf.progress), leafY);
          ctx.scale(leaf.side, 1);
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(leaf.size, -leaf.size * 0.5, leaf.size * 1.4, 0);
          ctx.quadraticCurveTo(leaf.size, leaf.size * 0.5, 0, 0);
          ctx.fillStyle = '#107b71';
          ctx.fill();
          ctx.restore();
        }
      });

      // Flor floreciendo en la parte superior (Flor de 8 pétalos estilo GitHub)
      if (this.bloomRatio > 0) {
        const r = this.bloomRatio;
        ctx.save();
        ctx.translate(this.x, currentY);

        const petals = 8;
        for (let i = 0; i < petals; i++) {
          const angle = (i * Math.PI * 2) / petals;
          ctx.save();
          ctx.rotate(angle);

          // Pétalo exterior
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(r * 0.5, -r * 0.7, 0, -r * 1.3);
          ctx.quadraticCurveTo(-r * 0.5, -r * 0.7, 0, 0);
          ctx.fillStyle = this.palette.petal;
          ctx.shadowColor = 'rgba(255, 209, 102, 0.6)';
          ctx.shadowBlur = 10;
          ctx.fill();

          // Pétalo interior reluciente
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(r * 0.3, -r * 0.4, 0, -r * 0.8);
          ctx.quadraticCurveTo(-r * 0.3, -r * 0.4, 0, 0);
          ctx.fillStyle = this.palette.petalHighlight;
          ctx.fill();

          ctx.restore();
        }

        // Centro brillante de polen dorado
        ctx.beginPath();
        ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = this.palette.center;
        ctx.shadowColor = '#ffd166';
        ctx.shadowBlur = 15;
        ctx.fill();

        ctx.restore();
      }

      ctx.restore();
    }
  }

  function spawnFlowerAt(x, y) {
    flowers.push(new InteractiveFlower(x, y));
    for (let i = 0; i < 7; i++) {
      particles.push(new FloatingPetal(x, y));
    }
  }

  function triggerFlowerGarden() {
    gardenBranches.length = 0;
    const count = Math.floor(width / 50); // Densidad alta de flores a lo largo de toda la pantalla
    for (let i = 0; i < count; i++) {
      const x = (i + 0.5) * (width / count) + (Math.random() - 0.5) * 25;
      const targetHeight = height * 0.35 + Math.random() * (height * 0.35);
      gardenBranches.push(new YellowFlowerBranch(x, targetHeight));
    }
  }

  window.addEventListener('click', (e) => {
    spawnFlowerAt(e.clientX, e.clientY);
  });

  window.addEventListener('touchstart', (e) => {
    for (let i = 0; i < e.touches.length; i++) {
      spawnFlowerAt(e.touches[i].clientX, e.touches[i].clientY);
    }
  }, { passive: true });

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    ambientParticles.forEach((p) => {
      p.y += p.vy;
      p.x += p.vx;
      if (p.y < 0) p.y = height;
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 209, 102, ${p.alpha})`;
      ctx.fill();
    });

    gardenBranches.forEach(b => {
      b.update();
      b.draw();
    });

    for (let i = flowers.length - 1; i >= 0; i--) {
      const f = flowers[i];
      f.update();
      f.draw();
      if (f.alpha <= 0) flowers.splice(i, 1);
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      p.draw();
      if (p.alpha <= 0) particles.splice(i, 1);
    }

    requestAnimationFrame(animateCanvas);
  }
  animateCanvas();


  // ==========================================
  // 3. INTERACCIONES FASE 2 POR TARJETA
  // ==========================================
  const polaroidCard = document.getElementById('polaroid-card');
  if (polaroidCard) {
    polaroidCard.addEventListener('click', (e) => {
      e.stopPropagation();
      polaroidCard.classList.toggle('flipped');
    });
  }

  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const envelopeInstruction = document.getElementById('envelope-instruction');

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener('click', (e) => {
      e.stopPropagation();
      envelopeWrapper.classList.toggle('open');
      if (envelopeInstruction) {
        if (envelopeWrapper.classList.contains('open')) {
          envelopeInstruction.textContent = "Haz clic en la carta para cerrarla 💌";
        } else {
          envelopeInstruction.textContent = "Haz clic en el sello del sobre para abrir tu carta secreta 💌";
        }
      }
    });
  }

  const scratchCanvas = document.getElementById('scratch-canvas');
  const btnRevealScratch = document.getElementById('btn-reveal-scratch');

  if (scratchCanvas) {
    const sCtx = scratchCanvas.getContext('2d');
    let isScratching = false;

    function initScratchCanvas() {
      const rect = scratchCanvas.getBoundingClientRect();
      scratchCanvas.width = rect.width || 280;
      scratchCanvas.height = rect.height || 280;

      const grad = sCtx.createLinearGradient(0, 0, scratchCanvas.width, scratchCanvas.height);
      grad.addColorStop(0, '#ff758f');
      grad.addColorStop(0.5, '#ffd166');
      grad.addColorStop(1, '#ff4e88');
      
      sCtx.fillStyle = grad;
      sCtx.fillRect(0, 0, scratchCanvas.width, scratchCanvas.height);

      sCtx.font = 'bold 14px sans-serif';
      sCtx.fillStyle = '#1a0c26';
      sCtx.textAlign = 'center';
      sCtx.fillText('✨ Raspa aquí con tu dedo/cursor ✨', scratchCanvas.width / 2, scratchCanvas.height / 2);
    }

    setTimeout(initScratchCanvas, 200);

    function scratch(x, y) {
      sCtx.globalCompositeOperation = 'destination-out';
      sCtx.beginPath();
      sCtx.arc(x, y, 22, 0, Math.PI * 2);
      sCtx.fill();
    }

    function getEventPos(e) {
      const rect = scratchCanvas.getBoundingClientRect();
      let clientX = e.clientX;
      let clientY = e.clientY;
      if (e.touches && e.touches[0]) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      }
      return { x: clientX - rect.left, y: clientY - rect.top };
    }

    scratchCanvas.addEventListener('mousedown', (e) => { isScratching = true; scratch(getEventPos(e).x, getEventPos(e).y); });
    scratchCanvas.addEventListener('mousemove', (e) => { if (isScratching) scratch(getEventPos(e).x, getEventPos(e).y); });
    window.addEventListener('mouseup', () => { isScratching = false; });

    scratchCanvas.addEventListener('touchstart', (e) => { isScratching = true; scratch(getEventPos(e).x, getEventPos(e).y); }, { passive: true });
    scratchCanvas.addEventListener('touchmove', (e) => { if (isScratching) scratch(getEventPos(e).x, getEventPos(e).y); }, { passive: true });
    window.addEventListener('touchend', () => { isScratching = false; });

    if (btnRevealScratch) {
      btnRevealScratch.addEventListener('click', (e) => {
        e.stopPropagation();
        scratchCanvas.style.transition = 'opacity 0.6s ease';
        scratchCanvas.style.opacity = '0';
        setTimeout(() => { scratchCanvas.style.display = 'none'; }, 600);
      });
    }
  }

  const btnCuriousFact = document.getElementById('btn-curious-fact');
  const modalCurious = document.getElementById('modal-curious');
  const btnCloseModal = document.getElementById('btn-close-modal');

  if (btnCuriousFact && modalCurious) {
    btnCuriousFact.addEventListener('click', (e) => {
      e.stopPropagation();
      modalCurious.classList.add('active');
    });
  }

  if (btnCloseModal && modalCurious) {
    btnCloseModal.addEventListener('click', (e) => {
      e.stopPropagation();
      modalCurious.classList.remove('active');
    });
  }

  if (modalCurious) {
    modalCurious.addEventListener('click', (e) => {
      if (e.target === modalCurious) modalCurious.classList.remove('active');
    });
  }


  // ==========================================
  // 4. FASE 3: EL GRAN FINAL & CONTEO FLUIDO CON FLORES DE FONDO GITHUB
  // ==========================================
  const btnToPresent = document.getElementById('btn-to-present');
  const finaleOverlay = document.getElementById('finale-overlay');
  const stepMosaic = document.getElementById('step-mosaic');
  const stepTimeTravel = document.getElementById('step-time-travel');
  const stepFinalBlooms = document.getElementById('step-final-blooms');
  const mosaicPhotosGrid = document.getElementById('mosaic-photos-grid');

  const ttDateDisplay = document.getElementById('tt-date-display');
  const ttYears = document.getElementById('tt-years');
  const ttMonths = document.getElementById('tt-months');
  const ttDays = document.getElementById('tt-days');
  const ttStatus = document.getElementById('tt-status');
  const btnRestartExperience = document.getElementById('btn-restart-experience');

  const EXTRA_IMAGES = [
    "img/extra1.jpg", "img/extra10.jpg", "img/extra11.jpeg", "img/extra12.jpeg",
    "img/extra13.jpeg", "img/extra14.jpeg", "img/extra15.jpeg", "img/extra16.jpeg",
    "img/extra17.jpeg", "img/extra18.jpeg", "img/extra19.jpeg", "img/extra2.jpeg",
    "img/extra20.jpeg", "img/extra21.jpeg", "img/extra22.jpeg", "img/extra23.jpeg",
    "img/extra24.jpeg", "img/extra25.jpeg", "img/extra26.jpeg", "img/extra27.jpg",
    "img/extra28.jpeg", "img/extra29.jpeg", "img/extra3.jpeg", "img/extra3.jpg",
    "img/extra30.jpeg", "img/extra31.jpeg", "img/extra32.jpeg", "img/extra4.jpeg",
    "img/extra5.jpeg", "img/extra6.jpg", "img/extra7.jpeg", "img/extra8.jpeg",
    "img/extra9.jpeg", "img/foto1.jpeg", "img/foto2.jpeg", "img/foto2_1.jpeg",
    "img/foto2_2.jpeg", "img/foto3.jpeg", "img/foto3_1.jpeg", "img/foto4.jpeg"
  ];

  function populateMosaicPhotos() {
    if (!mosaicPhotosGrid) return;
    mosaicPhotosGrid.innerHTML = '';

    EXTRA_IMAGES.forEach((src, idx) => {
      const card = document.createElement('div');
      card.className = 'mosaic-img-card';
      
      const cardWidth = Math.floor(Math.random() * 50) + 110;
      const cardHeight = Math.floor(Math.random() * 50) + 140;
      
      const left = Math.floor(Math.random() * 85);
      const top = Math.floor(Math.random() * 85);
      
      const animDelay = (Math.random() * 5).toFixed(1);
      const animDuration = (Math.random() * 6 + 8).toFixed(1);

      card.style.width = `${cardWidth}px`;
      card.style.height = `${cardHeight}px`;
      card.style.left = `${left}%`;
      card.style.top = `${top}%`;
      card.style.animationDelay = `${animDelay}s`;
      card.style.animationDuration = `${animDuration}s`;

      const img = document.createElement('img');
      img.src = src;
      img.alt = `Recuerdo ${idx + 1}`;
      
      card.appendChild(img);
      mosaicPhotosGrid.appendChild(card);
    });
  }

  // Conteo Progresivo y Fluido desde 0 hasta 2 Años con Easing y Animación de Flores de Fondo estilo GitHub
  function runTimeTravelCounter(onComplete) {
    const startDate = new Date('2024-07-23T00:00:00');
    const endDate = new Date('2026-07-23T00:00:00');
    const totalMs = endDate.getTime() - startDate.getTime();
    const duration = 6500; // 6.5 segundos de recorrido fluido
    const startTime = performance.now();

    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

    function frame(now) {
      const elapsed = now - startTime;
      let progress = Math.min(elapsed / duration, 1);
      
      const easedProgress = progress < 0.5 
        ? 2 * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 2) / 2;

      const currentMs = startDate.getTime() + easedProgress * totalMs;
      const currentDate = new Date(currentMs);

      const day = currentDate.getDate();
      const month = monthNames[currentDate.getMonth()];
      const year = currentDate.getFullYear();

      const diff = calculateTimeDifference(startDate, currentDate);

      if (ttDateDisplay) ttDateDisplay.textContent = `${day} de ${month} de ${year}`;
      if (ttYears) ttYears.textContent = diff.years;
      if (ttMonths) ttMonths.textContent = diff.months;
      if (ttDays) ttDays.textContent = diff.days;

      if (ttStatus) {
        if (progress < 0.2) ttStatus.textContent = 'El día que todo comenzó... 💖';
        else if (progress < 0.45) ttStatus.textContent = 'Primeras risas y momentos inolvidables... ✨';
        else if (progress < 0.75) ttStatus.textContent = 'Construyendo un futuro maravilloso a tu lado... 🌸';
        else if (progress < 0.95) ttStatus.textContent = 'Cada segundo juntos ha sido mágico... 💕';
        else ttStatus.textContent = '✨ ¡Llegamos a nuestros 2 Años Juntos! ✨';
      }

      if (Math.random() < 0.25) {
        spawnFlowerAt(width * (0.1 + Math.random() * 0.8), height * (0.2 + Math.random() * 0.6));
      }

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        if (ttYears) ttYears.textContent = 2;
        if (ttMonths) ttMonths.textContent = 0;
        if (ttDays) ttDays.textContent = 0;
        if (ttDateDisplay) ttDateDisplay.textContent = '23 de Julio de 2026';
        setTimeout(onComplete, 1500);
      }
    }

    requestAnimationFrame(frame);
  }

  if (btnToPresent && finaleOverlay) {
    btnToPresent.addEventListener('click', (e) => {
      e.stopPropagation();
      isFinaleActive = true;

      if (bgMusic && isMusicPlaying) {
        bgMusic.volume = 0.9;
      }

      finaleOverlay.classList.add('active');

      populateMosaicPhotos();
      stepMosaic.classList.add('current');
      stepTimeTravel.classList.remove('current');
      stepFinalBlooms.classList.remove('current');

      setTimeout(() => {
        stepMosaic.classList.remove('current');
        stepTimeTravel.classList.add('current');

        // Activa la floración procedural de flores amarillas/rosas en el fondo desde el conteo
        triggerFlowerGarden();

        runTimeTravelCounter(() => {
          stepTimeTravel.classList.remove('current');
          stepFinalBlooms.classList.add('current');
        });

      }, 5500);
    });
  }

  if (btnRestartExperience) {
    btnRestartExperience.addEventListener('click', (e) => {
      e.stopPropagation();
      isFinaleActive = false;
      gardenBranches.length = 0;
      
      finaleOverlay.classList.remove('active');
      stepMosaic.classList.remove('current');
      stepTimeTravel.classList.remove('current');
      stepFinalBlooms.classList.remove('current');

      currentScreen = 0;
      currentCardIndex = 0;
      
      const mainTrack = document.getElementById('main-track');
      if (mainTrack) mainTrack.style.transform = 'translateX(0vw)';

      if (polaroidCard) polaroidCard.classList.remove('flipped');
      if (envelopeWrapper) envelopeWrapper.classList.remove('open');

      updateLiveCounter();
      updateCardsSlider();
    });
  }


  // ==========================================
  // 5. NAVEGACIÓN Y SLIDER HORIZONTAL
  // ==========================================
  const mainTrack = document.getElementById('main-track');
  const btnStart = document.getElementById('btn-start');
  const btnBackCover = document.getElementById('btn-back-cover');

  const cardsTrack = document.getElementById('cards-track');
  const memoryCards = document.querySelectorAll('.memory-card');
  const btnPrevCard = document.getElementById('btn-prev-card');
  const btnNextCard = document.getElementById('btn-next-card');
  const dots = document.querySelectorAll('.cards-indicators .dot');

  const totalCards = memoryCards.length;

  function updateCardsSlider() {
    if (cardsTrack) cardsTrack.style.transform = `translateX(-${currentCardIndex * 100}%)`;
    
    if (btnPrevCard) btnPrevCard.disabled = currentCardIndex === 0;
    if (btnNextCard) btnNextCard.disabled = currentCardIndex === totalCards - 1;

    dots.forEach((dot, idx) => {
      if (idx === currentCardIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    updateHeaderForActiveCard();
  }

  if (btnStart) {
    btnStart.addEventListener('click', (e) => {
      e.stopPropagation();

      if (!isMusicPlaying) {
        fadeInAudio(0.75, 3000);
      }

      currentScreen = 1;
      if (mainTrack) mainTrack.style.transform = 'translateX(-100vw)';
      updateHeaderForActiveCard();
    });
  }

  if (btnBackCover) {
    btnBackCover.addEventListener('click', (e) => {
      e.stopPropagation();
      currentScreen = 0;
      if (mainTrack) mainTrack.style.transform = 'translateX(0vw)';
      updateLiveCounter();
    });
  }

  if (btnPrevCard) {
    btnPrevCard.addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentCardIndex > 0) {
        currentCardIndex--;
        updateCardsSlider();
      }
    });
  }

  if (btnNextCard) {
    btnNextCard.addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentCardIndex < totalCards - 1) {
        currentCardIndex++;
        updateCardsSlider();
      }
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      currentCardIndex = idx;
      updateCardsSlider();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (currentScreen === 1 && !isFinaleActive) {
      if (e.key === 'ArrowLeft' && currentCardIndex > 0) {
        currentCardIndex--;
        updateCardsSlider();
      } else if (e.key === 'ArrowRight' && currentCardIndex < totalCards - 1) {
        currentCardIndex++;
        updateCardsSlider();
      }
    }
  });

  updateCardsSlider();
});
