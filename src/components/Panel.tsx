"use client";
import { clsx } from "clsx";
import { useT } from "@/lib/i18n";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("eyebrow", className)}>{children}</div>;
}

export function SectionTitle({
  eyebrow, title, lede, className,
}: { eyebrow?: React.ReactNode; title: React.ReactNode; lede?: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("max-w-3xl", className)}>
      {eyebrow ? <Eyebrow className="mb-3 text-signal-cyan">{eyebrow}</Eyebrow> : null}
      <h2 className="h-display text-3xl md:text-5xl">{title}</h2>
      {lede ? <p className="mt-4 text-ink-dim text-[15px] leading-relaxed max-w-2xl">{lede}</p> : null}
      <div className="dotline mt-6"></div>
    </div>
  );
}

export function Panel({
  title, subtitle, glow, className, children, code, foot,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  glow?: "cyan" | "mag" | "amb" | "none";
  className?: string;
  children: React.ReactNode;
  code?: string;
  foot?: React.ReactNode;
}) {
  const glowCls =
    glow === "cyan" ? "panel-glow-cyan" :
    glow === "mag"  ? "panel-glow-mag" :
    glow === "amb"  ? "panel-glow-amb" : "";
  return (
    <section className={clsx("panel rounded-md relative", glowCls, className)}>
      <div className="flex items-center gap-3 px-4 pt-3 pb-2">
        {code ? <span className="text-[10px] font-mono text-signal-cyan/80 tracking-widest">{code}</span> : null}
        <div className="flex-1">
          {title ? <div className="text-[12px] font-mono uppercase tracking-widest text-ink">{title}</div> : null}
          {subtitle ? <div className="text-[10px] font-mono text-ink-mute uppercase tracking-widest">{subtitle}</div> : null}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-signal-acid animate-pulse2"></span>
          <span className="text-[9px] font-mono text-ink-mute uppercase tracking-widest">LIVE</span>
        </div>
      </div>
      <div className="dotline mx-4"></div>
      <div className="p-4">{children}</div>
      {foot ? <>
        <div className="dotline mx-4"></div>
        <div className="px-4 py-2 text-[10px] font-mono text-ink-mute uppercase tracking-widest">{foot}</div>
      </> : null}
    </section>
  );
}

export function KPI({
  label, value, unit, accent = "cyan", delta,
}: { label: string; value: string | number; unit?: string; accent?: "cyan" | "mag" | "amb" | "acid" | "red"; delta?: string }) {
  const color = {
    cyan: "text-signal-cyan", mag: "text-signal-magenta", amb: "text-signal-amber",
    acid: "text-signal-acid", red: "text-signal-red",
  }[accent];
  return (
    <div className="panel rounded-md p-4">
      <div className="text-[10px] font-mono uppercase tracking-widest text-ink-mute">{label}</div>
      <div className={clsx("kpi mt-1 text-3xl", color)}>
        {value}{unit ? <span className="text-base text-ink-dim ml-1">{unit}</span> : null}
      </div>
      {delta ? <div className="text-[10px] font-mono text-ink-dim mt-1">{delta}</div> : null}
    </div>
  );
}

export function Meter({
  value, accent = "cyan", label,
}: { value: number; accent?: "cyan" | "mag" | "amb" | "acid" | "red"; label?: string }) {
  const color = {
    cyan: "from-signal-cyan/30 to-signal-cyan",
    mag:  "from-signal-magenta/30 to-signal-magenta",
    amb:  "from-signal-amber/30 to-signal-amber",
    acid: "from-signal-acid/30 to-signal-acid",
    red:  "from-signal-red/30 to-signal-red",
  }[accent];
  return (
    <div className="space-y-1">
      {label ? <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-ink-mute">
        <span>{label}</span><span className="text-ink-dim">{value}</span>
      </div> : null}
      <div className="relative h-1.5 rounded-full bg-bg-panel2 overflow-hidden">
        <div
          className={`absolute inset-y-0 left-0 bg-gradient-to-r ${color}`}
          style={{ width: `${Math.max(2, Math.min(100, value))}%` }}
        />
      </div>
    </div>
  );
}
