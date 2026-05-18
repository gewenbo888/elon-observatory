"use client";
import { useLang, useT, bi } from "@/lib/i18n";
import { Panel, SectionTitle, KPI } from "@/components/Panel";
import { TIMELINE } from "@/data/timeline";

const TAG_COLOR: Record<string, string> = {
  platform: "#00e7ff",
  rocket:   "#ff2bd6",
  ev:       "#ffb020",
  politics: "#ff4d5e",
  ai:       "#8a5cff",
  crypto:   "#7cff7c",
  media:    "#62d2ff",
  law:      "#ff8a3c",
  meme:     "#ff2bd6",
};

export default function Timeline() {
  const { lang } = useLang();
  const t = useT();

  // Group by era
  const eras: { id: string; en: string; zh: string; items: typeof TIMELINE }[] = [];
  for (const ev of TIMELINE) {
    const key = ev.era;
    const slot = eras.find(e => e.id === key);
    if (slot) slot.items.push(ev);
    else eras.push({ id: key, en: ev.era, zh: ev.era_zh, items: [ev] });
  }

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-12">
      <SectionTitle eyebrow={t("tl_eyebrow")} title={t("tl_title")} lede={t("tl_lede")} />

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label={bi("EVENTS", "事件", lang)} value={TIMELINE.length} accent="cyan" />
        <KPI label={bi("YEARS COVERED", "覆盖年", lang)} value="24" accent="mag" />
        <KPI label={bi("ERAS", "阶段", lang)} value={eras.length} accent="amb" />
        <KPI label={bi("CRITICAL EVENTS", "临界事件", lang)} value={TIMELINE.filter(e => e.weight >= 9).length} accent="red" delta={bi("weight ≥ 9", "权重 ≥ 9", lang)} />
      </section>

      <section className="mt-10 panel rounded-md p-6 overflow-hidden">
        <div className="eyebrow text-signal-cyan">{bi("MAIN RAIL · 2002 → 2026", "主轨 · 2002 → 2026", lang)}</div>

        <div className="mt-8 relative overflow-x-auto pb-12">
          <div className="relative min-w-[1600px] h-[260px]">
            {/* horizontal rail */}
            <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-signal-cyan/0 via-signal-cyan/40 to-signal-cyan/0"></div>
            <div className="absolute left-0 right-0 top-1/2 h-px translate-y-px hatch opacity-40"></div>
            {/* year ticks */}
            {Array.from({ length: 24 }).map((_, i) => {
              const y = 2002 + i;
              const x = (i / 24) * 100;
              return (
                <div key={y} style={{ left: `${x}%` }} className="absolute top-1/2 -translate-y-1/2 -ml-px">
                  <div className="h-2 w-px bg-bg-line"></div>
                  <div className="absolute -bottom-5 -translate-x-1/2 text-[9px] font-mono uppercase tracking-widest text-ink-mute">{y}</div>
                </div>
              );
            })}
            {/* events */}
            {TIMELINE.map((ev, i) => {
              const year = new Date(ev.date).getFullYear() + new Date(ev.date).getMonth() / 12;
              const x = ((year - 2002) / 24) * 100;
              const side = i % 2 === 0 ? "top" : "bottom";
              const offset = (i % 4) * 30;
              return (
                <div key={ev.date} className="absolute" style={{ left: `${x}%`, top: side === "top" ? "50%" : "50%", transform: side === "top" ? `translate(-50%, calc(-100% - ${offset}px))` : `translate(-50%, ${offset}px)` }}>
                  <div className="flex flex-col items-center gap-1">
                    {side === "bottom" ? <div className="h-4 w-px bg-bg-line"></div> : null}
                    <div className="panel rounded-sm p-2 max-w-[240px]" style={{ boxShadow: `0 0 0 1px ${TAG_COLOR[ev.tag]}40, 0 0 18px -6px ${TAG_COLOR[ev.tag]}` }}>
                      <div className="text-[9px] font-mono uppercase tracking-widest" style={{ color: TAG_COLOR[ev.tag] }}>{ev.tag.toUpperCase()} · {ev.date}</div>
                      <div className="mt-1 text-[12px] font-display font-bold leading-snug">{lang === "zh" ? ev.title_zh : ev.title_en}</div>
                    </div>
                    {side === "top" ? <div className="h-4 w-px bg-bg-line"></div> : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <p className="text-[11px] font-mono uppercase tracking-widest text-ink-mute">
          {bi("HORIZONTAL SCROLL · 2002 → 2026 · TAGS ARE COLORED PER CATEGORY", "横向滚动 · 2002 → 2026 · 标签按类别着色", lang)}
        </p>
      </section>

      <section className="mt-10 space-y-6">
        {eras.map(era => (
          <Panel key={era.id} title={lang === "zh" ? era.zh : era.en} subtitle={bi(`${era.items.length} EVENTS`, `共 ${era.items.length} 事件`, lang)} code={`08.${era.id.slice(0,3)}`}>
            <ol className="space-y-3">
              {era.items.map(ev => (
                <li key={ev.date} className="grid md:grid-cols-[120px_140px_1fr] gap-3 panel rounded-sm p-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-ink-mute">{ev.date}</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest" style={{ color: TAG_COLOR[ev.tag] }}>{ev.tag} · {Array.from({ length: ev.weight }).map((_, i) => "▮").join("")}</span>
                  <div>
                    <div className="font-display text-lg">{lang === "zh" ? ev.title_zh : ev.title_en}</div>
                    <p className="mt-1 text-[13px] text-ink-dim leading-relaxed">{lang === "zh" ? ev.body_zh : ev.body_en}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Panel>
        ))}
      </section>
    </div>
  );
}
