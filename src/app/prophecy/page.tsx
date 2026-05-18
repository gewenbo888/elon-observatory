"use client";
import { useLang, useT, bi } from "@/lib/i18n";
import { Panel, SectionTitle, KPI, Meter } from "@/components/Panel";
import { PREDICTIONS } from "@/data/predictions";

export default function Prophecy() {
  const { lang } = useLang();
  const t = useT();

  const avgAccuracy = Math.round(PREDICTIONS.reduce((a, p) => a + p.accuracy, 0) / PREDICTIONS.length);
  const avgDelay = (PREDICTIONS.reduce((a, p) => a + p.delay_years, 0) / PREDICTIONS.length).toFixed(1);
  const credibility = Math.max(0, Math.min(100, Math.round(avgAccuracy - Number(avgDelay) * 3)));

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-12">
      <SectionTitle eyebrow={t("pp_eyebrow")} title={t("pp_title")} lede={t("pp_lede")} />

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label={t("pp_accuracy")}   value={avgAccuracy}  unit="/100"  accent="cyan" delta={bi("integral of forecasts", "预测积分", lang)} />
        <KPI label={bi("AVG DELAY", "平均延迟", lang)} value={avgDelay} unit={bi("yrs", "年", lang)} accent="amb" delta={bi("vs. stated target", "对比承诺时间", lang)} />
        <KPI label={t("pp_credibility")} value={credibility} unit="/100" accent="mag" delta={bi("accuracy − 3 × delay", "准确度 − 3 × 延迟", lang)} />
        <KPI label={bi("TRACKED CLAIMS", "追踪命题", lang)} value={PREDICTIONS.length} accent="acid" />
      </section>

      <section className="mt-10">
        <Panel title={t("pp_replay")} subtitle={bi("each claim, scored", "逐条命题，逐条评分", lang)} code="05.A">
          <div className="grid md:grid-cols-2 gap-4">
            {PREDICTIONS.map(p => (
              <article key={p.id} className="panel rounded-md p-4">
                <header className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-signal-cyan">{p.id} · {p.year_stated}</span>
                  <h3 className="h-display text-lg flex-1">{lang === "zh" ? p.topic_zh : p.topic_en}</h3>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-ink-mute">{bi("target", "目标", lang)} {p.target}</span>
                </header>
                <div className="mt-2 text-[13px] leading-relaxed">
                  <div className="eyebrow text-signal-amber mb-1">{bi("CLAIMED", "曾承诺", lang)}</div>
                  <p className="text-ink-dim">{lang === "zh" ? p.claim_zh : p.claim_en}</p>
                </div>
                <div className="mt-3 text-[13px] leading-relaxed">
                  <div className="eyebrow text-signal-cyan mb-1">{bi("REALITY", "现实结果", lang)}</div>
                  <p className="text-ink-dim">{lang === "zh" ? p.outcome_zh : p.outcome_en}</p>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <Meter label={bi("ACCURACY", "准确度", lang)} value={p.accuracy} accent={p.accuracy > 60 ? "acid" : p.accuracy > 30 ? "amb" : "red"} />
                  <div className="flex items-end justify-between text-[11px] font-mono uppercase tracking-widest">
                    <span className="text-ink-mute">{bi("DELAY", "延迟", lang)}</span>
                    <span className={`${p.delay_years > 4 ? "text-signal-red" : p.delay_years > 1 ? "text-signal-amber" : "text-signal-acid"}`}>{p.delay_years} {bi("yrs", "年", lang)}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mt-10 grid lg:grid-cols-2 gap-6">
        <Panel title={bi("CREDIBILITY OVER TIME", "可信度随时间", lang)} subtitle={bi("cumulative accuracy", "累积准确度", lang)} code="05.B" glow="cyan">
          <CredCurve />
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Cumulative accuracy decays in the late 2010s as more high-confidence consumer claims (FSD-2018, Robotaxi-2020) miss; it recovers slightly post-2023 as longer-horizon claims close out.",
              "2010 年代末，随着更多高自信消费者级承诺（FSD-2018、Robotaxi-2020）落空，累积准确度衰减；2023 年后随着长周期命题逐步收口而轻微回升。",
            )}
          </p>
        </Panel>

        <Panel title={bi("CLAIM TYPOLOGY", "命题分类", lang)} subtitle={bi("which categories survive?", "哪些类目存活？", lang)} code="05.C" glow="amb">
          <ul className="space-y-3 text-[13px]">
            {["rocket","ev","ai","tunnel","neural","energy"].map(cat => {
              const xs = PREDICTIONS.filter(p => p.category === cat);
              if (!xs.length) return null;
              const acc = Math.round(xs.reduce((a, p) => a + p.accuracy, 0) / xs.length);
              return (
                <li key={cat} className="flex items-center gap-3 panel rounded-sm p-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest w-20 text-signal-cyan">{cat}</span>
                  <div className="flex-1"><Meter value={acc} accent={acc > 60 ? "acid" : acc > 30 ? "amb" : "red"} /></div>
                  <span className="kpi text-base w-12 text-right">{acc}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Aerospace claims consistently outperform vehicle-autonomy and tunneling claims. Neural / human-interface claims have improved over time as the lab has stabilized.",
              "航天命题长期跑赢『车辆自动驾驶』与『隧道』命题。Neural / 人机接口命题随着实验室稳定而改善。",
            )}
          </p>
        </Panel>
      </section>

      <section className="mt-10 panel rounded-md p-6">
        <div className="eyebrow text-signal-cyan">{bi("ALTERNATE TIMELINE", "替代时间线", lang)}</div>
        <h3 className="h-display text-3xl mt-2">{bi("What if every prediction had landed on time?", "如果所有预测都按时兑现？", lang)}</h3>
        <div className="mt-4 grid md:grid-cols-3 gap-6 text-[13px] text-ink-dim leading-relaxed">
          <p>{bi(
            "A crewed Mars sortie in 2024. A million-strong Robotaxi fleet in 2020. Solar-Roof at residential price-parity in 2018. The forecast is a portrait of a possible world the operator believed was within reach.",
            "2024 年载人火星短任务；2020 年百万级 Robotaxi 车队；2018 年 Solar Roof 价比常规屋顶。这些预测是该操作者曾相信触手可及的另一个世界的画像。",
          )}</p>
          <p>{bi(
            "Markets would have priced Tesla 60–80% higher; aerospace ETFs would have repriced an order of magnitude; AI policy would have arrived four years earlier.",
            "Tesla 估值将再高 60–80%；航天 ETF 将完成一个数量级的重估；AI 政策将提前四年到来。",
          )}</p>
          <p>{bi(
            "What actually happened: the claims operated as commitment devices and recruiting funnels long before they operated as engineering targets. The shortfall is the product.",
            "实际发生的是：这些命题在成为工程目标之前，先长期作为承诺装置与招聘漏斗运行。差距本身即产品。",
          )}</p>
        </div>
      </section>
    </div>
  );
}

function CredCurve() {
  const years = Array.from({ length: 13 }).map((_, i) => 2014 + i);
  // accumulated accuracy line — illustrative
  const accValues = [85, 82, 78, 70, 58, 50, 44, 42, 41, 43, 47, 51, 55];
  const W = 480, H = 200;
  const xs = (i: number) => (i / (years.length - 1)) * (W - 30) + 15;
  const ys = (v: number) => H - 20 - (v / 100) * (H - 30);
  const d = accValues.map((v, i) => `${i === 0 ? "M" : "L"}${xs(i)},${ys(v)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <defs>
        <linearGradient id="cg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00e7ff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#00e7ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L${xs(years.length - 1)},${H - 20} L${xs(0)},${H - 20} Z`} fill="url(#cg2)" />
      <path d={d} fill="none" stroke="#00e7ff" strokeWidth={1.6} />
      {years.map((y, i) => i % 2 === 0 ? (
        <text key={y} x={xs(i)} y={H - 4} textAnchor="middle"
              fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2">{y}</text>
      ) : null)}
    </svg>
  );
}
