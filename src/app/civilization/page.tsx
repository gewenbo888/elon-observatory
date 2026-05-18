"use client";
import { useLang, useT, bi } from "@/lib/i18n";
import { Panel, SectionTitle, KPI, Meter } from "@/components/Panel";
import { CIV } from "@/data/cognitive";
import { RadarChart } from "@/components/RadarChart";

export default function Civilization() {
  const { lang } = useLang();
  const t = useT();

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-12">
      <SectionTitle eyebrow={t("cv_eyebrow")} title={t("cv_title")} lede={t("cv_lede")} />

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {CIV.axes.slice(0, 4).map(a => (
          <KPI key={a.id} label={lang === "zh" ? a.zh : a.en} value={a.value} unit="/100" accent={a.value > 90 ? "red" : a.value > 75 ? "mag" : "cyan"} />
        ))}
      </section>

      <section className="mt-10 grid lg:grid-cols-[1.2fr_1fr] gap-6">
        <Panel title={bi("CIVILIZATION RADAR", "文明雷达", lang)} subtitle={bi("eight axes", "八条轴", lang)} code="09.A" glow="cyan">
          <RadarChart axes={CIV.axes} />
        </Panel>

        <Panel title={bi("INFLUENCE PULSES", "影响力脉冲", lang)} subtitle={bi("rolling 7d activity", "7 天滚动活跃", lang)} code="09.B" glow="mag">
          <ul className="space-y-3">
            {CIV.pulse.map(p => (
              <li key={p.en} className="flex items-center gap-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-ink-dim w-28">{lang === "zh" ? p.zh : p.en}</span>
                <Pulse intensity={p.intensity} />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Each pulse encodes the operator's net activity in that domain over the last week. Pop culture and markets remain saturated; foreign policy remains a secondary register.",
              "每个脉冲编码该操作者过去一周在该领域的净活跃。流行文化与市场长期饱和；外部政策仍是次级语域。",
            )}
          </p>
        </Panel>
      </section>

      <section className="mt-10">
        <Panel title={bi("PLANETARY DASHBOARD", "行星仪表板", lang)} subtitle={bi("amplification map (illustrative)", "放大地图（说明性）", lang)} code="09.C">
          <PlanetMap />
        </Panel>
      </section>

      <section className="mt-10 grid lg:grid-cols-2 gap-6">
        <Panel title={bi("CIVILIZATION OPERATING SYSTEM", "文明操作系统", lang)} subtitle={bi("layered metaphor", "分层隐喻", lang)} code="09.D" glow="amb">
          <ol className="space-y-2 text-[13px]">
            {[
              ["L7 NARRATIVE", "L7 · 叙事", bi("Media frames, headline pre-loading, retconned irony.", "媒体框架、标题预热、被改写的反讽。", lang)],
              ["L6 ATTENTION", "L6 · 注意力", bi("Feed prioritization, reply swarm geometry, algorithmic boost.", "信息流优先级、回复群涌几何、算法加权。", lang)],
              ["L5 CULTURE",   "L5 · 文化",   bi("Memes, slogans, in-group ritual, tribal alignment.", "迷因、口号、内群仪式、部落对齐。", lang)],
              ["L4 MARKETS",   "L4 · 市场",   bi("Options chains, retail flow, sovereign capital.", "期权链、散户资金、主权资本。", lang)],
              ["L3 POLITICS",  "L3 · 政治",   bi("Endorsements, federal roles, regulatory pressure.", "背书、联邦职务、监管压力。", lang)],
              ["L2 ENERGY",    "L2 · 能源",   bi("Grid capacity, compute supply, EV adoption.", "电网容量、算力供应、电动化采纳。", lang)],
              ["L1 PHYSICS",   "L1 · 物理",   bi("Rocketry, manufacturing yield, materials science.", "火箭学、制造良率、材料科学。", lang)],
              ["L0 BIOLOGY",   "L0 · 生物",   bi("Population demographics, cognition, neural interface.", "人口、认知、神经接口。", lang)],
            ].map(([en, zh, body]) => (
              <li key={en as string} className="grid grid-cols-[140px_1fr] gap-3 panel rounded-sm p-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-signal-cyan">{lang === "zh" ? zh : en}</span>
                <span className="text-ink-dim text-[12px]">{body}</span>
              </li>
            ))}
          </ol>
        </Panel>

        <Panel title={bi("ATTENTION GRAVITY", "注意力引力", lang)} subtitle={bi("orbital metaphor", "轨道隐喻", lang)} code="09.E" glow="mag">
          <Orbits />
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Closer orbits are higher-engagement publics (Tesla retail, Doge community). Outer orbits are coalitional and policy-adjacent. Gravity well intensity is the operator's signature media-power coefficient.",
              "靠内轨道是高互动公众（Tesla 散户、Doge 社区）。外层轨道是联盟与政策邻近群体。引力井强度是该操作者标志性的媒体功率系数。",
            )}
          </p>
        </Panel>
      </section>

      <section className="mt-10 panel rounded-md p-6 hatch">
        <div className="eyebrow text-signal-cyan">{bi("AI-ERA MEDIA POWER", "AI 时代的媒体权力", lang)}</div>
        <h3 className="h-display text-3xl mt-2">{bi("The concentration thesis", "权力集中命题", lang)}</h3>
        <div className="mt-4 grid md:grid-cols-3 gap-6 text-[13px] text-ink-dim leading-relaxed">
          <p>{bi(
            "In a feed-as-publisher world, distribution moats migrated from broadcast capital to platform protocol. A single operator who owns the platform and the largest individual audience inside it is a structurally new kind of media power.",
            "在『信息流即出版商』的世界里，分发护城河从广播资本迁移到平台协议。一个同时拥有平台和平台内最大个体受众的操作者，是一种结构上全新的媒体权力。",
          )}</p>
          <p>{bi(
            "AI compounds this. Personalized feeds, generative content, automated reply swarms, and embedding-based discovery widen the gap between a top-tier individual operator and the next 10,000 ranked accounts.",
            "AI 进一步放大这一切。个性化信息流、生成式内容、自动化回复群涌、基于嵌入的发现，把头部操作者与排名靠后的一万个账号之间的差距继续拉开。",
          )}</p>
          <p>{bi(
            "The civilization dashboard is the analytical face of the gap. The point is not to celebrate the gap; the point is to make it legible enough to argue about.",
            "文明仪表板是这一差距的分析面孔。重点不在于歌颂它，而在于把它显形到可以被公开辩论。",
          )}</p>
        </div>
      </section>
    </div>
  );
}

function Pulse({ intensity }: { intensity: number }) {
  return (
    <div className="flex-1 relative h-3 rounded-full bg-bg-panel2 overflow-hidden">
      <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-signal-cyan/40 to-signal-magenta animate-pulse2" style={{ width: `${intensity * 100}%` }} />
    </div>
  );
}

function PlanetMap() {
  // Stylized world dotmap with influence pulses
  const cities = [
    { x: 220, y: 130, name: "SF Bay", strength: 0.95 },
    { x: 260, y: 130, name: "Austin", strength: 0.9 },
    { x: 280, y: 105, name: "Memphis", strength: 0.8 },
    { x: 290, y: 100, name: "DC", strength: 0.85 },
    { x: 460, y: 110, name: "Brussels", strength: 0.55 },
    { x: 480, y: 130, name: "London", strength: 0.65 },
    { x: 520, y: 120, name: "Berlin", strength: 0.5 },
    { x: 640, y: 150, name: "Shanghai", strength: 0.75 },
    { x: 620, y: 140, name: "Beijing", strength: 0.7 },
    { x: 690, y: 240, name: "Sydney", strength: 0.4 },
    { x: 530, y: 220, name: "Riyadh", strength: 0.6 },
    { x: 290, y: 240, name: "SP", strength: 0.45 },
    { x: 580, y: 175, name: "Mumbai", strength: 0.55 },
    { x: 600, y: 200, name: "Singapore", strength: 0.5 },
  ];
  return (
    <svg viewBox="0 0 780 320" className="w-full">
      {/* dotted continents */}
      <g fill="#1a2231">
        {Array.from({ length: 600 }).map((_, i) => {
          const r = 1.1;
          const lat = (Math.random() - 0.5) * 200 + 160;
          const lon = Math.random() * 720 + 30;
          return <circle key={i} cx={lon} cy={lat} r={r} />;
        })}
      </g>
      {cities.map((c, i) => (
        <g key={i}>
          <circle cx={c.x} cy={c.y} r={3 + c.strength * 4}
                  fill="#00e7ff" fillOpacity={0.18 + c.strength * 0.5} />
          <circle cx={c.x} cy={c.y} r={1.4} fill="#00e7ff" />
          <text x={c.x + 6} y={c.y + 3} fontSize="8" fontFamily="JetBrains Mono"
                fill="#aab3c2">{c.name}</text>
        </g>
      ))}
      {/* pulse arcs from SF/Austin to anchors */}
      {[[235, 130, 460, 110], [235, 130, 640, 150], [260, 130, 530, 220], [260, 130, 290, 240]].map((p, i) => (
        <path key={i} d={`M${p[0]},${p[1]} Q${(p[0] + p[2]) / 2},${(p[1] + p[3]) / 2 - 40} ${p[2]},${p[3]}`}
              fill="none" stroke="#ff2bd6" strokeOpacity={0.35} strokeWidth={1} strokeDasharray="3 4" />
      ))}
    </svg>
  );
}

function Orbits() {
  return (
    <svg viewBox="0 0 480 320" className="w-full">
      <defs>
        <radialGradient id="og" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,43,214,0.55)" />
          <stop offset="100%" stopColor="rgba(255,43,214,0)" />
        </radialGradient>
      </defs>
      <circle cx={240} cy={160} r={20} fill="url(#og)" />
      <circle cx={240} cy={160} r={6} fill="#ff2bd6" />
      {[60, 100, 140, 180].map((r, i) => (
        <ellipse key={i} cx={240} cy={160} rx={r * 1.6} ry={r} fill="none" stroke="#1a2231" strokeDasharray="2 4" />
      ))}
      {[
        ["TSLA RETAIL", 60, 0.6],
        ["DOGE", 100, 1.1],
        ["FED POLICY", 140, 2.0],
        ["EU REGULATORS", 180, 2.6],
        ["MEDIA CRITICS", 100, 4.4],
        ["AI LABS", 140, 5.0],
        ["SOVEREIGN CAPITAL", 180, 5.7],
      ].map((d, i) => {
        const r = d[1] as number;
        const a = d[2] as number;
        const x = 240 + Math.cos(a) * r * 1.6;
        const y = 160 + Math.sin(a) * r;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={4} fill="#00e7ff" />
            <text x={x + 6} y={y + 3} fontSize="9" fontFamily="JetBrains Mono"
                  fill="#aab3c2">{d[0]}</text>
          </g>
        );
      })}
    </svg>
  );
}
