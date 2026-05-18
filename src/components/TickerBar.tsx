"use client";
import { useEffect, useState } from "react";
import { useLang, useT, bi } from "@/lib/i18n";

const TICKS_EN = [
  "TSLA +2.31%", "DOGE +5.7%", "BTC -0.4%", "NVDA +1.1%", "META -0.6%", "DJT +3.2%",
  "STARLINK CONSTELLATION: 6,142 active sats", "FSD v13.4 rollout: 11.6% of fleet",
  "xAI Memphis cluster: 218,000 H100 / 47,000 B200",
  "OPTIMUS UNITS DEPLOYED IN-FACTORY: 1,840",
  "OBSERVATORY SHOCKWAVE: 18,400 KM RADIUS",
  "ATTENTION GRAVITY INDEX: 98 / 100",
  "MEME INTENSITY (24H): CRITICAL",
  "REPLY SWARM VEL.: 2,240 RPM",
];
const TICKS_ZH = [
  "TSLA +2.31%", "DOGE +5.7%", "BTC -0.4%", "NVDA +1.1%", "META -0.6%", "DJT +3.2%",
  "Starlink 在轨星座：6,142 颗",
  "FSD v13.4 推送：车队 11.6%",
  "xAI Memphis 集群：218,000 H100 / 47,000 B200",
  "工厂内已部署 Optimus：1,840 台",
  "观测站冲击波：半径 18,400 公里",
  "注意力引力指数：98 / 100",
  "迷因强度（24h）：临界",
  "回复群涌速率：2,240 RPM",
];

export function TickerBar() {
  const t = useT();
  const { lang } = useLang();
  const [items, setItems] = useState<string[]>(TICKS_EN);
  const [clock, setClock] = useState<string>("");

  useEffect(() => {
    setItems(lang === "zh" ? TICKS_ZH : TICKS_EN);
  }, [lang]);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const pad = (n: number) => String(n).padStart(2, "0");
      setClock(`${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} UTC`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const row = [...items, ...items, ...items];
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-7 bg-black/80 backdrop-blur border-b border-bg-line overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 flex items-center gap-2 pl-3 pr-4 z-10 bg-gradient-to-r from-black via-black to-transparent">
        <span className="h-1.5 w-1.5 rounded-full bg-signal-acid animate-pulse2"></span>
        <span className="text-[10px] font-mono uppercase tracking-widest text-signal-acid">{t("status_live")}</span>
        <span className="text-[10px] font-mono text-ink-mute hidden sm:inline">{clock}</span>
        <span className="text-[10px] font-mono uppercase tracking-widest text-ink-mute hidden md:inline">· {bi("ARCHIVE", "档案", lang)}</span>
      </div>
      <div className="absolute inset-y-0 left-[280px] right-0 overflow-hidden">
        <div className="flex items-center h-full whitespace-nowrap animate-ticker gap-8 text-[10px] font-mono uppercase tracking-widest text-ink-dim">
          {row.map((s, i) => (
            <span key={i} className="flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-signal-cyan/70"></span>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
