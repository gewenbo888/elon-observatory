export interface MarketEvent {
  id: string;
  date: string;
  asset: "TSLA" | "DOGE" | "BTC" | "NVDA" | "META" | "GOOGL" | "DJT" | "USD";
  tweetIdRef?: string;
  beforeIntra: number;     // % move t-30min → t0
  postIntra: number;       // % move t0 → t+60min
  postEnd: number;         // % move t0 → close
  volChange: number;       // implied vol delta (vol points)
  caption_en: string; caption_zh: string;
}

export const MARKET_EVENTS: MarketEvent[] = [
  { id: "M-1", date: "2018-08-07", asset: "TSLA",
    beforeIntra: 0.4, postIntra: 11.0, postEnd: 7.8, volChange: 22,
    caption_en: "'Funding secured' tweet. Trading halted intraday; SEC settlement follows.",
    caption_zh: "『资金已到位』推文。盘中停牌；随后 SEC 和解。" },
  { id: "M-2", date: "2020-05-01", asset: "TSLA",
    beforeIntra: 0.2, postIntra: -10.3, postEnd: -10.3, volChange: 12,
    caption_en: "'Tesla stock price too high imo' wipes ~$14B in market cap.",
    caption_zh: "『Tesla 股价太高了』抹去约 140 亿美元市值。" },
  { id: "M-3", date: "2021-02-04", asset: "DOGE",
    beforeIntra: 1.0, postIntra: 49.0, postEnd: 35.4, volChange: 40,
    caption_en: "'Dogecoin is the people's crypto' — half-day +49% intraday.",
    caption_zh: "『Doge 是人民的加密货币』——半日内 +49%。" },
  { id: "M-4", date: "2021-05-11", asset: "DOGE",
    beforeIntra: -1.5, postIntra: -18.0, postEnd: -22.0, volChange: 38,
    caption_en: "SNL appearance reads as bearish; Doge -22% on close.",
    caption_zh: "SNL 出场被解读为利空；Doge 收盘 -22%。" },
  { id: "M-5", date: "2021-06-13", asset: "BTC",
    beforeIntra: 0.8, postIntra: 8.2, postEnd: 6.7, volChange: 18,
    caption_en: "Renewable-mining acceptance comment; BTC +6.7% on close.",
    caption_zh: "可再生能源挖矿表态；BTC 收盘 +6.7%。" },
  { id: "M-6", date: "2022-04-25", asset: "TSLA",
    beforeIntra: -0.6, postIntra: -5.4, postEnd: -6.0, volChange: 14,
    caption_en: "Twitter-deal agreement; TSLA -6% on financing optics.",
    caption_zh: "Twitter 收购协议达成；TSLA 因融资观感 -6%。" },
  { id: "M-7", date: "2022-10-27", asset: "TSLA",
    beforeIntra: 0.4, postIntra: -2.0, postEnd: -2.1, volChange: 9,
    caption_en: "Acquisition closes; attention-capital tension priced in.",
    caption_zh: "收购交割；注意力-资本张力被计入价格。" },
  { id: "M-8", date: "2024-07-14", asset: "DJT",
    beforeIntra: 0.8, postIntra: 31.5, postEnd: 25.0, volChange: 60,
    caption_en: "Day after public endorsement; DJT +25% on close.",
    caption_zh: "公开背书次日；DJT 收盘 +25%。" },
  { id: "M-9", date: "2024-11-13", asset: "TSLA",
    beforeIntra: 1.2, postIntra: 14.7, postEnd: 13.9, volChange: 17,
    caption_en: "DOGE federal role announced; TSLA breaks higher on policy proximity.",
    caption_zh: "公布 DOGE 联邦角色；TSLA 因政策接近度突破上行。" },
  { id: "M-10", date: "2025-06-05", asset: "TSLA",
    beforeIntra: -0.6, postIntra: -8.8, postEnd: -14.3, volChange: 24,
    caption_en: "Public feud with administration; TSLA -14% in a single session.",
    caption_zh: "与政府公开决裂；TSLA 单日 -14%。" },
  { id: "M-11", date: "2025-09-15", asset: "TSLA",
    beforeIntra: 0.4, postIntra: 4.1, postEnd: 7.3, volChange: 11,
    caption_en: "Trillion-dollar compensation vote approved; TSLA +7.3% on close.",
    caption_zh: "万亿美元薪酬投票通过；TSLA 收盘 +7.3%。" },
  { id: "M-12", date: "2026-03-15", asset: "TSLA",
    beforeIntra: 0.5, postIntra: 5.6, postEnd: 6.8, volChange: 10,
    caption_en: "Public reconciliation arc; TSLA prices in policy detente.",
    caption_zh: "公开和解弧；TSLA 计入政策缓和。" },
];

// Per-asset rolling chaos index across 30 days (illustrative)
export const CHAOS_SERIES: { date: string; chaos: number; tweetVol: number }[] = Array.from({ length: 30 }).map((_, i) => {
  const day = new Date(2026, 3, 19 + i);
  const phase = Math.sin(i / 4) * 30 + 50;
  const spike = (i === 8 || i === 17 || i === 25) ? 25 : 0;
  return {
    date: day.toISOString().slice(0, 10),
    chaos: Math.max(8, Math.min(98, phase + spike + (i % 3 === 0 ? -8 : 4))),
    tweetVol: Math.max(2, Math.round(8 + Math.sin(i / 2.5) * 6 + (spike ? 12 : 0))),
  };
});
