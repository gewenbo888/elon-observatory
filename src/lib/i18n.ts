"use client";

import { createContext, useContext } from "react";

export type Lang = "en" | "zh";

export type Dict = Record<string, { en: string; zh: string }>;

export const dict: Dict = {
  // Meta / nav
  brand:                 { en: "ELON OBSERVATORY",                                 zh: "马斯克观测站" },
  tagline:               { en: "A Civilization Control Panel",                    zh: "文明控制台" },
  subtagline:            { en: "Decoding one account's effect on technology, markets, politics, and the future trajectory of the internet.", zh: "解码一个账号对技术、市场、政治与互联网未来轨迹的影响。" },
  // Nav
  nav_home:              { en: "COMMAND",                                          zh: "指挥中心" },
  nav_cognitive:         { en: "COGNITIVE",                                        zh: "认知引擎" },
  nav_market:            { en: "MARKETS",                                          zh: "市场实验室" },
  nav_meme:              { en: "MEMES",                                            zh: "迷因战场" },
  nav_prophecy:          { en: "PROPHECY",                                         zh: "预言档案" },
  nav_network:           { en: "NETWORK",                                          zh: "关系图谱" },
  nav_interpreter:       { en: "INTERPRETER",                                      zh: "解读引擎" },
  nav_timeline:          { en: "TIMELINE",                                         zh: "时间线" },
  nav_civilization:      { en: "CIVILIZATION",                                     zh: "文明仪表板" },
  nav_ai:                { en: "AI STACK",                                         zh: "AI 系统" },
  // Status bar
  status_live:           { en: "OBSERVATORY LIVE",                                 zh: "观测站在线" },
  status_corpus:         { en: "ANALYTICAL ARCHIVE — NOT A LIVE INGEST",           zh: "分析档案 — 非实时接入" },
  // Command Center
  cc_eyebrow:            { en: "SECTION 01 / COMMAND CENTER",                      zh: "01 段 / 指挥中心" },
  cc_title:              { en: "The Live Tweet Command Center",                    zh: "实时推文指挥中心" },
  cc_lede:               { en: "A continuous read on the highest-leverage individual feed in the post-broadcast era. Posts arrive, mutate, and ripple outward into markets, memes, and political weather in seconds.", zh: "后广播时代杠杆最高的个体信息源的连续读数。帖子在数秒内涌入、突变，并向市场、迷因与政治气候层层扩散。" },
  cc_velocity:           { en: "TREND VELOCITY",                                   zh: "趋势速度" },
  cc_virality:           { en: "VIRALITY FORECAST",                                zh: "病毒度预测" },
  cc_emotion:            { en: "EMOTIONAL TONE",                                   zh: "情绪基调" },
  cc_geo:                { en: "GEOPOLITICAL SCORE",                               zh: "地缘政治分" },
  cc_tech:               { en: "TECH SECTOR IMPACT",                               zh: "科技板块影响" },
  cc_meme_intensity:     { en: "MEME INTENSITY",                                   zh: "迷因强度" },
  cc_controversy:        { en: "CONTROVERSY INDEX",                                zh: "争议指数" },
  cc_swarm:              { en: "REPLY SWARM",                                      zh: "回复群涌" },
  cc_shockwave:          { en: "INTERNET SHOCKWAVE RADIUS",                        zh: "互联网冲击波半径" },
  cc_summary:            { en: "AI SUMMARY",                                       zh: "AI 摘要" },
  cc_semantic:           { en: "SEMANTIC CLUSTER",                                 zh: "语义簇" },
  // Cognitive Engine
  ce_eyebrow:            { en: "SECTION 02 / COGNITIVE ENGINE",                    zh: "02 段 / 认知引擎" },
  ce_title:              { en: "Cognitive Engine",                                 zh: "认知引擎" },
  ce_lede:               { en: "Posting timestamps are a public EEG. Frequency, sleep gaps, sarcasm density, and ideological drift form an indirect read of an operator's internal state at planetary scale.", zh: "发帖时间戳就是一份公开的脑电图。频率、睡眠间隔、讽刺密度、意识形态漂移，共同构成行星尺度下操作者内部状态的间接读数。" },
  ce_freq:               { en: "POSTING FREQUENCY",                                zh: "发帖频率" },
  ce_sleep:              { en: "INFERRED SLEEP",                                   zh: "推定睡眠" },
  ce_vol:                { en: "EMOTIONAL VOLATILITY",                             zh: "情绪波动" },
  ce_escalation:         { en: "ESCALATION LADDER",                                zh: "升级阶梯" },
  ce_sarcasm:            { en: "SARCASM / IRONY LAYERS",                           zh: "讽刺与反讽层" },
  ce_drift:              { en: "IDEOLOGICAL DRIFT",                                zh: "意识形态漂移" },
  ce_state:              { en: "STATE-OF-MIND MODEL",                              zh: "心智状态模型" },
  // Market Lab
  ml_eyebrow:            { en: "SECTION 03 / MARKET IMPACT LAB",                   zh: "03 段 / 市场影响实验室" },
  ml_title:              { en: "Market Impact Lab",                                zh: "市场影响实验室" },
  ml_lede:               { en: "When a tweet from this account hits the feed, options chains, dealer hedges, and retail flow respond within minutes. We chart the causal probability without claiming determinism.", zh: "当该账号的推文撞上信息流，期权链、做市商对冲与散户资金在数分钟内做出反应。我们绘制因果概率，但不主张确定性。" },
  ml_chaos:              { en: "MARKET CHAOS INDEX",                               zh: "市场混沌指数" },
  ml_replay:             { en: "HISTORICAL EVENT REPLAY",                          zh: "历史事件回放" },
  ml_corr:               { en: "TWEET → ASSET CORRELATION",                        zh: "推文 → 资产相关性" },
  ml_vol:                { en: "VOLATILITY HEATMAP",                               zh: "波动率热力图" },
  ml_causal:             { en: "CAUSAL PROBABILITY",                               zh: "因果概率" },
  // Meme
  mm_eyebrow:            { en: "SECTION 04 / MEME WARFARE",                        zh: "04 段 / 迷因战场" },
  mm_title:              { en: "Meme Warfare Center",                              zh: "迷因战争中心" },
  mm_lede:               { en: "Treat memes as strategic digital weapons. Each repost is a re-encoding; each ironic layer is plausible deniability; each viral template is a fitness-tested cultural payload.", zh: "把迷因看作战略级数字武器。每一次转发都是再编码，每一层反讽都是合理推诿，每一个病毒模板都是经过适应度筛选的文化载荷。" },
  mm_dna:                { en: "MEME DNA",                                         zh: "迷因 DNA" },
  mm_galaxy:             { en: "MEME GALAXY",                                      zh: "迷因星系" },
  mm_tribe:              { en: "INTERNET TRIBES",                                  zh: "网络部落" },
  // Prophecy
  pp_eyebrow:            { en: "SECTION 05 / PROPHECY ARCHIVE",                    zh: "05 段 / 预言档案" },
  pp_title:              { en: "Technology Prophecy Archive",                      zh: "技术预言档案" },
  pp_lede:               { en: "Old timelines, scored against reality. A public figure's credibility is the integral of their forecasts over time — we make it visible.", zh: "旧的时间表，被现实反复打分。公众人物的可信度，是其预测在时间上的积分——我们把它显形。" },
  pp_accuracy:           { en: "PREDICTION ACCURACY",                              zh: "预测准确度" },
  pp_credibility:        { en: "FUTURE CREDIBILITY INDEX",                         zh: "未来可信度指数" },
  pp_replay:             { en: "ALTERNATE TIMELINE",                               zh: "替代时间线" },
  // Network
  nw_eyebrow:            { en: "SECTION 06 / NETWORK GRAPH",                       zh: "06 段 / 网络图谱" },
  nw_title:              { en: "The Elon Network Graph",                           zh: "马斯克关系图谱" },
  nw_lede:               { en: "Not an org chart. A galactic civilization map of politicians, founders, AI labs, capital, governments, and meme communities — bound by influence, capital, and ideology.", zh: "不是组织架构图。一张银河尺度的文明地图，连接政客、创始人、AI 实验室、资本、政府与迷因社区——以影响力、资本与意识形态为绑定线。" },
  nw_strength:           { en: "INFLUENCE STRENGTH",                               zh: "影响力强度" },
  nw_freq:               { en: "INTERACTION FREQUENCY",                            zh: "交互频率" },
  nw_align:              { en: "IDEOLOGICAL ALIGNMENT",                            zh: "意识形态对齐" },
  // Interpreter
  in_eyebrow:            { en: "SECTION 07 / INTERPRETER",                         zh: "07 段 / 解读引擎" },
  in_title:              { en: "AI Interpretation Engine",                         zh: "AI 解读引擎" },
  in_lede:               { en: "Every post is read through seven simultaneous lenses. Most readers see only one. We collapse the rest onto the page.", zh: "每一条帖子都被七种透镜同时阅读。多数读者只看到其中一种，我们把其余六种也叠回页面上。" },
  in_lens_plain:         { en: "PLAIN READING",                                    zh: "字面阅读" },
  in_lens_strategic:     { en: "STRATEGIC",                                        zh: "战略解读" },
  in_lens_financial:     { en: "FINANCIAL",                                        zh: "金融解读" },
  in_lens_geo:           { en: "GEOPOLITICAL",                                     zh: "地缘解读" },
  in_lens_meme:          { en: "MEMETIC",                                          zh: "迷因解读" },
  in_lens_psych:         { en: "PSYCHOLOGICAL",                                    zh: "心理解读" },
  in_lens_tech:          { en: "TECHNOLOGICAL",                                    zh: "技术解读" },
  in_means:              { en: "WHAT ELON PROBABLY MEANS",                         zh: "他大概在说什么" },
  in_hidden:             { en: "HIDDEN CONTEXT",                                   zh: "隐藏语境" },
  in_2order:             { en: "SECOND-ORDER EFFECTS",                             zh: "二阶效应" },
  in_react:              { en: "INTERNET REACTION FORECAST",                       zh: "互联网反应预测" },
  in_narr:               { en: "POTENTIAL MEDIA NARRATIVE",                        zh: "潜在媒体叙事" },
  // Timeline
  tl_eyebrow:            { en: "SECTION 08 / TIMELINE",                            zh: "08 段 / 时间线" },
  tl_title:              { en: "Internet History Timeline",                       zh: "互联网历史时间线" },
  tl_lede:               { en: "Two decades of the internet, compressed into one operator's shadow. Acquisitions, lawsuits, launches, endorsements, meme wars — all hung on a single steel rail.", zh: "互联网二十年，压缩成一个操作者的投影。收购、诉讼、发射、政治背书、迷因战争——全部挂在同一根钢轨之上。" },
  // Civilization
  cv_eyebrow:            { en: "SECTION 09 / CIVILIZATION",                        zh: "09 段 / 文明仪表板" },
  cv_title:              { en: "The Civilization Dashboard",                       zh: "文明仪表板" },
  cv_lede:               { en: "How much weight does one account place on the scales of civilization? We measure eight axes — markets, media, technology, geopolitics, AI acceleration, memes, attention gravity, and amplification.", zh: "一个账号在文明的天平上承载多大重量？我们沿八条轴度量——市场、媒体、技术、地缘、AI 加速、迷因、注意力引力、放大效应。" },
  // AI Stack
  ai_eyebrow:            { en: "SECTION 10 / AI STACK",                            zh: "10 段 / AI 系统" },
  ai_title:              { en: "Advanced AI Features",                             zh: "高级 AI 系统" },
  ai_lede:               { en: "The infrastructure beneath the observatory: multi-agent reasoning, vector retrieval, embeddings, clustering, and autonomous narrative detection. The plumbing of a civilization-scale read.", zh: "观测站之下的基础设施：多智能体推理、向量检索、嵌入、聚类与自主叙事识别。文明级阅读的下水道。" },
  // Footer / disclaimer
  disclaimer:            { en: "Independent analytical observatory. Not affiliated with X Corp., Tesla, SpaceX, Neuralink, or any company or individual analyzed. All figures and corpus entries are illustrative, drawn from publicly known events and patterns.", zh: "独立分析观测站。与 X、Tesla、SpaceX、Neuralink 及所分析的任何公司或个人均无关联。所有数值与档案条目均为说明性，取自公开事件与模式。" },
  read_more:             { en: "OPEN MODULE",                                      zh: "打开模块" },
  lang_toggle:           { en: "中文",                                              zh: "EN" },
  scroll:                { en: "SCROLL TO DESCEND",                                zh: "向下滚动进入" },
  // Misc labels reused across modules
  lbl_corpus:            { en: "CORPUS SIZE",                                      zh: "语料规模" },
  lbl_window:            { en: "OBSERVATION WINDOW",                               zh: "观测窗口" },
  lbl_lastsync:          { en: "LAST SYNC",                                        zh: "上次同步" },
  lbl_score:             { en: "SCORE",                                            zh: "评分" },
  lbl_low:               { en: "LOW",                                              zh: "低" },
  lbl_med:               { en: "MED",                                              zh: "中" },
  lbl_high:              { en: "HIGH",                                             zh: "高" },
  lbl_critical:          { en: "CRITICAL",                                         zh: "临界" },
  lbl_neutral:           { en: "NEUTRAL",                                          zh: "中性" },
  lbl_bullish:           { en: "BULLISH",                                          zh: "看多" },
  lbl_bearish:           { en: "BEARISH",                                          zh: "看空" },
  lbl_open:              { en: "OPEN",                                             zh: "展开" },
  lbl_close:             { en: "CLOSE",                                            zh: "收起" },
};

export const I18nContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

export function useT() {
  const { lang } = useContext(I18nContext);
  return (k: keyof typeof dict) => dict[k]?.[lang] ?? String(k);
}

export function useLang() {
  return useContext(I18nContext);
}

export function bi(en: string, zh: string, lang?: Lang) {
  const resolved: Lang =
    lang ??
    (typeof document !== "undefined" && document.documentElement.lang === "zh-CN" ? "zh" : "en");
  return resolved === "zh" ? zh : en;
}
