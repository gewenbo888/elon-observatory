"use client";
import { useLang, useT, bi } from "@/lib/i18n";
import { Panel, SectionTitle, KPI } from "@/components/Panel";

export default function AIFeatures() {
  const { lang } = useLang();
  const t = useT();

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-12">
      <SectionTitle eyebrow={t("ai_eyebrow")} title={t("ai_title")} lede={t("ai_lede")} />

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label={bi("EMBED DIM.", "嵌入维度", lang)} value="3,072" accent="cyan" />
        <KPI label={bi("VECTOR DB SIZE", "向量库规模", lang)} value="4.1M" accent="mag" delta={bi("indexed posts (archive)", "已索引帖文（档案）", lang)} />
        <KPI label={bi("CLUSTERING TOPICS", "聚类话题", lang)} value="184" accent="amb" />
        <KPI label={bi("AGENTS", "智能体", lang)} value="7" accent="acid" delta={bi("multi-agent specialists", "多智能体专家", lang)} />
      </section>

      <section className="mt-10">
        <Panel title={bi("AGENT TEAM", "智能体团队", lang)} subtitle={bi("each post is read by seven specialized agents", "每帖由七位专家智能体阅读", lang)} code="10.A" glow="cyan">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              ["NARRATIVE-DETECTOR", "叙事识别", bi("Tracks rising narratives across the feed and clusters them.", "追踪并聚类信息流中正在抬头的叙事。", lang), "cyan"],
              ["MARKET-ATTRIBUTOR",  "市场归因",   bi("Maps tweet windows to causal probability over relevant assets.", "将推文窗口映射到相关资产的因果概率。", lang), "amb"],
              ["MEME-CARTOGRAPHER",  "迷因测绘",   bi("Detects meme families, mutations, and tribal alignment.", "识别迷因族系、变异与部落对齐。", lang), "mag"],
              ["GEO-ANALYST",        "地缘分析",   bi("Reads posts against state-actor priorities and treaty contexts.", "把帖文对照国家行为者优先级与条约语境阅读。", lang), "red"],
              ["PSYCH-MODELER",      "心理建模",   bi("Maintains the operator's state-of-mind model and irony stack.", "维护该操作者的心智状态模型与反讽栈。", lang), "violet"],
              ["TECH-FORECASTER",    "技术预测",   bi("Scores claims against engineering plausibility and benchmarks.", "把命题对照工程可行性与基准评分。", lang), "acid"],
              ["RECONCILER",         "调和器",     bi("Reconciles disagreements between the other six agents.", "在另外六位智能体的分歧之间做调和。", lang), "cyan"],
            ].map(([en, zh, body, c]) => (
              <article key={en as string} className="panel rounded-sm p-4">
                <div className="text-[10px] font-mono uppercase tracking-widest" style={{ color: cssColor(c as string) }}>{lang === "zh" ? zh : en}</div>
                <p className="mt-2 text-[12px] text-ink-dim leading-relaxed">{body}</p>
                <div className="mt-3 h-1 rounded-full bg-bg-panel2 overflow-hidden">
                  <div className="h-full" style={{ width: `${50 + (en as string).length % 50}%`, background: cssColor(c as string) }} />
                </div>
              </article>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mt-10 grid lg:grid-cols-[1fr_1fr] gap-6">
        <Panel title={bi("RAG PIPELINE", "RAG 管线", lang)} subtitle={bi("retrieval-augmented generation", "检索增强生成", lang)} code="10.B" glow="mag">
          <RAGFlow />
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Posts are ingested, normalized, embedded, clustered, ranked, and retrieved into a multi-agent context. Outputs are summaries, lenses, and narrative-detection reports.",
              "帖文被接入、归一化、嵌入、聚类、排序，再被检索进多智能体上下文。输出是摘要、透镜与叙事识别报告。",
              lang,
            )}
          </p>
        </Panel>

        <Panel title={bi("VECTOR INDEX MAP", "向量索引图", lang)} subtitle={bi("UMAP projection (illustrative)", "UMAP 投影（说明性）", lang)} code="10.C" glow="cyan">
          <UMAP />
        </Panel>
      </section>

      <section className="mt-10 grid lg:grid-cols-2 gap-6">
        <Panel title={bi("SEMANTIC SEARCH", "语义检索", lang)} subtitle={bi("example query", "示例查询", lang)} code="10.D">
          <pre className="text-[12px] font-mono leading-relaxed text-ink-dim overflow-x-auto whitespace-pre-wrap">{`> ${bi("query", "查询", lang)}: "${bi("regulatory probing via humor", "以幽默试探监管", lang)}"

> top-5 matches:
T-0411   sim 0.91  · ${bi("'Funding secured. Just kidding. (Or am I?)'", "『资金已到位。开玩笑啦。（还是没玩笑？）』", lang)}
T-0405   sim 0.78  · ${bi("'FSD v13 is sentient. Kidding. Mostly.'", "『FSD v13 有意识了。开玩笑。差不多吧。』", lang)}
T-0408   sim 0.71  · ${bi("'Doge to the moon. Literally. ...'", "『Doge 上月球。字面意义上。……』", lang)}
T-0407   sim 0.69  · ${bi("'Advertiser boycott — free speech war.'", "『广告商抵制 — 言论自由之战。』", lang)}
T-0410   sim 0.66  · ${bi("'AI alignment ... we are losing.'", "『AI 对齐……我们正在输。』", lang)}

> ${bi("topic cluster", "话题簇", lang)}: irony-coded-signal × regulatory-perimeter`}</pre>
        </Panel>

        <Panel title={bi("AUTONOMOUS NARRATIVE DETECTION", "自主叙事识别", lang)} subtitle={bi("rolling 7d emergent narratives", "7 天滚动新生叙事", lang)} code="10.E" glow="amb">
          <ol className="space-y-3 text-[13px]">
            {[
              ["NARR-A", bi("Optimus as 'population' rather than 'product'.", "把 Optimus 定调为『人口』而非『产品』。", lang)],
              ["NARR-B", bi("Compute scaling as civilization-scale priority.", "把算力扩展定调为文明级优先。", lang)],
              ["NARR-C", bi("Free-speech war framing of advertiser dynamics.", "把广告主动态定调为言论自由之战。", lang)],
              ["NARR-D", bi("Mars timeline soft-walk under 'cargo, then crew'.", "在『先货后人』下软撤火星时间表。", lang)],
              ["NARR-E", bi("Pronatalist macro replacing climate priority.", "亲生育宏观取代气候优先。", lang)],
            ].map(([id, body]) => (
              <li key={id as string} className="flex items-start gap-3 panel rounded-sm p-3">
                <span className="text-signal-amber font-mono text-[10px] uppercase tracking-widest">{id}</span>
                <span className="text-ink-dim">{body}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </section>

      <section className="mt-10 panel rounded-md p-6">
        <div className="eyebrow text-signal-cyan">{bi("INFRASTRUCTURE NOTE", "基础设施说明", lang)}</div>
        <h3 className="h-display text-2xl mt-2">{bi("This is what the observatory could look like at scale.", "这是观测站规模化后的样子。", lang)}</h3>
        <p className="mt-3 text-[13px] text-ink-dim leading-relaxed max-w-3xl">
          {bi(
            "The current observatory ships as a static analytical archive: hand-curated corpus, hand-coded visualizations, deterministic interpretations. The full stack — Next.js + WebSockets, Supabase/Postgres + Redis streams + vector DB, multi-agent reasoning over a real-time feed — is described here as the architecture that would make this dashboard literally live.",
            "当前观测站以静态分析档案形态发布：手工策展的语料、手写的可视化、确定性的解读。完整栈——Next.js + WebSocket、Supabase/Postgres + Redis streams + 向量库、对实时信息流的多智能体推理——在此被描述为让该仪表板真正活起来的架构。",
            lang,
          )}
        </p>
        <div className="mt-5 grid grid-cols-2 md:grid-cols-5 gap-3 text-[11px] font-mono uppercase tracking-widest text-ink-mute">
          {["Next.js / React / TS", "Tailwind / Framer / D3", "Three.js / WebGL", "GraphQL gateway", "PostgreSQL + Redis streams", "Vector DB (pg/pinecone)", "WebSocket fan-out", "Multi-agent reasoning", "Embeddings + clustering", "AI inference APIs"].map(s => (
            <div key={s} className="panel rounded-sm p-2 text-center">{s}</div>
          ))}
        </div>
      </section>
    </div>
  );
}

function cssColor(c: string) {
  return ({
    cyan: "#00e7ff", mag: "#ff2bd6", amb: "#ffb020",
    acid: "#7cff7c", red: "#ff4d5e", violet: "#8a5cff",
  } as Record<string, string>)[c] || "#00e7ff";
}

function RAGFlow() {
  const stages = ["INGEST", "NORMALIZE", "EMBED", "CLUSTER", "RANK", "RETRIEVE", "AGENT", "EMIT"];
  return (
    <svg viewBox="0 0 700 140" className="w-full">
      {stages.map((s, i) => {
        const x = 30 + i * 82;
        return (
          <g key={s}>
            <rect x={x} y={50} width={70} height={40} rx={4} fill="#0e131c" stroke="#00e7ff" strokeOpacity={0.4} />
            <text x={x + 35} y={74} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono"
                  fill="#e6ecf3" letterSpacing="0.1em">{s}</text>
            {i < stages.length - 1 ? (
              <g>
                <line x1={x + 70} y1={70} x2={x + 82} y2={70} stroke="#00e7ff" strokeDasharray="2 3" />
                <polygon points={`${x + 82},${70} ${x + 78},${67} ${x + 78},${73}`} fill="#00e7ff" />
              </g>
            ) : null}
          </g>
        );
      })}
      <text x={30} y={32} fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2" letterSpacing="0.1em">PIPELINE</text>
      <text x={30} y={120} fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2" letterSpacing="0.1em">LATENCY · &lt; 2 SEC PER POST</text>
    </svg>
  );
}

function UMAP() {
  const palette = ["#00e7ff", "#ff2bd6", "#ffb020", "#7cff7c", "#ff4d5e", "#8a5cff"];
  return (
    <svg viewBox="0 0 480 280" className="w-full">
      {Array.from({ length: 220 }).map((_, i) => {
        const cluster = i % 6;
        const cx = 80 + (cluster % 3) * 140 + (i * 37) % 60;
        const cy = 60 + Math.floor(cluster / 3) * 140 + (i * 53) % 70;
        return <circle key={i} cx={cx} cy={cy} r={2 + (i % 3)}
                       fill={palette[cluster]} fillOpacity={0.6} />;
      })}
      {["NARRATIVE", "MARKET", "MEME", "POLITICAL", "TECH", "PHILOSOPHY"].map((l, i) => {
        const cx = 80 + (i % 3) * 140;
        const cy = 60 + Math.floor(i / 3) * 140;
        return <text key={l} x={cx} y={cy - 36} fontSize="9" fontFamily="JetBrains Mono"
                     fill={palette[i]} letterSpacing="0.12em">{l}</text>;
      })}
    </svg>
  );
}
