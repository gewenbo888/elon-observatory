"use client";
import { useEffect, useRef } from "react";

export function Shockwave({ intensity = 0.85, height = 320 }: { intensity?: number; height?: number }) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    let raf = 0;
    let t = 0;
    let particles: { x: number; y: number; vx: number; vy: number; life: number; color: string }[] = [];

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = c.parentElement?.clientWidth || 800;
      c.width = w * dpr;
      c.height = height * dpr;
      c.style.width = w + "px";
      c.style.height = height + "px";
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const palette = ["#00e7ff", "#ff2bd6", "#ffb020", "#7cff7c"];

    const draw = () => {
      const w = parseInt(c.style.width);
      const h = parseInt(c.style.height);
      // fade
      ctx.fillStyle = "rgba(5,6,10,0.18)";
      ctx.fillRect(0, 0, w, h);

      const cx = w / 2, cy = h / 2;

      // concentric rings
      for (let r = 0; r < 6; r++) {
        const radius = ((t * 1.2 + r * 60) % 360) * intensity;
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0,231,255,${0.35 - r * 0.04})`;
        ctx.lineWidth = 1;
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // radar sweep
      const sweep = (t / 80) % (Math.PI * 2);
      const grad = ctx.createConicGradient ? ctx.createConicGradient(sweep, cx, cy) : null;
      if (grad) {
        grad.addColorStop(0, "rgba(0,231,255,0.0)");
        grad.addColorStop(0.05, "rgba(0,231,255,0.16)");
        grad.addColorStop(0.15, "rgba(0,231,255,0.0)");
        grad.addColorStop(1, "rgba(0,231,255,0.0)");
        ctx.fillStyle = grad as CanvasGradient;
        ctx.beginPath();
        ctx.arc(cx, cy, Math.max(w, h), 0, Math.PI * 2);
        ctx.fill();
      }

      // grid arcs
      ctx.strokeStyle = "rgba(255,255,255,0.05)";
      ctx.lineWidth = 1;
      for (let r = 40; r < Math.max(w, h); r += 50) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      // radial spokes
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a) * Math.max(w, h), cy + Math.sin(a) * Math.max(w, h));
        ctx.stroke();
      }

      // particles emit
      if (Math.random() < intensity * 0.4) {
        const a = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 1.2;
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          life: 1,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
      particles = particles.filter((p) => p.life > 0);
      for (const p of particles) {
        p.x += p.vx * 1.2; p.y += p.vy * 1.2; p.life -= 0.005;
        ctx.fillStyle = p.color + Math.floor(p.life * 200).toString(16).padStart(2, "0");
        ctx.fillRect(p.x, p.y, 2, 2);
      }

      // core glow
      const cg = ctx.createRadialGradient(cx, cy, 2, cx, cy, 90);
      cg.addColorStop(0, "rgba(0,231,255,0.55)");
      cg.addColorStop(0.6, "rgba(255,43,214,0.18)");
      cg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, 90, 0, Math.PI * 2);
      ctx.fill();

      t++;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [intensity, height]);

  return <canvas ref={ref} className="block w-full" style={{ height }} />;
}
