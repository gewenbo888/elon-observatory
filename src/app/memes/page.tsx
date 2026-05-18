"use client";
import { useLang, useT, bi } from "@/lib/i18n";
import { Panel, SectionTitle, KPI } from "@/components/Panel";
import { MEMES, TRIBES } from "@/data/memes";

export default function Memes() {
  const { lang } = useLang();
  const t = useT();

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8 pt-12">
      <SectionTitle eyebrow={t("mm_eyebrow")} title={t("mm_title")} lede={t("mm_lede")} />

      <section className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPI label={bi("MEME FAMILIES", "迷因族系", lang)} value={MEMES.length} accent="mag" />
        <KPI label={bi("TOTAL MUTATIONS", "总变异数", lang)} value={MEMES.reduce((a, m) => a + m.mutations, 0)} accent="cyan" />
        <KPI label={bi("TRIBES TRACKED", "追踪部落", lang)} value={TRIBES.length} accent="amb" />
        <KPI label={bi("PEAK INTENSITY", "峰值强度", lang)} value="99" unit="/100" accent="red" />
      </section>

      <section className="mt-10 grid lg:grid-cols-[1.3fr_1fr] gap-6">
        <Panel title={t("mm_galaxy")} subtitle={bi("families × propagation × mutation", "族系 × 传播 × 变异", lang)} code="04.A" glow="mag">
          <MemeGalaxy />
          <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
            {bi(
              "Each glow-node is a meme family. Orbit radius encodes mutation count; halo intensity encodes propagation velocity.",
              "每个发光节点是一个迷因族系。轨道半径编码变异数；光晕强度编码传播速度。",
            )}
          </p>
        </Panel>

        <Panel title={t("mm_tribe")} subtitle={bi("constellation map", "星座图", lang)} code="04.B" glow="cyan">
          <TribeConstellation />
        </Panel>
      </section>

      <section className="mt-10">
        <Panel title={t("mm_dna")} subtitle={bi("family deep-dives", "族系深度档案", lang)} code="04.C">
          <div className="grid md:grid-cols-2 gap-4">
            {MEMES.map(m => (
              <article key={m.id} className="panel rounded-md p-4">
                <header className="flex items-baseline gap-3">
                  <h3 className="h-display text-xl">{lang === "zh" ? m.name_zh : m.name_en}</h3>
                  <span className="text-[10px] font-mono text-ink-mute uppercase tracking-widest">{lang === "zh" ? m.era_zh : m.era_en}</span>
                  <span className="ml-auto text-[10px] font-mono text-signal-magenta uppercase tracking-widest">×{m.mutations}</span>
                </header>
                <div className="mt-2 text-[13px] text-ink-dim leading-relaxed">
                  <div className="eyebrow text-signal-cyan mb-1">{bi("TEMPLATE", "模板", lang)}</div>
                  {lang === "zh" ? m.template_zh : m.template_en}
                </div>
                <div className="mt-3 text-[13px] text-ink-dim leading-relaxed">
                  <div className="eyebrow text-signal-amber mb-1">{bi("PAYLOAD", "载荷", lang)}</div>
                  {lang === "zh" ? m.payload_zh : m.payload_en}
                </div>
                <div className="mt-3 text-[13px] text-ink-dim leading-relaxed">
                  <div className="eyebrow text-signal-magenta mb-1">{bi("STRATEGIC PAYOFF", "战略回报", lang)}</div>
                  {lang === "zh" ? m.payoff_zh : m.payoff_en}
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {m.tribes.map(tr => (
                    <span key={tr} className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 border border-bg-line rounded-sm text-ink-dim">{tr}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </Panel>
      </section>

      <section className="mt-10 grid lg:grid-cols-2 gap-6">
        <Panel title={bi("MEME PROPAGATION TREE", "迷因传播树", lang)} subtitle={bi("repost chain · illustrative", "转发链 · 说明性", lang)} code="04.D">
          <PropagationTree />
        </Panel>

        <Panel title={bi("MUTATION CHAIN", "变异链", lang)} subtitle={bi("'Funding secured' family", "『资金已到位』族", lang)} code="04.E" glow="amb">
          <ol className="space-y-3 text-[13px] leading-relaxed">
            {[
              ["2018 ·", bi("Original tweet: '$420. Funding secured.'", "原帖：『$420。资金已到位。』", lang)],
              ["2019 ·", bi("Anniversary screenshots; SEC-watcher reposts begin.", "周年截图；SEC 观察者开始转发。", lang)],
              ["2021 ·", bi("Layered with Dogecoin-moon imagery; ironic.", "叠加 Doge-上月球图像；反讽化。", lang)],
              ["2022 ·", bi("Repurposed during Twitter-acquisition financing chaos.", "Twitter 收购融资混乱期间被再利用。", lang)],
              ["2024 ·", bi("Trump endorsement reframes it as 'political funding'.", "Trump 背书把它重塑为『政治资金到位』。", lang)],
              ["2026 ·", bi("Self-referential meta-tweet: 'Just kidding. (Or am I?)'", "自我指涉元推文：『开玩笑啦。（还是没玩笑？）』", lang)],
            ].map(([era, txt]) => (
              <li key={era as string} className="flex items-start gap-3 panel rounded-sm p-3">
                <span className="text-signal-amber font-mono text-[10px] uppercase tracking-widest">{era}</span>
                <span className="text-ink-dim">{txt}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </section>
    </div>
  );
}

function MemeGalaxy() {
  return (
    <svg viewBox="0 0 720 360" className="w-full">
      <defs>
        <radialGradient id="cx" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,43,214,0.7)" />
          <stop offset="100%" stopColor="rgba(255,43,214,0)" />
        </radialGradient>
      </defs>
      <circle cx={360} cy={180} r={210} fill="none" stroke="#1a2231" strokeDasharray="2 6" />
      <circle cx={360} cy={180} r={150} fill="none" stroke="#1a2231" strokeDasharray="2 6" />
      <circle cx={360} cy={180} r={90} fill="none" stroke="#1a2231" strokeDasharray="2 6" />
      <circle cx={360} cy={180} r={40} fill="url(#cx)" />
      <text x={360} y={183} textAnchor="middle" fontSize="11" fontFamily="JetBrains Mono" fill="#ff2bd6">@elonmusk</text>

      {MEMES.map((m, i) => {
        const ang = (Math.PI * 2 * i) / MEMES.length;
        const r = 70 + m.mutations * 1.2;
        const cx = 360 + Math.cos(ang) * r;
        const cy = 180 + Math.sin(ang) * r;
        const size = 6 + Math.log(m.mutations + 1) * 4;
        return (
          <g key={m.id}>
            <line x1={360} y1={180} x2={cx} y2={cy} stroke="rgba(255,43,214,0.15)" strokeDasharray="2 4" />
            <circle cx={cx} cy={cy} r={size + 6} fill="rgba(255,43,214,0.1)" />
            <circle cx={cx} cy={cy} r={size} fill="#ff2bd6" fillOpacity={0.55} stroke="#ff2bd6" />
            <text x={cx} y={cy + size + 12} textAnchor="middle"
                  fontSize="9" fontFamily="JetBrains Mono" fill="#aab3c2"
                  letterSpacing="0.1em">{m.id.toUpperCase()}</text>
          </g>
        );
      })}
    </svg>
  );
}

function TribeConstellation() {
  return (
    <svg viewBox="0 0 380 320" className="w-full">
      {TRIBES.map((tr, i) => {
        const ang = (Math.PI * 2 * i) / TRIBES.length;
        const r = 110 + ((i * 17) % 30);
        const x = 190 + Math.cos(ang) * r;
        const y = 160 + Math.sin(ang) * r * 0.85;
        const size = 4 + (i % 4);
        return (
          <g key={tr.id}>
            <circle cx={x} cy={y} r={size} fill="#00e7ff" fillOpacity={0.7} stroke="#00e7ff" />
            <text x={x + 8} y={y + 3} fontSize="8" fontFamily="JetBrains Mono"
                  fill="#aab3c2" letterSpacing="0.05em">{tr.en.toUpperCase()}</text>
          </g>
        );
      })}
      {TRIBES.slice(0, 8).map((_, i) => {
        const next = TRIBES[(i + 3) % TRIBES.length];
        const a1 = (Math.PI * 2 * i) / TRIBES.length;
        const a2 = (Math.PI * 2 * ((i + 3) % TRIBES.length)) / TRIBES.length;
        const r1 = 110 + ((i * 17) % 30);
        const r2 = 110 + (((i + 3) * 17) % 30);
        return <line key={i}
                     x1={190 + Math.cos(a1) * r1}
                     y1={160 + Math.sin(a1) * r1 * 0.85}
                     x2={190 + Math.cos(a2) * r2}
                     y2={160 + Math.sin(a2) * r2 * 0.85}
                     stroke="rgba(0,231,255,0.18)" strokeDasharray="2 4" />;
      })}
    </svg>
  );
}

function PropagationTree() {
  return (
    <svg viewBox="0 0 480 280" className="w-full">
      <g stroke="#1a2231" strokeWidth={1}>
        <line x1={240} y1={20} x2={120} y2={90} />
        <line x1={240} y1={20} x2={240} y2={90} />
        <line x1={240} y1={20} x2={360} y2={90} />
        <line x1={120} y1={90} x2={60} y2={160} />
        <line x1={120} y1={90} x2={180} y2={160} />
        <line x1={240} y1={90} x2={220} y2={160} />
        <line x1={240} y1={90} x2={300} y2={160} />
        <line x1={360} y1={90} x2={340} y2={160} />
        <line x1={360} y1={90} x2={420} y2={160} />
        <line x1={60} y1={160} x2={40} y2={240} />
        <line x1={60} y1={160} x2={80} y2={240} />
        <line x1={180} y1={160} x2={160} y2={240} />
        <line x1={220} y1={160} x2={220} y2={240} />
        <line x1={300} y1={160} x2={300} y2={240} />
        <line x1={340} y1={160} x2={340} y2={240} />
        <line x1={420} y1={160} x2={400} y2={240} />
        <line x1={420} y1={160} x2={440} y2={240} />
      </g>
      {[[240,20,8,"#ff2bd6"],[120,90,5,"#ff2bd6"],[240,90,5,"#ff2bd6"],[360,90,5,"#ff2bd6"],
        [60,160,4,"#ffb020"],[180,160,4,"#ffb020"],[220,160,4,"#ffb020"],[300,160,4,"#ffb020"],
        [340,160,4,"#ffb020"],[420,160,4,"#ffb020"],
        [40,240,3,"#00e7ff"],[80,240,3,"#00e7ff"],[160,240,3,"#00e7ff"],[220,240,3,"#00e7ff"],
        [300,240,3,"#00e7ff"],[340,240,3,"#00e7ff"],[400,240,3,"#00e7ff"],[440,240,3,"#00e7ff"],
      ].map(([x,y,r,c], i) => <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} fillOpacity={0.7} stroke={c as string} />)}
      <text x={240} y={12} textAnchor="middle" fontSize="9" fontFamily="JetBrains Mono" fill="#ff2bd6">ORIGINAL</text>
      <text x={6} y={258} fontSize="9" fontFamily="JetBrains Mono" fill="#00e7ff" letterSpacing="0.1em">2ND DEGREE</text>
    </svg>
  );
}
