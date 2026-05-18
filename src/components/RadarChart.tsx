"use client";
import { useLang } from "@/lib/i18n";

interface Axis { id: string; en: string; zh: string; value: number }

export function RadarChart({ axes, size = 360 }: { axes: Axis[]; size?: number }) {
  const { lang } = useLang();
  const cx = size / 2;
  const cy = size / 2;
  const R = size / 2 - 40;
  const n = axes.length;
  const points = axes.map((a, i) => {
    const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = (a.value / 100) * R;
    return [cx + Math.cos(ang) * r, cy + Math.sin(ang) * r];
  });
  const poly = points.map((p) => p.join(",")).join(" ");
  const ringR = [R * 0.25, R * 0.5, R * 0.75, R];

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-[420px] mx-auto">
      <defs>
        <radialGradient id="rfill" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00e7ff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#00e7ff" stopOpacity="0.05" />
        </radialGradient>
      </defs>
      {ringR.map((r, i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke="#1a2231" strokeDasharray={i === ringR.length - 1 ? "" : "2 4"} />
      ))}
      {axes.map((_, i) => {
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        return (
          <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(ang) * R} y2={cy + Math.sin(ang) * R}
                stroke="#1a2231" strokeDasharray="1 4" />
        );
      })}
      <polygon points={poly} fill="url(#rfill)" stroke="#00e7ff" strokeWidth={1.4} />
      {points.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={3} fill="#00e7ff" />
      ))}
      {axes.map((a, i) => {
        const ang = (Math.PI * 2 * i) / n - Math.PI / 2;
        const lx = cx + Math.cos(ang) * (R + 18);
        const ly = cy + Math.sin(ang) * (R + 18);
        return (
          <text key={a.id} x={lx} y={ly}
                textAnchor={Math.abs(Math.cos(ang)) < 0.1 ? "middle" : Math.cos(ang) > 0 ? "start" : "end"}
                dominantBaseline="central"
                fontSize="9" fontFamily="JetBrains Mono" letterSpacing="0.12em"
                fill="#aab3c2"
                className="uppercase">
            {(lang === "zh" ? a.zh : a.en)} · {a.value}
          </text>
        );
      })}
    </svg>
  );
}
