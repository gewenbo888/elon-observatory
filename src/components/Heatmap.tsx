"use client";
export function HourHeatmap({
  data, accent = "#00e7ff", label,
}: { data: number[][]; accent?: string; label?: string }) {
  // data: rows x 24 (hours)
  const max = Math.max(...data.flat(), 1);
  const days = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
  const cellW = 22, cellH = 18;
  const W = 24 * cellW + 40;
  const H = data.length * cellH + 18;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {data.map((row, ri) =>
        row.map((v, ci) => (
          <rect key={`${ri}-${ci}`}
            x={40 + ci * cellW} y={ri * cellH}
            width={cellW - 2} height={cellH - 2}
            fill={accent}
            fillOpacity={v / max * 0.9 + 0.06}
          />
        )),
      )}
      {days.slice(0, data.length).map((d, i) => (
        <text key={d} x={0} y={i * cellH + cellH * 0.6}
              fontSize="9" fontFamily="JetBrains Mono"
              fill="#aab3c2" letterSpacing="0.1em">{d}</text>
      ))}
      {Array.from({ length: 6 }).map((_, i) => (
        <text key={i} x={40 + i * 4 * cellW} y={H - 2}
              fontSize="8" fontFamily="JetBrains Mono"
              fill="#6b7689" letterSpacing="0.1em">{String(i * 4).padStart(2, "0")}h</text>
      ))}
    </svg>
  );
}
