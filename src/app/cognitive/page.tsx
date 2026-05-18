"use client";
import { useLang, useT, bi } from "@/lib/i18n";
import { Panel, SectionTitle, KPI, Meter } from "@/components/Panel";
import { RadarChart } from "@/components/RadarChart";
import { Sparkline } from "@/components/Sparkline";
import { HOURLY, VOLATILITY, RADAR_AXES, DRIFT, IRONY, SLEEP_BLOCK } from "@/data/cognitive";

export default function Cognitive() {
  const { lang } = useLang();
  const t = useT();

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-12">
      <SectionTitle
        eyebrow={t("ce_eyebrow")}
        title={t("ce_title")}
        lede={t("ce_lede")}
      />

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label={t("ce_freq")}    value="62" unit={bi("posts/day", "条/天", lang)} accent="cyan" delta={bi("28d rolling mean", "28 天滚动均值", lang)} />
        <KPI label={t("ce_sleep")}   value="3:11" unit={bi("h window", "小时窗口", lang)} accent="mag"  delta={bi("inferred from gaps", "由发帖间隔推定", lang)} />
        <KPI label={t("ce_vol")}     value="74" unit="/100" accent="amb" delta={bi("conflict-engagement loaded", "冲突卷入度高", lang)} />
        <KPI label={t("ce_drift")}   value="+48" unit="Δ" accent="red" delta={bi("vs 2009 baseline", "相较 2009 基线", lang)} />
      </section>

      {/* Hourly posting + sleep block */}
      <section className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <Panel title={t("ce_freq")} subtitle={bi("hourly distribution (UTC)", "小时分布（UTC）", lang)} code="02.A" glow="cyan">
          <HourlyChart values={HOURLY} />
          <p className="mt-4 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Distinctive bimodal profile: a midday Pacific-time cluster and a late-night spike between 19–22h Pacific. The night cluster reliably skews more conflictual and ironic.",
              "明显的双峰分布：太平洋时区中午簇 + 太平洋时区晚 19–22 时夜间峰。夜间簇可靠地偏冲突、偏反讽。",
            )}
          </p>
        </Panel>

        <Panel title={t("ce_sleep")} subtitle={bi("week × hour grid", "周 × 小时网格", lang)} code="02.B">
          <SleepGrid />
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Cells are coded by inferred posting state: dark = high activity, mid = low, faint = inferred sleep. Weekend windows are visibly shorter and less stable.",
              "格子按推定的发帖状态着色：深 = 高活跃、中 = 低活跃、淡 = 推定睡眠。周末的睡眠窗明显更短且不稳定。",
            )}
          </p>
        </Panel>
      </section>

      {/* Volatility + radar */}
      <section className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-6">
        <Panel title={t("ce_vol")} subtitle={bi("28-day tone × volatility × conflict", "28 天情绪 × 波动 × 冲突", lang)} code="02.C" glow="mag">
          <VolatilityChart />
          <div className="mt-4 grid grid-cols-3 gap-3 text-[11px] font-mono uppercase tracking-widest">
            <div><span className="inline-block h-2 w-3 align-middle bg-signal-cyan mr-2" />{bi("TONE", "情绪", lang)}</div>
            <div><span className="inline-block h-2 w-3 align-middle bg-signal-amber mr-2" />{bi("VOLATILITY", "波动", lang)}</div>
            <div><span className="inline-block h-2 w-3 align-middle bg-signal-red mr-2" />{bi("CONFLICT", "冲突", lang)}</div>
          </div>
        </Panel>

        <Panel title={t("ce_state")} subtitle={bi("8-axis radar", "八轴雷达", lang)} code="02.D" glow="cyan">
          <RadarChart axes={RADAR_AXES} />
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Each axis is an aggregated read across the 28-day window. The model holds the operator as simultaneously tech-optimist, doom-coded, and conflict-leaning — an unusual but stable combination.",
              "每条轴是 28 天窗口下的聚合读数。模型同时呈现『技术乐观 + 末日感 + 冲突倾向』——一种少见但稳定的组合。",
            )}
          </p>
        </Panel>
      </section>

      {/* Ideological drift */}
      <section className="mt-10">
        <Panel title={t("ce_drift")} subtitle={bi("ideological position 2009 → 2026", "意识形态位置 2009 → 2026", lang)} code="02.E" glow="amb">
          <DriftChart />
          <div className="mt-4 grid md:grid-cols-3 gap-4 text-[12px] text-ink-dim leading-relaxed">
            <div>
              <div className="eyebrow text-signal-cyan mb-1">2009 → 2018</div>
              {bi(
                "Tech-libertarian, science-coded, deliberately apolitical. Press-skeptic register emerges late.",
                "技术自由意志、科学化、刻意去政治化。反媒体语气晚期才出现。",
              )}
            </div>
            <div>
              <div className="eyebrow text-signal-amber mb-1">2020 → 2024</div>
              {bi(
                "Pandemic-skepticism becomes a gateway; platform takeover gives infrastructural backing to the drift.",
                "疫情质疑成为切口；平台收购为这次漂移提供基础设施。",
              )}
            </div>
            <div>
              <div className="eyebrow text-signal-magenta mb-1">2025 → now</div>
              {bi(
                "Formal political role, then exit, then partial reconciliation. Trajectory is no longer monotonic.",
                "先就任正式政治职位，再离开，再部分和解。轨迹不再单调。",
              )}
            </div>
          </div>
        </Panel>
      </section>

      {/* Sarcasm layers */}
      <section className="mt-10 grid lg:grid-cols-2 gap-6">
        <Panel title={t("ce_sarcasm")} subtitle={bi("layers per 100 posts", "每 100 帖中的层数", lang)} code="02.F">
          <IronyBars />
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Triple-layered irony — a meme of a meme of a meme — was rare before 2018 and is now a routine register. Plausible deniability scales with depth.",
              "三重反讽——迷因的迷因的迷因——2018 年前罕见，如今已是常规语气。合理推诿随深度上升。",
            )}
          </p>
        </Panel>
        <Panel title={t("ce_escalation")} subtitle={bi("escalation ladder pattern", "升级阶梯模式", lang)} code="02.G">
          <ol className="space-y-3 text-[13px] leading-relaxed">
            {[
              ["RUNG 1", bi("Sardonic quote-tweet, one-word reply ('Concerning').", "讽刺式引用转发，单词回复（『令人担忧的』）。", lang)],
              ["RUNG 2", bi("Direct insult; first-person stake declared.", "直接侮辱；第一人称立场公开。", lang)],
              ["RUNG 3", bi("Threat of platform action: ban, demonetize, suspend.", "威胁平台动作：封号、断收、暂停。", lang)],
              ["RUNG 4", bi("Legal action invoked; litigation funding implied.", "诉诸法律；暗示提供诉讼资金。", lang)],
              ["RUNG 5", bi("Coalition activation: allies, sub-influencers, mass replies.", "联盟激活：盟友、子影响者、群发回复。", lang)],
              ["RUNG 6", bi("Policy or platform-level change deployed in response.", "回应中部署政策或平台层面的变更。", lang)],
            ].map(([rung, txt]) => (
              <li key={rung as string} className="flex items-start gap-3 panel rounded-sm p-3">
                <span className="text-signal-cyan font-mono text-[10px] uppercase tracking-widest">{rung}</span>
                <span className="text-ink-dim">{txt}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </section>

      {/* Behavioral signature */}
      <section className="mt-10 panel rounded-md p-6 hatch">
        <div className="eyebrow text-signal-cyan">{bi("BEHAVIORAL SIGNATURE", "行为签名", lang)}</div>
        <h3 className="h-display text-3xl mt-2">{bi("The Operator's Pattern Fingerprint", "操作者的模式指纹", lang)}</h3>
        <div className="mt-4 grid md:grid-cols-3 gap-6 text-[13px] leading-relaxed text-ink-dim">
          <p>{bi(
            "Open with a flat declarative. Append a sardonic rhetorical question. Disappear for 90 minutes. Reappear with a meme that ratifies the original claim through irony, not argument.",
            "以平直陈述句开篇，附以略带讽刺的反问；消失 90 分钟，再以一则通过反讽而非论证来背书原命题的迷因重新出场。",
          )}</p>
          <p>{bi(
            "Engage hostile replies in burst-mode: 4–7 quick punches, then withdrawal. Conflict is not improvised; it is structured like a boxing round.",
            "对敌意回复采用爆发模式：4–7 次快速出拳后撤离。冲突并非临场，而是像一回合拳赛被结构化。",
          )}</p>
          <p>{bi(
            "Strategic posts are typed in the morning; impulse posts arrive late-night. The mismatch between those two posting personas drives the operator's signature unpredictability.",
            "战略性帖文清晨发出；冲动型帖文深夜到达。两种发帖人格之间的错配，构成该操作者标志性的不可预测性。",
          )}</p>
        </div>
      </section>
    </div>
  );
}

function HourlyChart({ values }: { values: number[] }) {
  const max = Math.max(...values);
  return (
    <svg viewBox="0 0 480 160" className="w-full">
      {values.map((v, i) => {
        const h = (v / max) * 130;
        return (
          <g key={i}>
            <rect x={i * 20 + 2} y={150 - h} width={16} height={h}
                  fill="url(#gh)" />
            <text x={i * 20 + 10} y={158} textAnchor="middle"
                  fontSize="7" fontFamily="JetBrains Mono" fill="#6b7689"
                  letterSpacing="0.1em">{String(i).padStart(2, "0")}</text>
          </g>
        );
      })}
      <defs>
        <linearGradient id="gh" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00e7ff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00e7ff" stopOpacity="0.15" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SleepGrid() {
  const map = ["#0a0d14", "#1a2231", "#3a4252", "#00e7ff"];
  return (
    <svg viewBox="0 0 480 180" className="w-full">
      {SLEEP_BLOCK.weekly.map((row, ri) => row.map((v, ci) => {
        const fill = v === 2 ? "#0e131c" : v === 1 ? "#1a2231" : "#00e7ff";
        const op = v === 2 ? 0.6 : v === 1 ? 0.8 : 0.6 + Math.random() * 0.4;
        return <rect key={`${ri}-${ci}`} x={30 + ci * 18} y={5 + ri * 22} width={16} height={20}
                     fill={fill} fillOpacity={op} />;
      }))}
      {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d, i) => (
        <text key={d} x={4} y={20 + i * 22} fontSize="9" fontFamily="JetBrains Mono"
              fill="#aab3c2">{d}</text>
      ))}
    </svg>
  );
}

function VolatilityChart() {
  const W = 720, H = 200;
  const series = VOLATILITY;
  const max = 100;
  const xs = (i: number) => (i / (series.length - 1)) * (W - 20) + 10;
  const ys = (v: number) => H - 20 - ((v + 100) / 200) * (H - 30); // for tone (-100..100)
  const ysPos = (v: number) => H - 20 - (v / max) * (H - 30);
  const toneD = series.map((p, i) => `${i === 0 ? "M" : "L"}${xs(i)},${ys(p.tone)}`).join(" ");
  const volD = series.map((p, i) => `${i === 0 ? "M" : "L"}${xs(i)},${ysPos(p.volatility)}`).join(" ");
  const conD = series.map((p, i) => `${i === 0 ? "M" : "L"}${xs(i)},${ysPos(p.conflictEngagement)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <line x1={10} y1={H/2} x2={W-10} y2={H/2} stroke="#1a2231" strokeDasharray="2 4" />
      <path d={toneD} fill="none" stroke="#00e7ff" strokeWidth={1.4} />
      <path d={volD} fill="none" stroke="#ffb020" strokeWidth={1.4} />
      <path d={conD} fill="none" stroke="#ff4d5e" strokeWidth={1.4} />
    </svg>
  );
}

function DriftChart() {
  const { lang } = useLang();
  const W = 880, H = 200;
  const xs = (i: number) => (i / (DRIFT.length - 1)) * (W - 40) + 20;
  const ys = (v: number) => H/2 - (v / 100) * (H/2 - 20);
  const d = DRIFT.map((p, i) => `${i === 0 ? "M" : "L"}${xs(i)},${ys(p.pos)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      <line x1={0} y1={H/2} x2={W} y2={H/2} stroke="#1a2231" strokeDasharray="2 4" />
      <path d={d} fill="none" stroke="#ffb020" strokeWidth={1.6} />
      {DRIFT.map((p, i) => (
        <g key={p.year}>
          <circle cx={xs(i)} cy={ys(p.pos)} r={3.5} fill={p.pos < 0 ? "#00e7ff" : "#ffb020"} />
          <text x={xs(i)} y={ys(p.pos) - 10} textAnchor="middle"
                fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2">{p.year}</text>
          <text x={xs(i)} y={H - 8} textAnchor="middle"
                fontSize="8" fontFamily="IBM Plex Sans, Noto Sans SC" fill="#6b7689">{lang === "zh" ? p.label_zh : p.label_en}</text>
        </g>
      ))}
    </svg>
  );
}

function IronyBars() {
  const W = 480, H = 180;
  const max = Math.max(...IRONY.flatMap(p => [p.single, p.double, p.triple]));
  const groups = IRONY.length;
  const gw = (W - 40) / groups;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {IRONY.map((p, i) => {
        const x = 20 + i * gw;
        const bw = (gw - 10) / 3;
        return (
          <g key={p.year}>
            <rect x={x}        y={H - 30 - (p.single / max) * (H - 50)} width={bw} height={(p.single / max) * (H - 50)} fill="#00e7ff" fillOpacity={0.8} />
            <rect x={x + bw}   y={H - 30 - (p.double / max) * (H - 50)} width={bw} height={(p.double / max) * (H - 50)} fill="#ffb020" fillOpacity={0.8} />
            <rect x={x + bw*2} y={H - 30 - (p.triple / max) * (H - 50)} width={bw} height={(p.triple / max) * (H - 50)} fill="#ff2bd6" fillOpacity={0.85} />
            <text x={x + (gw - 10)/2} y={H - 14} textAnchor="middle"
                  fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2">{p.year}</text>
          </g>
        );
      })}
      <g>
        <text x={20} y={14} fontSize="9" fontFamily="JetBrains Mono" fill="#00e7ff">SINGLE</text>
        <text x={80} y={14} fontSize="9" fontFamily="JetBrains Mono" fill="#ffb020">DOUBLE</text>
        <text x={140} y={14} fontSize="9" fontFamily="JetBrains Mono" fill="#ff2bd6">TRIPLE</text>
      </g>
    </svg>
  );
}
