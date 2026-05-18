export type NodeGroup =
  | "self"
  | "politician"
  | "founder"
  | "investor"
  | "ai_lab"
  | "media"
  | "crypto"
  | "government"
  | "influencer";

export interface NetNode {
  id: string;
  label_en: string;
  label_zh: string;
  group: NodeGroup;
  weight: number;          // 1..10, used as radius / mass
  ideology: number;        // -100 left .. 0 .. +100 right (or +/- relative to operator)
  affinity: number;        // -100 hostile .. +100 allied (vs operator)
}

export interface NetEdge {
  source: string;
  target: string;
  kind: "ally" | "rival" | "transactional" | "ideological" | "kinship";
  strength: number;        // 1..10
  recent: boolean;         // styling: dashed-glow if recent
}

export const NODES: NetNode[] = [
  { id: "elon", label_en: "Elon Musk", label_zh: "马斯克", group: "self", weight: 10, ideology: 35, affinity: 100 },
  // Politicians
  { id: "trump",     label_en: "Donald Trump",  label_zh: "特朗普", group: "politician", weight: 9, ideology: 70, affinity: 55 },
  { id: "vance",     label_en: "JD Vance",      label_zh: "万斯",   group: "politician", weight: 7, ideology: 65, affinity: 60 },
  { id: "biden",     label_en: "Joe Biden",     label_zh: "拜登",   group: "politician", weight: 8, ideology: -25, affinity: -60 },
  { id: "ramaswamy", label_en: "V. Ramaswamy",  label_zh: "拉马斯瓦米", group: "politician", weight: 5, ideology: 55, affinity: 45 },
  { id: "milei",     label_en: "Javier Milei",  label_zh: "米莱",   group: "politician", weight: 5, ideology: 80, affinity: 80 },
  { id: "navalny",   label_en: "Opp. figures",  label_zh: "反对派人物", group: "politician", weight: 3, ideology: -10, affinity: 0 },
  // Founders
  { id: "altman",    label_en: "Sam Altman",    label_zh: "奥特曼", group: "founder", weight: 9, ideology: 5, affinity: -75 },
  { id: "zuck",      label_en: "M. Zuckerberg", label_zh: "扎克伯格", group: "founder", weight: 8, ideology: 5, affinity: -50 },
  { id: "bezos",     label_en: "Jeff Bezos",    label_zh: "贝佐斯", group: "founder", weight: 8, ideology: -10, affinity: -55 },
  { id: "thiel",     label_en: "Peter Thiel",   label_zh: "蒂尔",   group: "founder", weight: 8, ideology: 60, affinity: 65 },
  { id: "jack",      label_en: "Jack Dorsey",   label_zh: "多西",   group: "founder", weight: 6, ideology: 10, affinity: 25 },
  { id: "huang",     label_en: "Jensen Huang",  label_zh: "黄仁勋", group: "founder", weight: 9, ideology: 0, affinity: 30 },
  // AI labs
  { id: "openai",    label_en: "OpenAI",        label_zh: "OpenAI",   group: "ai_lab", weight: 9, ideology: 10, affinity: -70 },
  { id: "anthropic", label_en: "Anthropic",     label_zh: "Anthropic", group: "ai_lab", weight: 7, ideology: 0, affinity: -20 },
  { id: "deepmind",  label_en: "Google DeepMind", label_zh: "DeepMind", group: "ai_lab", weight: 8, ideology: 5, affinity: -30 },
  { id: "xai",       label_en: "xAI",           label_zh: "xAI",     group: "ai_lab", weight: 9, ideology: 35, affinity: 100 },
  { id: "meta_ai",   label_en: "Meta AI",       label_zh: "Meta AI", group: "ai_lab", weight: 7, ideology: 5, affinity: -45 },
  // Investors
  { id: "fink",      label_en: "Larry Fink",    label_zh: "芬克",   group: "investor", weight: 7, ideology: -10, affinity: -25 },
  { id: "wood",      label_en: "Cathie Wood",   label_zh: "伍德",   group: "investor", weight: 6, ideology: 20, affinity: 70 },
  { id: "saudi",     label_en: "Saudi PIF",     label_zh: "沙特 PIF", group: "investor", weight: 7, ideology: 10, affinity: 50 },
  { id: "qatar",     label_en: "Qatar Inv. Auth.", label_zh: "卡塔尔投资局", group: "investor", weight: 5, ideology: 0, affinity: 30 },
  // Media
  { id: "nyt",       label_en: "New York Times", label_zh: "纽约时报", group: "media", weight: 8, ideology: -30, affinity: -80 },
  { id: "wsj",       label_en: "Wall St. Journal", label_zh: "华尔街日报", group: "media", weight: 7, ideology: 10, affinity: -10 },
  { id: "rogan",     label_en: "Joe Rogan",     label_zh: "罗根",   group: "influencer", weight: 8, ideology: 30, affinity: 70 },
  { id: "carlson",   label_en: "T. Carlson",    label_zh: "卡尔森", group: "influencer", weight: 6, ideology: 75, affinity: 55 },
  { id: "lex",       label_en: "Lex Fridman",   label_zh: "弗里德曼", group: "influencer", weight: 5, ideology: 5, affinity: 45 },
  // Crypto
  { id: "doge",      label_en: "Dogecoin Comm.", label_zh: "Doge 社区", group: "crypto", weight: 7, ideology: 20, affinity: 85 },
  { id: "btc",       label_en: "BTC Maxis",     label_zh: "BTC 极简派", group: "crypto", weight: 7, ideology: 35, affinity: 40 },
  { id: "cz",        label_en: "Binance / CZ",  label_zh: "Binance/CZ", group: "crypto", weight: 6, ideology: 25, affinity: 20 },
  // Governments
  { id: "wh",        label_en: "White House",   label_zh: "白宫",   group: "government", weight: 9, ideology: 50, affinity: 30 },
  { id: "eu",        label_en: "EU Commission", label_zh: "欧盟委员会", group: "government", weight: 8, ideology: -25, affinity: -60 },
  { id: "ccp",       label_en: "PRC Gov.",      label_zh: "中国政府", group: "government", weight: 9, ideology: -5, affinity: 25 },
  { id: "kremlin",   label_en: "Kremlin",       label_zh: "克里姆林宫", group: "government", weight: 7, ideology: 10, affinity: 5 },
  { id: "ksa",       label_en: "Saudi State",   label_zh: "沙特政府", group: "government", weight: 6, ideology: 10, affinity: 35 },
];

export const EDGES: NetEdge[] = [
  // Self ties
  { source: "elon", target: "trump",   kind: "ally",          strength: 7, recent: true  },
  { source: "elon", target: "vance",   kind: "ideological",   strength: 6, recent: true  },
  { source: "elon", target: "biden",   kind: "rival",         strength: 7, recent: false },
  { source: "elon", target: "altman",  kind: "rival",         strength: 9, recent: true  },
  { source: "elon", target: "zuck",    kind: "rival",         strength: 7, recent: true  },
  { source: "elon", target: "bezos",   kind: "rival",         strength: 7, recent: false },
  { source: "elon", target: "thiel",   kind: "ally",          strength: 8, recent: false },
  { source: "elon", target: "jack",    kind: "transactional", strength: 5, recent: false },
  { source: "elon", target: "huang",   kind: "transactional", strength: 8, recent: true  },
  { source: "elon", target: "xai",     kind: "kinship",       strength: 10, recent: true  },
  { source: "elon", target: "openai",  kind: "rival",         strength: 9, recent: true  },
  { source: "elon", target: "anthropic", kind: "rival",       strength: 5, recent: false },
  { source: "elon", target: "deepmind", kind: "rival",        strength: 5, recent: false },
  { source: "elon", target: "fink",    kind: "rival",         strength: 5, recent: false },
  { source: "elon", target: "wood",    kind: "ally",          strength: 7, recent: false },
  { source: "elon", target: "saudi",   kind: "transactional", strength: 6, recent: true  },
  { source: "elon", target: "nyt",     kind: "rival",         strength: 9, recent: true  },
  { source: "elon", target: "wsj",     kind: "transactional", strength: 4, recent: false },
  { source: "elon", target: "rogan",   kind: "ally",          strength: 7, recent: true  },
  { source: "elon", target: "carlson", kind: "ideological",   strength: 5, recent: false },
  { source: "elon", target: "lex",     kind: "ally",          strength: 5, recent: false },
  { source: "elon", target: "doge",    kind: "kinship",       strength: 9, recent: true  },
  { source: "elon", target: "btc",     kind: "transactional", strength: 5, recent: false },
  { source: "elon", target: "wh",      kind: "transactional", strength: 7, recent: true  },
  { source: "elon", target: "eu",      kind: "rival",         strength: 8, recent: true  },
  { source: "elon", target: "ccp",     kind: "transactional", strength: 7, recent: true  },
  { source: "elon", target: "kremlin", kind: "transactional", strength: 3, recent: false },
  { source: "elon", target: "ksa",     kind: "transactional", strength: 5, recent: false },
  { source: "elon", target: "milei",   kind: "ally",          strength: 6, recent: true  },
  { source: "elon", target: "ramaswamy", kind: "ally",        strength: 5, recent: false },
  // Cross ties (selected)
  { source: "trump",  target: "vance",    kind: "ally",          strength: 9, recent: true  },
  { source: "trump",  target: "wh",       kind: "kinship",       strength: 10, recent: true  },
  { source: "altman", target: "openai",   kind: "kinship",       strength: 10, recent: false },
  { source: "openai", target: "deepmind", kind: "rival",         strength: 6, recent: false },
  { source: "openai", target: "anthropic", kind: "rival",        strength: 7, recent: false },
  { source: "huang",  target: "openai",   kind: "transactional", strength: 8, recent: true  },
  { source: "huang",  target: "xai",      kind: "transactional", strength: 8, recent: true  },
  { source: "saudi",  target: "ksa",      kind: "kinship",       strength: 10, recent: false },
  { source: "saudi",  target: "xai",      kind: "transactional", strength: 7, recent: true  },
  { source: "thiel",  target: "vance",    kind: "ally",          strength: 7, recent: true  },
  { source: "rogan",  target: "carlson",  kind: "ideological",   strength: 5, recent: false },
  { source: "doge",   target: "btc",      kind: "rival",         strength: 4, recent: false },
  { source: "eu",     target: "wh",       kind: "rival",         strength: 6, recent: true  },
  { source: "ccp",    target: "wh",       kind: "rival",         strength: 9, recent: true  },
];
