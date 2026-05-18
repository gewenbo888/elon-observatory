"use client";
import { useEffect, useMemo, useState } from "react";
import { I18nContext, Lang } from "@/lib/i18n";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && (localStorage.getItem("eo_lang") as Lang)) || null;
    if (saved === "en" || saved === "zh") setLang(saved);
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("eo_lang", lang);
      document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
      document.body.classList.toggle("lang-zh", lang === "zh");
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang }), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
