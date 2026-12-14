// FORMA — Interactive Motion Lab
// Experimento de partículas con Canvas, interacción y controles.

const canvas = document.getElementById('particleCanvas');
const context = canvas.getContext('2d');
const canvasFrame = document.getElementById('canvasFrame');
const speedRange = document.getElementById('speedRange');
const intensityRange = document.getElementById('intensityRange');
const speedValue = document.getElementById('speedValue');
const intensityValue = document.getElementById('intensityValue');
const pauseButton = document.getElementById('pauseButton');
const pauseText = document.getElementById('pauseText');
const pauseIcon = document.querySelector('.pause-icon');
const statusText = document.getElementById('statusText');

// Estado general del experimento.
const PARTICLE_COUNT = 80;
const particles = []; // Arreglo que guarda todos los objetos Partícula.
let width = 0;
let height = 0;
let speed = Number(speedRange.value);
let intensity = Number(intensityRange.value);
let isPaused = false;
let animationId = null;
const pointer = { x: null, y: null, active: false };

class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 0.65;
    this.vy = (Math.random() - 0.5) * 0.65;
    this.radius = Math.random() * 1.8 + 1.1;
  }

  update() {
    // El mouse empuja suavemente las partículas cercanas.
    if (pointer.active) {
      const dx = this.x - pointer.x;
      const dy = this.y - pointer.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const influenceRadius = intensity;

      if (distance < influenceRadius && distance > 0) {
        const force = (influenceRadius - distance) / influenceRadius;
        this.vx += (dx / distance) * force * 0.035;
        this.vy += (dy / distance) * force * 0.035;
      }
    }

    // Limita la velocidad para mantener un movimiento controlado.
    this.vx *= 0.995;
    this.vy *= 0.995;
    this.x += this.vx * speed;
    this.y += this.vy * speed;

    // Si una partícula sale del canvas, reaparece al lado contrario.
    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;
  }

  draw() {
    context.beginPath();
    context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    context.fillStyle = '#20231f';
    context.fill();
  }
}

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const bounds = canvas.getBoundingClientRect();
  width = bounds.width;
  height = bounds.height;
  canvas.width = Math.floor(width * pixelRatio);
  canvas.height = Math.floor(height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

function createParticles() {
  particles.length = 0;
  // El bucle crea 80 partículas y las guarda en el arreglo.
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }
}

function drawConnections() {
  // Compara cada partícula con las siguientes para conectar las cercanas.
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const connectionDistance = 95 + intensity * 0.12;

      if (distance < connectionDistance) {
        const opacity = (1 - distance / connectionDistance) * 0.38;
        context.beginPath();
        context.moveTo(particles[i].x, particles[i].y);
        context.lineTo(particles[j].x, particles[j].y);
        context.strokeStyle = `rgba(40, 48, 60, ${opacity})`;
        context.lineWidth = 0.8;
        context.stroke();
      }
    }
  }
}

function animate() {
  if (isPaused) return;
  context.clearRect(0, 0, width, height);

  // Actualiza y dibuja cada objeto del arreglo.
  for (const particle of particles) {
    particle.update();
    particle.draw();
  }

  drawConnections();
  animationId = requestAnimationFrame(animate);
}

function startAnimation() {
  if (animationId !== null) cancelAnimationFrame(animationId);
  isPaused = false;
  animate();
}

function pauseAnimation() {
  isPaused = true;
  if (animationId !== null) cancelAnimationFrame(animationId);
  animationId = null;
  document.body.classList.add('motion-paused');
  pauseText.textContent = 'REANUDAR MOVIMIENTO';
  pauseIcon.textContent = '▶';
  statusText.textContent = 'SISTEMA EN PAUSA';
}

function resumeAnimation() {
  isPaused = false;
  document.body.classList.remove('motion-paused');
  pauseText.textContent = 'PAUSAR MOVIMIENTO';
  pauseIcon.textContent = 'Ⅱ';
  statusText.textContent = 'SISTEMA ACTIVO';
  animate();
}

// El control de velocidad cambia el movimiento real de las partículas.
speedRange.addEventListener('input', () => {
  speed = Number(speedRange.value);
  speedValue.textContent = `${speed.toFixed(1)}×`;
});

// La intensidad cambia la interacción JS y una variable usada por las animaciones CSS.
intensityRange.addEventListener('input', () => {
  intensity = Number(intensityRange.value);
  intensityValue.textContent = String(intensity);
  const cssIntensity = (intensity / 120).toFixed(2);
  document.documentElement.style.setProperty('--motion-intensity', cssIntensity);
  document.documentElement.style.setProperty('--motion-speed', `${(120 / intensity).toFixed(2)}s`);
});

pauseButton.addEventListener('click', () => {
  if (isPaused) {
    resumeAnimation();
  } else {
    pauseAnimation();
  }
});

// Convierte la posición del mouse a coordenadas internas del Canvas.
canvasFrame.addEventListener('pointermove', (event) => {
  const bounds = canvas.getBoundingClientRect();
  pointer.x = event.clientX - bounds.left;
  pointer.y = event.clientY - bounds.top;
  pointer.active = true;
});

canvasFrame.addEventListener('pointerleave', () => {
  pointer.active = false;
});

// En pantallas táctiles, tocar el área también activa la interacción.
canvasFrame.addEventListener('touchstart', (event) => {
  const touch = event.touches[0];
  const bounds = canvas.getBoundingClientRect();
  pointer.x = touch.clientX - bounds.left;
  pointer.y = touch.clientY - bounds.top;
  pointer.active = true;
}, { passive: true });

canvasFrame.addEventListener('touchend', () => {
  pointer.active = false;
});

window.addEventListener('resize', () => {
  resizeCanvas();
});

// Inicio del proyecto.
resizeCanvas();
createParticles();
startAnimation();
