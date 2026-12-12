import { useEffect, useRef } from 'react';

const PARTICLE_COLORS = [
  '16, 185, 129',  // emerald-500
  '52, 211, 153',  // emerald-400
  '110, 231, 183', // emerald-300
  '5, 150, 105',   // emerald-600
];

function createParticles(width, height, count) {
  return Array.from({ length: count }, (_, idx) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 2 + Math.random() * 3.5,
    vx: (Math.random() - 0.5) * 0.18,
    vy: -(0.12 + Math.random() * 0.22),
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.004 + Math.random() * 0.006,
    swayAmp: 0.15 + Math.random() * 0.25,
    alpha: 0.25 + Math.random() * 0.2, // 0.25 - 0.45
    color: PARTICLE_COLORS[idx % PARTICLE_COLORS.length],
  }));
}

export default function AmbientParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles = [];
    let frameId = null;

    const setupSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 18 : width < 1024 ? 26 : 34;
      particles = createParticles(width, height, count);
    };

    const drawParticles = (animateStep) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (animateStep) {
          p.swayPhase += p.swaySpeed;
          p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
          p.y += p.vy;

          if (p.y < -12) {
            p.y = height + 12;
            p.x = Math.random() * width;
          }
          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 2.2);
        grad.addColorStop(0, `rgba(${p.color}, ${p.alpha})`);
        grad.addColorStop(0.55, `rgba(${p.color}, ${(p.alpha * 0.55).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    };

    setupSize();

    if (prefersReduced) {
      drawParticles(false);
      window.addEventListener('resize', setupSize);
      return () => window.removeEventListener('resize', setupSize);
    }

    const loop = () => {
      if (!document.hidden) {
        drawParticles(true);
      }
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    window.addEventListener('resize', setupSize);

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      window.removeEventListener('resize', setupSize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="ambient-particles"
      className="no-print pointer-events-none fixed inset-0 z-[1]"
      style={{ willChange: 'transform', transform: 'translateZ(0)' }}
    />
  );
}
