"use client";
import Link from "next/link";
import { useT, useLang, bi } from "@/lib/i18n";
import { Eyebrow, Panel, SectionTitle, KPI, Meter } from "@/components/Panel";
import { Shockwave } from "@/components/Shockwave";
import { TWEETS } from "@/data/tweets";
import { TweetCard } from "@/components/TweetCard";
import { Sparkline } from "@/components/Sparkline";

export default function Home() {
  const t = useT();
  const { lang } = useLang();

  const featured = TWEETS.slice(0, 4);
  const sparkVir = TWEETS.map(tw => tw.metrics.virality);
  const sparkCon = TWEETS.map(tw => tw.metrics.controversy);
  const sparkMeme = TWEETS.map(tw => tw.metrics.meme);

  return (
    <div className="mx-auto max-w-[1500px] px-4 lg:px-8">
      {/* HERO */}
      <section className="relative pt-12 pb-20">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-start">
          <div>
            <Eyebrow className="text-signal-cyan">{t("status_corpus")}</Eyebrow>
            <h1 className="h-display mt-3 text-5xl md:text-7xl">
              {bi("THE CIVILIZATION", "文明的", lang)}<br />
              <span className="text-signal-cyan">{bi("CONTROL PANEL", "控制台", lang)}</span>
            </h1>
            <p className="mt-5 max-w-2xl text-ink-dim leading-relaxed text-[15px]">
              {t("subtagline")}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/interpreter" className="group relative px-4 py-2.5 border border-signal-cyan/60 text-signal-cyan text-[11px] font-mono uppercase tracking-widest hover:bg-signal-cyan/10">
                {bi("OPEN INTERPRETER", "打开解读引擎", lang)} →
              </Link>
              <Link href="/network" className="group relative px-4 py-2.5 border border-bg-line text-ink-dim text-[11px] font-mono uppercase tracking-widest hover:text-ink hover:border-ink/30">
                {bi("INSPECT NETWORK", "查看关系图谱", lang)} ↗
              </Link>
              <Link href="/timeline" className="group relative px-4 py-2.5 border border-bg-line text-ink-dim text-[11px] font-mono uppercase tracking-widest hover:text-ink hover:border-ink/30">
                {bi("HISTORY TIMELINE", "历史时间线", lang)} ↗
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
              <KPI label={t("cc_velocity")}     value="+2,240" unit="RPM"  accent="cyan" delta={bi("reply swarm 60s avg.", "回复群涌 60s 均", lang)} />
              <KPI label={t("cc_virality")}     value="91"     unit="/100" accent="mag"  delta={bi("forecast next 24h", "未来 24 小时预测", lang)} />
              <KPI label={t("cc_meme_intensity")} value="CRIT" accent="amb" delta={bi("multi-platform contagion", "跨平台传染", lang)} />
              <KPI label={t("cc_controversy")}  value="71"     unit="/100" accent="red" delta={bi("post-DOGE detente", "后 DOGE 缓和期", lang)} />
            </div>
          </div>

          <div className="lg:sticky lg:top-32 panel rounded-md p-5 panel-glow-cyan">
            <Eyebrow className="text-signal-cyan">{bi("SHOCKWAVE / LIVE", "冲击波 / 实时", lang)}</Eyebrow>
            <div className="mt-2 h-display text-3xl">{bi("Internet radius", "互联网半径", lang)} · <span className="text-signal-cyan">18,400 km</span></div>
            <p className="text-ink-dim text-sm mt-2 leading-relaxed">
              {bi(
                "Latest post hit the feed at 03:14 UTC. We are watching its rings propagate across markets, memes, and political weather in real time.",
                "最新帖于 UTC 03:14 撞入信息流。我们正在实时观测它的环状波纹在市场、迷因与政治气候中扩散。",
              )}
            </p>
            <div className="mt-4 rounded-sm overflow-hidden border border-bg-line scanlines">
              <Shockwave height={300} />
            </div>
            <div className="mt-4 grid grid-cols-3 text-[10px] font-mono uppercase tracking-widest text-ink-mute gap-3">
              <div><div className="text-ink">CYAN</div>{bi("market", "市场", lang)}</div>
              <div><div className="text-ink">MAGENTA</div>{bi("meme", "迷因", lang)}</div>
              <div><div className="text-ink">AMBER</div>{bi("political", "政治", lang)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION TITLE */}
      <section className="pt-6">
        <SectionTitle
          eyebrow={t("cc_eyebrow")}
          title={t("cc_title")}
          lede={t("cc_lede")}
        />
      </section>

      {/* Live feed + ambient analytics */}
      <section className="mt-10 grid lg:grid-cols-[1.4fr_1fr] gap-8">
        <div className="space-y-5">
          {featured.map(tw => <TweetCard key={tw.id} t={tw} />)}
          <div className="text-center">
            <Link href="/interpreter" className="text-[11px] font-mono uppercase tracking-widest text-signal-cyan hover:underline">
              {bi("LOAD FULL ARCHIVE", "加载完整档案", lang)} ↓
            </Link>
          </div>
        </div>

        <div className="space-y-5">
          <Panel title={bi("VIRALITY · 24H", "病毒度 · 24h", lang)} code="01.A" glow="cyan">
            <Sparkline values={sparkVir} height={64} />
            <div className="mt-2 flex justify-between text-[10px] font-mono uppercase tracking-widest text-ink-mute">
              <span>{bi("MIN", "最小", lang)} {Math.min(...sparkVir)}</span>
              <span>{bi("MAX", "最大", lang)} {Math.max(...sparkVir)}</span>
              <span>{bi("AVG", "均值", lang)} {Math.round(sparkVir.reduce((a, b) => a + b, 0) / sparkVir.length)}</span>
            </div>
          </Panel>

          <Panel title={bi("CONTROVERSY", "争议", lang)} code="01.B" glow="mag">
            <Sparkline values={sparkCon} color="#ff2bd6" fill="rgba(255,43,214,0.15)" height={64} />
            <p className="mt-2 text-[12px] text-ink-dim leading-relaxed">
              {bi(
                "Spikes correlate with: media disputes, political endorsements, and SEC-adjacent callbacks.",
                "波峰相关于：媒体争论、政治背书、与 SEC 相关的回声。",
              )}
            </p>
          </Panel>

          <Panel title={bi("MEME INTENSITY", "迷因强度", lang)} code="01.C" glow="amb">
            <Sparkline values={sparkMeme} color="#ffb020" fill="rgba(255,176,32,0.15)" height={64} />
            <p className="mt-2 text-[12px] text-ink-dim leading-relaxed">
              {bi(
                "Treats memes as fitness-tested cultural payloads. The intensity meter is a rough fitness score.",
                "把迷因视作经过适应度筛选的文化载荷。该强度计是粗略的适应度分数。",
              )}
            </p>
          </Panel>

          <Panel title={bi("REPLY SWARM TOPOLOGY", "回复群涌拓扑", lang)} code="01.D">
            <SwarmDots />
            <p className="mt-3 text-[12px] text-ink-dim leading-relaxed">
              {bi(
                "Reply clusters form within ~90s; primary attractor accounts seeded by feed boost.",
                "回复簇在约 90 秒内形成；主要吸引子账号由信息流加权预置。",
              )}
            </p>
          </Panel>
        </div>
      </section>

      {/* Section meters */}
      <section className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
        <Panel title={t("cc_geo")} code="01.E"><Meter value={71} accent="amb" /><div className="mt-2 text-[10px] font-mono uppercase tracking-widest text-ink-mute">{bi("EU export, China rail tension, US AI policy", "欧盟出口、中美 AI 政策、铁路紧张", lang)}</div></Panel>
        <Panel title={t("cc_tech")} code="01.F"><Meter value={88} accent="cyan" /><div className="mt-2 text-[10px] font-mono uppercase tracking-widest text-ink-mute">{bi("AI · auto · aero · semi", "AI · 汽车 · 航天 · 半导体", lang)}</div></Panel>
        <Panel title={t("cc_emotion")} code="01.G"><Meter value={62} accent="mag" /><div className="mt-2 text-[10px] font-mono uppercase tracking-widest text-ink-mute">{bi("net optimism (24h roll)", "净乐观（24h 滚动）", lang)}</div></Panel>
        <Panel title={t("cc_shockwave")} code="01.H"><Meter value={92} accent="acid" /><div className="mt-2 text-[10px] font-mono uppercase tracking-widest text-ink-mute">{bi("Internet shockwave magnitude", "互联网冲击波强度", lang)}</div></Panel>
      </section>

      {/* Section navigation */}
      <section className="mt-20">
        <SectionTitle
          eyebrow={bi("INDEX · 10 MODULES", "索引 · 10 个模块", lang)}
          title={bi("Descend the stack", "向下进入堆栈", lang)}
          lede={bi(
            "Ten interlocked modules. Each is a different lens on the same feed. Start anywhere; the observatory is non-linear by design.",
            "十个互锁的模块。每个都是同一信息流上的另一种透镜。任意进入；观测站本就是非线性的。",
          )}
        />
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { idx: "02", href: "/cognitive",     key: "nav_cognitive",    en: "Posting rhythm, sleep gaps, irony density, ideological drift.", zh: "发帖节奏、睡眠间隔、反讽密度、意识形态漂移。" },
            { idx: "03", href: "/market",        key: "nav_market",       en: "Tesla, Doge, BTC, NVDA: causal-probability replay.",            zh: "Tesla、Doge、BTC、NVDA：因果概率回放。" },
            { idx: "04", href: "/memes",         key: "nav_meme",         en: "Meme DNA, mutation chains, internet tribe constellations.",    zh: "迷因 DNA、变异链、网络部落星座。" },
            { idx: "05", href: "/prophecy",      key: "nav_prophecy",     en: "Old timelines scored against reality. Credibility integral.",  zh: "旧时间表被现实打分。可信度积分。" },
            { idx: "06", href: "/network",       key: "nav_network",      en: "Galactic relationship map: politicians, founders, capital.",   zh: "银河尺度关系图：政客、创始人、资本。" },
            { idx: "07", href: "/interpreter",   key: "nav_interpreter",  en: "Seven simultaneous lenses on every post.",                     zh: "每一帖的七重透镜。" },
            { idx: "08", href: "/timeline",      key: "nav_timeline",     en: "Two decades on a single steel rail.",                          zh: "二十年挂在同一根钢轨上。" },
            { idx: "09", href: "/civilization",  key: "nav_civilization", en: "How much of civilization runs through one account?",           zh: "文明的多少经过一个账号？" },
            { idx: "10", href: "/ai-features",   key: "nav_ai",           en: "The plumbing: multi-agent, RAG, vector DB, embeddings.",       zh: "下水道：多智能体、RAG、向量库、嵌入。" },
          ].map(item => (
            <Link key={item.idx} href={item.href}
                  className="group panel rounded-md p-5 hover:panel-glow-cyan transition-shadow">
              <div className="flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-ink-mute">
                <span className="text-signal-cyan">{item.idx}</span>
                <span>· {t(item.key as any)}</span>
                <span className="ml-auto text-signal-cyan opacity-0 group-hover:opacity-100 transition">→</span>
              </div>
              <div className="mt-2 h-display text-xl">{t(item.key as any)}</div>
              <p className="mt-2 text-[13px] text-ink-dim leading-relaxed">
                {bi(item.en, item.zh, lang)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Sovereign Monetization Funnel */}
      <section className="mt-20 mb-12 panel rounded-md p-6 md:p-8 panel-glow-cyan">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Eyebrow className="text-signal-cyan">
            {bi("SOVEREIGN INFRASTRUCTURE · ZERO PLATFORM TAX", "主权基础设施 · 0% 平台抽成", lang)}
          </Eyebrow>
          <span className="font-mono text-[10px] uppercase tracking-widest text-ink-mute">
            {bi("5-CHAIN USDC/USDT · PAYPAL · WECHAT/ALIPAY", "5链 USDC/USDT · PAYPAL · 微信/支付宝", lang)}
          </span>
        </div>
        <h2 className="h-display mt-2 text-2xl md:text-3xl">
          {bi("Own Your Signal, Code & Revenue Rails", "掌控你的信号、代码与现金流管道", lang)}
        </h2>
        <p className="mt-2 max-w-3xl text-[13.5px] text-ink-dim leading-relaxed">
          {bi(
            "Platform fees cost solo founders 10%-30% plus 40 hours of billing glue, so after 200+ tests we shipped the $9 Top-5 Starter Pack ($95 value — save $86) and 108-tool Sovereign AI Hub ($59 vs $2,214 — save $2,155 across 106 kits) with 0%-fee USDC/USDT, PayPal & WeChat/Alipay checkout.",
            "别再被平台抽走 10%-30% 佣金和浪费数十小时踩坑：经过 200+ 轮真实环境验证，第 1 步先选 $9 核心 5 件套 Starter Pack（省 $86），或直接解锁 108 工具 Sovereign AI All-106-Kit（$59 对比 $2,214 立省 $2,155）与《现实主权》典藏版 ($29/¥99)，0 抽成秒发。",
            lang,
          )}
        </p>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="https://sovereign-ai.psyverse.fun/?src=elon-observatory&tier=starter#bundle-checkout"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded border border-signal-cyan/40 bg-bg/60 p-4 hover:border-signal-cyan transition"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-signal-cyan">
              {bi("STARTER PACK · $9 VS $95 (SAVE $86)", "核心 5 件套 · $9 对比 $95（省 $86）", lang)}
            </div>
            <div className="mt-1 h-display text-lg">
              {bi("$9 Top-5 Starter Pack (ZIP)", "Sovereign AI 核心 5 件套 ($9)", lang)} →
            </div>
            <p className="mt-1 text-xs text-ink-dim">
              {bi("CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard MIT kits with instant 5-chain USDC/USDT or PayPal.", "含 CacheMint + TokenMargin + PayRail + ShipGuard + SkillGuard，5 链 USDC/USDT、PayPal 与微信 ¥65 秒发。", lang)}
            </p>
          </a>
          <a
            href="https://psyverse.fun/pay?src=elon-observatory&sku=sovereign-ai#arsenal"
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded border border-bg-line bg-bg/60 p-4 hover:border-signal-cyan transition"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-signal-cyan">
              {bi("FULL BUNDLE · $59 VS $2,214 (SAVE $2,155)", "全栈源码合辑 · $59 对比 $2,214（省 $2,155）", lang)}
            </div>
            <div className="mt-1 h-display text-lg">
              {bi("Sovereign AI Hub (108 Tools · 106 Kits)", "Sovereign AI Hub（108 工具 · 106 源码包）", lang)} →
            </div>
            <p className="mt-1 text-xs text-ink-dim">
              {bi("108 live Base USDC x402 APIs & MCP endpoints plus 106 self-hosted kits.", "108 款在线 Base USDC x402 API & MCP 端点 + 106 套自托管源码包。", lang)}
            </p>
          </a>
        </div>
        <div className="mt-4 flex flex-wrap gap-5 font-mono text-[11px] text-ink-mute">
          <a href="https://psyverse.fun/pay?src=elon-observatory&sku=master#checkout" target="_blank" rel="noopener noreferrer" className="hover:text-signal-cyan">
            {bi("Reality Sovereignty ($29/$49) ↗", "《现实主权》数字自贩机 (¥99/¥199) ↗", lang)}
          </a>
          <a href="https://sovereign-ai.psyverse.fun/?src=elon-observatory" target="_blank" rel="noopener noreferrer" className="hover:text-signal-cyan">
            {bi("Sovereign AI Hub (108 APIs) ↗", "Sovereign AI Hub（108 工具）↗", lang)}
          </a>
          <a href="https://ai-for-money.psyverse.fun/?src=elon-observatory" target="_blank" rel="noopener noreferrer" className="hover:text-signal-cyan">
            {bi("AI for Money Playbooks ↗", "AI 搞钱实战配方库 ↗", lang)}
          </a>
          <a href="https://psyverse.fun/payment?src=elon-observatory" target="_blank" rel="noopener noreferrer" className="hover:text-signal-cyan">
            {bi("Official Settlement (WeChat · Alipay · USDC · PayPal) ↗", "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗", lang)}
          </a>
        </div>
      </section>
    </div>
  );
}

function SwarmDots() {
  const dots = Array.from({ length: 120 });
  return (
    <svg viewBox="0 0 320 120" className="w-full">
      {dots.map((_, i) => {
        const angle = (i / dots.length) * Math.PI * 2;
        const r = 30 + Math.sin(i * 0.7) * 20 + (i % 7) * 4;
        const cx = 160 + Math.cos(angle) * r * 1.4;
        const cy = 60 + Math.sin(angle) * r * 0.9;
        const opacity = 0.25 + ((i * 13) % 75) / 100;
        const color = i % 9 === 0 ? "#ff2bd6" : i % 4 === 0 ? "#ffb020" : "#00e7ff";
        return <circle key={i} cx={cx} cy={cy} r={1 + ((i * 7) % 3)} fill={color} fillOpacity={opacity} />;
      })}
      <circle cx={160} cy={60} r={3} fill="#fff" />
    </svg>
  );
}
