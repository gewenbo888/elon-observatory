// Hourly average posting count (UTC) across a typical week, illustrative
export const HOURLY: number[] = [
  // 0  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23
  18,16,12, 9, 5, 4, 5, 6, 9,12,14,18,22,26,30,34,38,42,48,52,46,38,28,22,
];

// 14-day rolling emotional volatility (illustrative)
export const VOLATILITY: { day: number; tone: number; volatility: number; conflictEngagement: number }[] =
  Array.from({ length: 28 }).map((_, i) => {
    const tone = Math.round(Math.sin(i / 3.2) * 35 + (i % 5 === 0 ? -15 : 8));
    const vol  = Math.round(20 + Math.abs(Math.sin(i / 2.1)) * 60 + (i % 4 === 0 ? 12 : 0));
    const conf = Math.round(15 + Math.abs(Math.cos(i / 2.7)) * 70);
    return { day: i, tone, volatility: vol, conflictEngagement: conf };
  });

// Radar axes (state-of-mind), 0..100
export const RADAR_AXES = [
  { id: "tech_optimism", en: "Tech-Optimism",      zh: "技术乐观",     value: 88 },
  { id: "doom",          en: "Existential Doom",   zh: "末日感",       value: 64 },
  { id: "conflict",      en: "Conflict Engagement", zh: "冲突卷入度",   value: 92 },
  { id: "irony",         en: "Irony Density",      zh: "反讽密度",     value: 76 },
  { id: "pragmatism",    en: "Pragmatism",         zh: "实用主义",     value: 58 },
  { id: "grand_strategy", en: "Grand Strategy",    zh: "大战略思维",   value: 71 },
  { id: "self_reference", en: "Self-Reference",    zh: "自我指涉",     value: 80 },
  { id: "mythos",        en: "Mythos Building",    zh: "神话建构",     value: 84 },
];

// Ideological drift, year → relative position (-100 left .. +100 right)
export const DRIFT = [
  { year: 2009, pos:  -8, label_en: "tech-libertarian",      label_zh: "技术自由意志" },
  { year: 2012, pos:  -4, label_en: "neutral-engineer",      label_zh: "中立工程师" },
  { year: 2016, pos:   5, label_en: "post-political mythic", label_zh: "后政治神话" },
  { year: 2018, pos:  10, label_en: "anti-press",            label_zh: "反媒体" },
  { year: 2020, pos:  18, label_en: "pandemic-skeptic",      label_zh: "疫情质疑" },
  { year: 2022, pos:  30, label_en: "platform sovereign",    label_zh: "平台主权" },
  { year: 2024, pos:  55, label_en: "endorsement",           label_zh: "公开背书" },
  { year: 2025, pos:  62, label_en: "federal role",          label_zh: "联邦角色" },
  { year: 2026, pos:  48, label_en: "post-DOGE detente",     label_zh: "后 DOGE 缓和" },
];

// Sarcasm/irony layers per 100 posts (illustrative)
export const IRONY = [
  { year: 2012, single: 4, double: 1, triple: 0 },
  { year: 2015, single: 9, double: 3, triple: 1 },
  { year: 2018, single: 14, double: 8, triple: 2 },
  { year: 2020, single: 22, double: 14, triple: 5 },
  { year: 2022, single: 31, double: 22, triple: 11 },
  { year: 2024, single: 38, double: 27, triple: 16 },
  { year: 2026, single: 41, double: 32, triple: 21 },
];

export const SLEEP_BLOCK = {
  // For each weekday 0..6, slot of inferred sleep window in 24h UTC
  // Values: 0=high posting, 1=low, 2=inferred sleep
  weekly: [
    [0,0,1,2,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,2,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,2,2,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,2,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,1,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,1,2,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,1,2,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
  ],
};

// Civilization-dashboard metrics (0..100)
export const CIV = {
  axes: [
    { id: "market",  en: "Market Influence",       zh: "市场影响力",     value: 87 },
    { id: "media",   en: "Media Influence",        zh: "媒体影响力",     value: 92 },
    { id: "tech",    en: "Technological Influence", zh: "技术影响力",    value: 84 },
    { id: "geo",     en: "Geopolitical Influence", zh: "地缘影响力",     value: 71 },
    { id: "ai",      en: "AI Acceleration",        zh: "AI 加速力",      value: 79 },
    { id: "meme",    en: "Meme Influence",         zh: "迷因影响力",     value: 95 },
    { id: "atten",   en: "Attention Gravity",      zh: "注意力引力",     value: 98 },
    { id: "amplify", en: "Civ.-Scale Amplification", zh: "文明级放大",  value: 88 },
  ],
  pulse: [
    { en: "Markets",   zh: "市场",     intensity: 0.86 },
    { en: "Politics",  zh: "政治",     intensity: 0.74 },
    { en: "AI policy", zh: "AI 政策",  intensity: 0.81 },
    { en: "Pop culture", zh: "流行文化", intensity: 0.92 },
    { en: "Foreign",   zh: "外部世界", intensity: 0.62 },
  ],
};
