"use client";
import { useLang, useT, bi } from "@/lib/i18n";
import { Panel, SectionTitle, KPI } from "@/components/Panel";
import { NetworkGraph } from "@/components/NetworkGraph";
import { NODES, EDGES } from "@/data/network";

export default function Network() {
  const { lang } = useLang();
  const t = useT();

  const counts: Record<string, number> = {};
  NODES.forEach(n => { counts[n.group] = (counts[n.group] || 0) + 1; });

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-12">
      <SectionTitle eyebrow={t("nw_eyebrow")} title={t("nw_title")} lede={t("nw_lede")} />

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label={bi("NODES", "节点", lang)} value={NODES.length} accent="cyan" />
        <KPI label={bi("EDGES", "边", lang)} value={EDGES.length} accent="mag" />
        <KPI label={bi("GROUPS", "群组", lang)} value={Object.keys(counts).length} accent="amb" />
        <KPI label={bi("RECENT TIES", "近期联系", lang)} value={EDGES.filter(e => e.recent).length} accent="acid" delta={bi("dashed in graph", "图中虚线", lang)} />
      </section>

      <section className="mt-10">
        <Panel title={bi("GALACTIC NETWORK", "银河网络", lang)} subtitle={bi("force-directed · drag to rearrange · scroll to zoom", "力导向 · 拖拽重排 · 滚轮缩放", lang)} code="06.A" glow="cyan">
          <NetworkGraph height={680} />
        </Panel>
      </section>

      <section className="mt-10 grid lg:grid-cols-3 gap-6">
        <Panel title={t("nw_strength")} subtitle={bi("by group affinity (avg)", "按群组亲和度均值", lang)} code="06.B">
          <ul className="space-y-2 text-[12px]">
            {Object.entries(counts).map(([g]) => {
              const xs = NODES.filter(n => n.group === g);
              const avg = Math.round(xs.reduce((a, n) => a + n.affinity, 0) / xs.length);
              return (
                <li key={g} className="flex items-center gap-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-ink-dim w-24">{g.replace("_", " ")}</span>
                  <div className="flex-1 h-1.5 rounded-full bg-bg-panel2 relative overflow-hidden">
                    <div className={`absolute inset-y-0 ${avg >= 0 ? "left-1/2 bg-signal-acid" : "right-1/2 bg-signal-red"}`} style={{ width: `${Math.abs(avg) / 2}%` }} />
                    <div className="absolute inset-y-0 left-1/2 w-px bg-bg-line"></div>
                  </div>
                  <span className={`kpi text-sm w-10 text-right ${avg >= 0 ? "text-signal-acid" : "text-signal-red"}`}>{avg >= 0 ? "+" : ""}{avg}</span>
                </li>
              );
            })}
          </ul>
        </Panel>

        <Panel title={t("nw_align")} subtitle={bi("ideology distribution", "意识形态分布", lang)} code="06.C" glow="mag">
          <IdeologyHistogram />
        </Panel>

        <Panel title={bi("ALLIANCE SHIFTS", "联盟漂移", lang)} subtitle={bi("recent ties", "近期联系", lang)} code="06.D" glow="amb">
          <ul className="space-y-2 text-[12px]">
            {EDGES.filter(e => e.recent).slice(0, 10).map(e => (
              <li key={e.source + e.target} className="flex items-center gap-2 panel rounded-sm p-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">{e.source}</span>
                <span className={`text-[10px] font-mono uppercase tracking-widest ${e.kind === "rival" ? "text-signal-red" : e.kind === "ally" ? "text-signal-acid" : "text-signal-amber"}`}>{e.kind}</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-ink-dim ml-auto">{e.target}</span>
                <span className="text-[10px] font-mono text-signal-cyan ml-2">×{e.strength}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      <section className="mt-10 panel rounded-md p-6">
        <div className="eyebrow text-signal-cyan">{bi("COALITION READING", "联盟读解", lang)}</div>
        <h3 className="h-display text-3xl mt-2">{bi("Four overlapping coalitions", "四个互相重叠的联盟", lang)}</h3>
        <div className="mt-4 grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-[13px] text-ink-dim leading-relaxed">
          <Coalition
            title={bi("Techno-realignment right", "技术再校准右翼", lang)}
            nodes={["trump", "vance", "thiel", "ramaswamy", "milei"]}
            txt={bi(
              "The political coalition that absorbed the operator's 2024 endorsement. Founder-ideologue alignment supplies the policy vocabulary.",
              "吸收了该操作者 2024 年背书的政治联盟。创始人-意识形态对齐提供政策词汇。",
            )}
          />
          <Coalition
            title={bi("xAI compute cartel", "xAI 算力卡特尔", lang)}
            nodes={["xai", "huang", "saudi", "ksa"]}
            txt={bi(
              "The capex-and-energy alliance powering the operator's AI race entry. Sovereign capital + chip supply + power.",
              "为该操作者进入 AI 竞赛供能的资本支出与能源联盟：主权资本 + 芯片供应 + 电力。",
            )}
          />
          <Coalition
            title={bi("Adversarial AI bloc", "对抗性 AI 阵营", lang)}
            nodes={["altman", "openai", "anthropic", "deepmind", "meta_ai"]}
            txt={bi(
              "The rival lab cluster. Rivalry is sometimes ideological, sometimes purely commercial; intensity is highest with OpenAI.",
              "对手实验室集群。竞争时而是意识形态，时而是纯商业；与 OpenAI 的强度最高。",
            )}
          />
          <Coalition
            title={bi("Press counter-camp", "媒体反阵营", lang)}
            nodes={["nyt", "wsj", "rogan", "carlson", "lex"]}
            txt={bi(
              "Two-front media reality: hostile legacy desks vs. friendly long-form podcasters. The operator routes audience through the latter.",
              "媒体两线现实：敌对的老牌新闻台与友好的长访谈播客。该操作者把受众路由到后者。",
            )}
          />
        </div>
      </section>
    </div>
  );
}

function Coalition({ title, txt, nodes }: { title: React.ReactNode; txt: React.ReactNode; nodes: string[] }) {
  return (
    <div className="panel rounded-sm p-4">
      <div className="font-display text-base">{title}</div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {nodes.map(id => (
          <span key={id} className="text-[9px] font-mono uppercase tracking-widest border border-bg-line rounded-sm px-1.5 py-0.5 text-ink-dim">
            {id}
          </span>
        ))}
      </div>
      <p className="mt-3 text-[12px]">{txt}</p>
    </div>
  );
}

function IdeologyHistogram() {
  const bins = Array.from({ length: 11 }).map(() => 0);
  NODES.forEach(n => {
    const idx = Math.max(0, Math.min(10, Math.floor((n.ideology + 100) / 20)));
    bins[idx]++;
  });
  const max = Math.max(...bins);
  return (
    <svg viewBox="0 0 320 180" className="w-full">
      {bins.map((v, i) => (
        <g key={i}>
          <rect x={20 + i * 26} y={150 - (v / max) * 120} width={22} height={(v / max) * 120}
                fill={i < 5 ? "#00e7ff" : i === 5 ? "#aab3c2" : "#ff2bd6"} fillOpacity={0.7} />
          <text x={20 + i * 26 + 11} y={166} textAnchor="middle"
                fontSize="8" fontFamily="JetBrains Mono" fill="#6b7689">{(i - 5) * 20}</text>
        </g>
      ))}
      <line x1={20 + 5 * 26 + 11} y1={20} x2={20 + 5 * 26 + 11} y2={150} stroke="#1a2231" strokeDasharray="2 4" />
      <text x={20} y={16} fontSize="8" fontFamily="JetBrains Mono" fill="#00e7ff">LEFT ←</text>
      <text x={300} y={16} textAnchor="end" fontSize="8" fontFamily="JetBrains Mono" fill="#ff2bd6">→ RIGHT</text>
    </svg>
  );
}
