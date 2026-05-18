"use client";
import { useLang, useT, bi } from "@/lib/i18n";
import { Panel, SectionTitle, KPI } from "@/components/Panel";
import { MARKET_EVENTS, CHAOS_SERIES } from "@/data/markets";

export default function Market() {
  const { lang } = useLang();
  const t = useT();

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-12">
      <SectionTitle eyebrow={t("ml_eyebrow")} title={t("ml_title")} lede={t("ml_lede")} />

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label={t("ml_chaos")}   value="74" unit="/100" accent="amb" delta={bi("rolling 30d", "30 天滚动", lang)} />
        <KPI label={bi("EVENTS / 30D", "事件 / 30 天", lang)} value="11" accent="cyan" delta={bi("market-moving posts", "市场推动型帖文", lang)} />
        <KPI label={bi("AVG INTRA-MOVE", "平均盘中波动", lang)} value="±6.4" unit="%" accent="mag" delta={bi("first 60min post-tweet", "推文后 60 分钟", lang)} />
        <KPI label={bi("VOL POINTS Δ", "波动率点 Δ", lang)} value="+19" accent="red" delta={bi("avg. IV impulse", "平均隐含波动率冲击", lang)} />
      </section>

      <section className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <Panel title={t("ml_chaos")} subtitle={bi("30-day chaos series", "30 天混沌序列", lang)} code="03.A" glow="amb">
          <ChaosChart />
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Chaos = scaled blend of intraday volatility, options-IV impulse, and reply-swarm density. The three spikes are tweet-attributable events; the floor never returns to pre-2018 levels.",
              "混沌 = 盘中波动、期权 IV 冲击与回复群涌密度的加权混合。三处波峰可归因到具体推文；底线不再回到 2018 年前的水平。",
            )}
          </p>
        </Panel>

        <Panel title={t("ml_corr")} subtitle={bi("category × asset (illustrative)", "类目 × 资产（说明性）", lang)} code="03.B">
          <CorrelationMatrix />
        </Panel>
      </section>

      <section className="mt-10">
        <Panel title={t("ml_replay")} subtitle={bi("annotated event table", "标注事件表", lang)} code="03.C">
          <div className="overflow-x-auto">
            <table className="w-full text-[12px]">
              <thead>
                <tr className="text-left border-b border-bg-line">
                  {[
                    bi("DATE", "日期", lang), bi("ASSET", "资产", lang),
                    bi("PRE 30M", "前 30 分钟", lang), bi("POST 60M", "后 60 分钟", lang),
                    bi("CLOSE", "收盘", lang), bi("ΔIV", "ΔIV", lang),
                    bi("EVENT", "事件", lang),
                  ].map(h => (
                    <th key={h} className="px-3 py-2 font-mono text-[10px] uppercase tracking-widest text-ink-mute">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MARKET_EVENTS.map(e => (
                  <tr key={e.id} className="border-b border-bg-line/60 hover:bg-bg-panel2/40">
                    <td className="px-3 py-2 font-mono text-ink-dim">{e.date}</td>
                    <td className="px-3 py-2 font-mono text-signal-cyan">{e.asset}</td>
                    <td className={`px-3 py-2 font-mono kpi ${e.beforeIntra >= 0 ? "text-signal-acid" : "text-signal-red"}`}>{e.beforeIntra >= 0 ? "+" : ""}{e.beforeIntra.toFixed(1)}%</td>
                    <td className={`px-3 py-2 font-mono kpi ${e.postIntra >= 0 ? "text-signal-acid" : "text-signal-red"}`}>{e.postIntra >= 0 ? "+" : ""}{e.postIntra.toFixed(1)}%</td>
                    <td className={`px-3 py-2 font-mono kpi ${e.postEnd >= 0 ? "text-signal-acid" : "text-signal-red"}`}>{e.postEnd >= 0 ? "+" : ""}{e.postEnd.toFixed(1)}%</td>
                    <td className="px-3 py-2 font-mono text-signal-amber">+{e.volChange}</td>
                    <td className="px-3 py-2 text-ink-dim">{lang === "zh" ? e.caption_zh : e.caption_en}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </section>

      <section className="mt-10 grid lg:grid-cols-2 gap-6">
        <Panel title={t("ml_causal")} subtitle={bi("attribution framework", "归因框架", lang)} code="03.D" glow="mag">
          <p className="text-[13px] text-ink-dim leading-relaxed">
            {bi(
              "We never claim a single tweet 'caused' a move. We do claim that observable price action — within minutes of a post — is consistent across many years and many posts, and that the conditional distribution of asset returns post-tweet is statistically distinguishable from the baseline.",
              "我们从不主张某一条推文『导致』了某次价格变动。我们主张：发帖后数分钟内可观测的价格行为，在多年和多帖之间保持一致；推文后资产收益的条件分布，与基线在统计上可区分。",
            )}
          </p>
          <ul className="mt-4 space-y-3 text-[12px] text-ink-dim list-decimal pl-4 marker:text-signal-cyan">
            <li>{bi("Define event window: t–30m → t+24h.", "定义事件窗口：t–30m → t+24h。", lang)}</li>
            <li>{bi("Normalize by sector beta, vol regime, macro calendar.", "按行业 β、波动率 regime、宏观日历做归一化。", lang)}</li>
            <li>{bi("Compute residual return and IV impulse vs. matched non-event windows.", "计算残差收益与 IV 冲击，对比配对的非事件窗口。", lang)}</li>
            <li>{bi("Score persistence at t+24h to separate noise from impact.", "在 t+24h 评分持续性，以分离噪声与真实影响。", lang)}</li>
            <li>{bi("Aggregate across categories: market, political, meme, regulatory.", "在类目上聚合：市场、政治、迷因、监管。", lang)}</li>
          </ul>
        </Panel>

        <Panel title={bi("VOLATILITY HEATMAP", "波动率热力图", lang)} subtitle={bi("asset × tweet-category", "资产 × 推文类别", lang)} code="03.E">
          <VolHeat />
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Heat intensity = average IV impulse (points) attributable to tweets in that category-asset pairing. Doge/political pairings remain the most reactive.",
              "热度强度 = 该类别×资产配对下推文可归因的平均 IV 冲击（点）。Doge / 政治配对仍是最敏感的。",
            )}
          </p>
        </Panel>
      </section>
    </div>
  );
}

function ChaosChart() {
  const W = 720, H = 220;
  const xs = (i: number) => (i / (CHAOS_SERIES.length - 1)) * (W - 30) + 15;
  const ys = (v: number) => H - 30 - (v / 100) * (H - 50);
  const dC = CHAOS_SERIES.map((p, i) => `${i === 0 ? "M" : "L"}${xs(i)},${ys(p.chaos)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <defs>
        <linearGradient id="cf" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#ffb020" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffb020" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={`${dC} L${xs(CHAOS_SERIES.length - 1)},${H - 30} L${xs(0)},${H - 30} Z`} fill="url(#cf)" />
      <path d={dC} fill="none" stroke="#ffb020" strokeWidth={1.4} />
      {CHAOS_SERIES.map((p, i) => (
        <rect key={i} x={xs(i) - 2} y={H - 24} width={4} height={(p.tweetVol / 25) * 14}
              fill="#00e7ff" fillOpacity={0.7} />
      ))}
      <text x={W - 8} y={14} textAnchor="end" fontSize="8" fontFamily="JetBrains Mono" fill="#aab3c2" letterSpacing="0.1em">CHAOS 0–100</text>
      <text x={W - 8} y={H - 6} textAnchor="end" fontSize="8" fontFamily="JetBrains Mono" fill="#00e7ff" letterSpacing="0.1em">TWEET VOL.</text>
    </svg>
  );
}

function CorrelationMatrix() {
  const assets = ["TSLA", "DOGE", "BTC", "NVDA", "META", "DJT"];
  const cats   = ["MARKET", "MEME", "POLITICAL", "AI", "REGULATORY"];
  const M = cats.map((c) =>
    assets.map((a) => {
      const seed = (c.length * 13 + a.charCodeAt(0)) % 100;
      return Math.round((Math.sin(seed) * 0.5 + 0.5) * 100);
    }),
  );
  return (
    <svg viewBox="0 0 380 220" className="w-full">
      {M.map((row, ri) => row.map((v, ci) => (
        <g key={`${ri}-${ci}`}>
          <rect x={60 + ci * 50} y={20 + ri * 32} width={48} height={30}
                fill="#00e7ff" fillOpacity={v / 130 + 0.05} />
          <text x={60 + ci * 50 + 24} y={20 + ri * 32 + 19} textAnchor="middle"
                fontSize="9" fontFamily="JetBrains Mono"
                fill={v > 60 ? "#000" : "#e6ecf3"}>{v}</text>
        </g>
      )))}
      {assets.map((a, i) => (
        <text key={a} x={60 + i * 50 + 24} y={14} textAnchor="middle"
              fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2">{a}</text>
      ))}
      {cats.map((c, i) => (
        <text key={c} x={56} y={20 + i * 32 + 19} textAnchor="end"
              fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2">{c}</text>
      ))}
    </svg>
  );
}

function VolHeat() {
  const cats = ["MARKET", "MEME", "POLITICAL", "AI", "MEDIA", "REGUL."];
  const assets = ["TSLA", "DOGE", "BTC", "NVDA", "META", "DJT"];
  const M = cats.map(c =>
    assets.map(a => {
      const seed = (c.charCodeAt(0) + a.charCodeAt(0) * 5) % 30;
      return Math.round(2 + (Math.cos(seed) * 0.5 + 0.5) * 60);
    }),
  );
  return (
    <svg viewBox="0 0 380 240" className="w-full">
      {M.map((row, ri) => row.map((v, ci) => (
        <g key={`${ri}-${ci}`}>
          <rect x={60 + ci * 50} y={20 + ri * 32} width={48} height={30}
                fill="#ff2bd6" fillOpacity={v / 80 + 0.05} />
          <text x={60 + ci * 50 + 24} y={20 + ri * 32 + 19} textAnchor="middle"
                fontSize="9" fontFamily="JetBrains Mono"
                fill={v > 45 ? "#000" : "#e6ecf3"}>{v}</text>
        </g>
      )))}
      {assets.map((a, i) => (
        <text key={a} x={60 + i * 50 + 24} y={14} textAnchor="middle"
              fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2">{a}</text>
      ))}
      {cats.map((c, i) => (
        <text key={c} x={56} y={20 + i * 32 + 19} textAnchor="end"
              fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2">{c}</text>
      ))}
    </svg>
  );
}
