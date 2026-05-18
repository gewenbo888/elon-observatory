"use client";
export function Sparkline({
  values, width = 240, height = 56, color = "#00e7ff", fill = "rgba(0,231,255,0.15)",
}: { values: number[]; width?: number; height?: number; color?: string; fill?: string }) {
  if (!values.length) return null;
  const min = Math.min(...values), max = Math.max(...values);
  const pad = 4;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * (width - pad * 2) + pad;
    const y = height - pad - ((v - min) / (max - min || 1)) * (height - pad * 2);
    return [x, y];
  });
  const d = pts.map((p, i) => (i === 0 ? `M${p[0]},${p[1]}` : `L${p[0]},${p[1]}`)).join(" ");
  const area = d + ` L${pts[pts.length - 1][0]},${height - pad} L${pts[0][0]},${height - pad} Z`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
      <path d={area} fill={fill} />
      <path d={d} fill="none" stroke={color} strokeWidth={1.3} />
    </svg>
  );
}
