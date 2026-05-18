"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang, useT } from "@/lib/i18n";
import { clsx } from "clsx";

const ITEMS: { href: string; key: any; idx: string }[] = [
  { href: "/",              key: "nav_home",         idx: "01" },
  { href: "/cognitive",     key: "nav_cognitive",    idx: "02" },
  { href: "/market",        key: "nav_market",       idx: "03" },
  { href: "/memes",         key: "nav_meme",         idx: "04" },
  { href: "/prophecy",      key: "nav_prophecy",     idx: "05" },
  { href: "/network",       key: "nav_network",      idx: "06" },
  { href: "/interpreter",   key: "nav_interpreter",  idx: "07" },
  { href: "/timeline",      key: "nav_timeline",     idx: "08" },
  { href: "/civilization",  key: "nav_civilization", idx: "09" },
  { href: "/ai-features",   key: "nav_ai",           idx: "10" },
];

export function Nav() {
  const t = useT();
  const { lang, setLang } = useLang();
  const path = usePathname();
  return (
    <header className="sticky top-7 z-40 backdrop-blur">
      <div className="border-b border-bg-line bg-bg/70">
        <div className="mx-auto max-w-[1500px] flex items-center gap-6 px-4 lg:px-8 py-3">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <span className="relative h-7 w-7 rounded-sm bg-signal-cyan/10 ring-1 ring-signal-cyan/40 grid place-items-center">
              <span className="absolute inset-0 rounded-sm border border-signal-cyan/30 animate-pulse2"></span>
              <span className="text-signal-cyan font-display font-bold text-sm leading-none">Ψ</span>
            </span>
            <span className="font-display font-bold tracking-tight text-[15px] uppercase">
              {t("brand")}
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1 overflow-x-auto">
            {ITEMS.map((it) => {
              const active = path === it.href;
              return (
                <Link
                  key={it.href}
                  href={it.href}
                  className={clsx(
                    "group relative px-3 py-1.5 text-[11px] font-mono tracking-widest uppercase border border-transparent rounded-sm",
                    active
                      ? "text-signal-cyan border-signal-cyan/40 bg-signal-cyan/5 shadow-glow"
                      : "text-ink-dim hover:text-ink hover:border-bg-line",
                  )}
                >
                  <span className="text-ink-mute mr-1.5">{it.idx}</span>
                  {t(it.key)}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "zh" : "en")}
              className="text-[11px] font-mono tracking-widest uppercase border border-bg-line rounded-sm px-2.5 py-1.5 text-ink-dim hover:text-signal-cyan hover:border-signal-cyan/40"
              aria-label="Toggle language"
            >
              {t("lang_toggle")}
            </button>
            <div className="hidden md:flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-ink-mute">
              <span className="h-1.5 w-1.5 rounded-full bg-signal-acid animate-pulse2"></span>
              {t("status_live")}
            </div>
          </div>
        </div>
      </div>

      {/* mobile horizontal scroll nav */}
      <div className="lg:hidden border-b border-bg-line overflow-x-auto bg-bg-panel/70">
        <div className="flex gap-1 px-4 py-2 min-w-max">
          {ITEMS.map((it) => {
            const active = path === it.href;
            return (
              <Link
                key={it.href}
                href={it.href}
                className={clsx(
                  "px-2.5 py-1.5 text-[10px] font-mono tracking-widest uppercase rounded-sm shrink-0",
                  active
                    ? "text-signal-cyan border border-signal-cyan/40 bg-signal-cyan/5"
                    : "text-ink-dim border border-transparent hover:text-ink",
                )}
              >
                <span className="text-ink-mute mr-1">{it.idx}</span>
                {t(it.key)}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
