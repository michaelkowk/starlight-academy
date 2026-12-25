import React, { useEffect, useRef } from 'react';

interface ConfettiBurstProps {
  triggerKey: number;
  intensity?: 'normal' | 'epic';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rot: number;
  vrot: number;
  life: number;
  maxLife: number;
  shape: 'circle' | 'rect' | 'star';
}

const COLORS = ['#df9bb1', '#e4c77b', '#88bdd6', '#b59fd0', '#87c49a', '#e3a59c', '#ebd88c'];

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ triggerKey, intensity = 'normal' }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (triggerKey === 0) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const count = intensity === 'epic' ? 95 : 46;
    const particles: Particle[] = Array.from({ length: count }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * (intensity === 'epic' ? 9 : 6.5);
      return {
        x: canvas.width * (0.3 + Math.random() * 0.4),
        y: canvas.height * 0.38,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        size: 6 + Math.random() * 7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 0,
        maxLife: 55 + Math.random() * 35,
        shape: Math.random() < 0.35 ? 'star' : Math.random() < 0.65 ? 'circle' : 'rect',
      };
    });

    let rafId = 0;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      for (const p of particles) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        alive++;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.vx *= 0.99;
        p.rot += p.vrot;

        const alpha = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        } else {
          // 5-point star
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const outer = (i * 2 * Math.PI) / 5 - Math.PI / 2;
            const inner = outer + Math.PI / 5;
            ctx.lineTo(Math.cos(outer) * p.size, Math.sin(outer) * p.size);
            ctx.lineTo(Math.cos(inner) * p.size * 0.45, Math.sin(inner) * p.size * 0.45);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      if (alive > 0) {
        rafId = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [triggerKey, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
};
