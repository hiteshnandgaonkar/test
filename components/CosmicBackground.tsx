'use client';
import { useEffect, useRef } from 'react';

type Star = { x: number; y: number; z: number; r: number; tw: number; hue: string };
type Meteor = { x: number; y: number; vx: number; vy: number; life: number };

export default function CosmicBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!;
    const ctx = cv.getContext('2d')!;
    let W = 0, H = 0, raf = 0;
    let scrollY = window.scrollY;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];

    const resize = () => {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      const n = Math.min(420, Math.floor((W * H) / 4200));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        z: Math.random() * 0.85 + 0.15,
        r: Math.random() * 1.5 + 0.3,
        tw: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.85 ? '255,255,255' : Math.random() < 0.5 ? '157,180,255' : '255,215,106',
      }));
    };
    resize();
    window.addEventListener('resize', resize);
    const onScroll = () => (scrollY = window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });

    const draw = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        let py = (s.y - scrollY * s.z * 0.15) % H;
        if (py < 0) py += H;
        const a = (0.35 + 0.65 * Math.abs(Math.sin(t * 0.001 + s.tw))) * s.z;
        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, 7);
        ctx.fillStyle = `rgba(${s.hue},${a})`;
        ctx.fill();
      }
      if (meteors.length < 2 && Math.random() < 0.015) {
        meteors.push({ x: Math.random() * W * 0.8, y: Math.random() * H * 0.4, vx: 7 + Math.random() * 5, vy: 3 + Math.random() * 3, life: 1 });
      }
      meteors = meteors.filter((m) => {
        m.x += m.vx; m.y += m.vy; m.life -= 0.014;
        const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 14, m.y - m.vy * 14);
        g.addColorStop(0, `rgba(255,255,255,${m.life})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * 14, m.y - m.vy * 14); ctx.stroke();
        return m.life > 0 && m.x < W + 100 && m.y < H + 100;
      });
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <canvas ref={ref} className="fixed inset-0 -z-20" aria-hidden />;
}
