"use client";
import { useT } from "@/lib/i18n";

export function Footer() {
  const t = useT();
  return (
    <footer className="border-t border-bg-line mt-32">
      <div className="mx-auto max-w-[1500px] px-4 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-6 w-6 rounded-sm bg-signal-cyan/10 ring-1 ring-signal-cyan/40 grid place-items-center text-signal-cyan font-display font-bold text-sm">Ψ</span>
            <span className="font-display font-bold uppercase tracking-tight">{t("brand")}</span>
          </div>
          <div className="mt-3 text-xs text-ink-mute font-mono uppercase tracking-widest">
            {t("status_corpus")}
          </div>
        </div>
        <div className="md:col-span-2 text-[12px] leading-relaxed text-ink-dim max-w-prose">
          {t("disclaimer")}
        </div>
      </div>
      <div className="border-t border-bg-line">
        <div className="mx-auto max-w-[1500px] px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest text-ink-mute">
          <span>BUILD · 2026.05.19 · A1.0</span>
          <span>PART OF THE PSYVERSE · psyverse.fun</span>
        </div>
      </div>
    </footer>
  );
}
