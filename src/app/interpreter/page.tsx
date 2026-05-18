"use client";
import { useLang, useT, bi } from "@/lib/i18n";
import { Panel, SectionTitle } from "@/components/Panel";
import { TWEETS } from "@/data/tweets";
import { useState } from "react";
import { clsx } from "clsx";

export default function Interpreter() {
  const { lang } = useLang();
  const t = useT();
  const [active, setActive] = useState<string>(TWEETS[0].id);
  const tw = TWEETS.find(t => t.id === active) ?? TWEETS[0];
  const L = (a: string, b: string) => lang === "zh" ? b : a;

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-12">
      <SectionTitle eyebrow={t("in_eyebrow")} title={t("in_title")} lede={t("in_lede")} />

      <section className="mt-10 grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="space-y-2 lg:sticky lg:top-32 self-start max-h-[calc(100vh-12rem)] overflow-y-auto pr-1">
          {TWEETS.map(t => {
            const isOn = t.id === active;
            return (
              <button key={t.id}
                      onClick={() => setActive(t.id)}
                      className={clsx(
                        "w-full text-left panel rounded-sm p-3 hover:panel-glow-cyan transition-shadow",
                        isOn ? "panel-glow-cyan" : "",
                      )}>
                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-ink-mute">
                  <span className="text-signal-cyan">{t.id}</span>
                  <span className="ml-auto">{new Date(t.ts).toISOString().slice(5, 10)}</span>
                </div>
                <div className="mt-1 text-[12px] leading-snug text-ink line-clamp-3">{lang === "zh" ? t.text_zh : t.text_en}</div>
              </button>
            );
          })}
        </aside>

        <div id={tw.id} className="space-y-6">
          {/* Featured tweet */}
          <Panel title={bi("FEATURED POST", "重点帖文", lang)} subtitle={tw.id + " · " + tw.ts} code="07.A" glow="cyan">
            <p className="h-display text-2xl leading-snug">{lang === "zh" ? tw.text_zh : tw.text_en}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-widest">
              {tw.category.map(c => <span key={c} className="border border-bg-line rounded-sm px-2 py-0.5 text-ink-dim">{c}</span>)}
            </div>
          </Panel>

          {/* 7 lenses */}
          <Panel title={bi("SEVEN LENSES", "七重透镜", lang)} subtitle={bi("simultaneous readings", "同时阅读", lang)} code="07.B">
            <div className="grid md:grid-cols-2 gap-4">
              <Lens k="07.1" label={t("in_lens_plain")}     accent="cyan"    en={tw.lenses.plain_en}     zh={tw.lenses.plain_zh} />
              <Lens k="07.2" label={t("in_lens_strategic")} accent="acid"    en={tw.lenses.strat_en}     zh={tw.lenses.strat_zh} />
              <Lens k="07.3" label={t("in_lens_financial")} accent="amb"     en={tw.lenses.fin_en}       zh={tw.lenses.fin_zh}   />
              <Lens k="07.4" label={t("in_lens_geo")}       accent="red"     en={tw.lenses.geo_en}       zh={tw.lenses.geo_zh}   />
              <Lens k="07.5" label={t("in_lens_meme")}      accent="mag"     en={tw.lenses.meme_en}      zh={tw.lenses.meme_zh}  />
              <Lens k="07.6" label={t("in_lens_psych")}     accent="violet"  en={tw.lenses.psych_en}     zh={tw.lenses.psych_zh} />
              <Lens k="07.7" label={t("in_lens_tech")}      accent="cyan"    en={tw.lenses.tech_en}      zh={tw.lenses.tech_zh}  />
            </div>
          </Panel>

          {/* Meta */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            <MetaBlock title={t("in_means")} en={tw.meta.means_en} zh={tw.meta.means_zh} accent="cyan" />
            <MetaBlock title={t("in_hidden")} en={tw.meta.hidden_en} zh={tw.meta.hidden_zh} accent="mag" />
            <MetaBlock title={t("in_2order")} en={tw.meta.so_en} zh={tw.meta.so_zh} accent="amb" />
            <MetaBlock title={t("in_react")} en={tw.meta.react_en} zh={tw.meta.react_zh} accent="acid" />
            <MetaBlock title={t("in_narr")} en={tw.meta.narr_en} zh={tw.meta.narr_zh} accent="red" />
          </div>
        </div>
      </section>
    </div>
  );
}

function Lens({ k, label, accent, en, zh }: { k: string; label: string; accent: "cyan" | "mag" | "amb" | "acid" | "red" | "violet"; en: string; zh: string }) {
  const { lang } = useLang();
  const c = {
    cyan: "text-signal-cyan", mag: "text-signal-magenta", amb: "text-signal-amber",
    acid: "text-signal-acid", red: "text-signal-red", violet: "text-signal-violet",
  }[accent];
  return (
    <article className="panel rounded-sm p-4">
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-mono text-signal-cyan tracking-widest">{k}</span>
        <span className={clsx("eyebrow", c)}>{label}</span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-ink-dim">{lang === "zh" ? zh : en}</p>
    </article>
  );
}

function MetaBlock({ title, en, zh, accent }: { title: string; en: string; zh: string; accent: "cyan" | "mag" | "amb" | "acid" | "red" }) {
  const { lang } = useLang();
  const c = {
    cyan: "text-signal-cyan", mag: "text-signal-magenta", amb: "text-signal-amber",
    acid: "text-signal-acid", red: "text-signal-red",
  }[accent];
  return (
    <article className="panel rounded-sm p-4">
      <div className={clsx("eyebrow", c)}>{title}</div>
      <p className="mt-2 text-[12px] leading-relaxed text-ink-dim">{lang === "zh" ? zh : en}</p>
    </article>
  );
}
