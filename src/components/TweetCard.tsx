"use client";
import { useLang, useT } from "@/lib/i18n";
import { ArchiveTweet } from "@/data/tweets";
import { Meter } from "./Panel";
import Link from "next/link";

export function TweetCard({ t: tw, dense = false }: { t: ArchiveTweet; dense?: boolean }) {
  const { lang } = useLang();
  const tt = useT();
  const text = lang === "zh" ? tw.text_zh : tw.text_en;
  const summary = lang === "zh" ? tw.summary_zh : tw.summary_en;
  const semantic = lang === "zh" ? tw.semantic_zh : tw.semantic_en;
  const tone = tw.metrics.tone;
  const toneLabel = tone > 25 ? tt("lbl_bullish") : tone < -25 ? tt("lbl_bearish") : tt("lbl_neutral");
  const toneColor = tone > 25 ? "text-signal-acid" : tone < -25 ? "text-signal-red" : "text-ink-dim";
  const time = new Date(tw.ts);
  const stamp = `${time.toISOString().slice(0,10)} · ${time.toISOString().slice(11,16)} UTC`;

  return (
    <article className="panel rounded-md p-4 group hover:panel-glow-cyan transition-shadow">
      <header className="flex items-start gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-signal-cyan/30 to-signal-magenta/30 ring-1 ring-signal-cyan/30 grid place-items-center text-signal-cyan font-display font-bold">
          E
        </div>
        <div className="flex-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span className="font-display font-bold text-sm">@elonmusk</span>
            <span className="text-[10px] text-ink-mute font-mono uppercase tracking-widest">#{tw.id}</span>
            <span className="text-[10px] text-ink-mute font-mono ml-auto">{stamp}</span>
          </div>
          <p className="mt-2 text-[15px] leading-snug">{text}</p>
        </div>
      </header>

      <div className="mt-3 dotline"></div>

      <div className={`mt-3 grid gap-3 ${dense ? "grid-cols-2" : "grid-cols-2 md:grid-cols-4"}`}>
        <Meter label={tt("cc_virality")} value={tw.metrics.virality} accent="cyan" />
        <Meter label={tt("cc_meme_intensity")} value={tw.metrics.meme} accent="mag" />
        <Meter label={tt("cc_controversy")} value={tw.metrics.controversy} accent="red" />
        <Meter label={tt("cc_geo")} value={tw.metrics.geo} accent="amb" />
      </div>

      <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3 text-[10px] font-mono uppercase tracking-widest text-ink-mute">
        <div><span className="text-ink-dim">{tt("cc_emotion")}</span> · <span className={toneColor}>{toneLabel}</span></div>
        <div><span className="text-ink-dim">{tt("cc_tech")}</span> · <span className="text-signal-cyan">{tw.metrics.tech}</span></div>
        <div><span className="text-ink-dim">{tt("cc_swarm")}</span> · <span className="text-signal-acid">{tw.metrics.replyDensity} RPM</span></div>
        <div><span className="text-ink-dim">{tt("cc_shockwave")}</span> · <span className="text-signal-magenta">{tw.shockwaveKm.toLocaleString()} km</span></div>
      </div>

      <div className="mt-3 dotline"></div>
      <div className="mt-3 grid md:grid-cols-2 gap-3 text-[12px] leading-relaxed">
        <div>
          <div className="eyebrow text-signal-cyan mb-1">{tt("cc_summary")}</div>
          <p className="text-ink-dim">{summary}</p>
        </div>
        <div>
          <div className="eyebrow text-signal-magenta mb-1">{tt("cc_semantic")}</div>
          <p className="text-ink-dim">{semantic}</p>
        </div>
      </div>

      <div className="mt-3 dotline"></div>
      <div className="mt-3 flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest">
        <Link href={`/interpreter#${tw.id}`} className="text-signal-cyan hover:underline">{tt("read_more")} →</Link>
        <span className="text-ink-mute">{tw.category.join(" · ")}</span>
      </div>
    </article>
  );
}
