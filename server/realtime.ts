import { Server as IOServer } from "socket.io";

export type Platform =
  | "twitter"
  | "reddit"
  | "instagram"
  | "facebook"
  | "linkedin"
  | "playstore"
  | "forum";

export interface Mention {
  id: string;
  text: string;
  platform: Platform;
  user: {
    handle: string;
    name: string;
    avatarUrl: string;
  };
  timestamp: number; // epoch ms
  sentimentScore: number; // -1 .. 1
  sentimentLabel: "positive" | "neutral" | "negative";
  engagement: {
    likes: number;
    shares: number;
    comments: number;
    upvotes?: number;
  };
  keywords: string[];
}

export interface Summary {
  counts: { positive: number; neutral: number; negative: number };
  total: number;
}

export interface TrendPoint {
  t: number;
  positive: number;
  neutral: number;
  negative: number;
}

export interface PlatformBreakdown {
  platform: Platform;
  count: number;
}

export interface KeywordItem {
  keyword: string;
  count: number;
}
export interface LanguageItem {
  language: string;
  count: number;
}

let io: IOServer | null = null;
let mockStarted = false;

const mentions: Mention[] = [];

// Utility
const randomItem = <T>(arr: T[]): T =>
  arr[Math.floor(Math.random() * arr.length)];
const clamp = (n: number, min: number, max: number) =>
  Math.max(min, Math.min(max, n));

export function setIO(server: IOServer) {
  io = server;
}

export function pushMention(m: Mention) {
  mentions.unshift(m);
  if (mentions.length > 2000) mentions.pop();
  if (io) io.emit("mention", m);
}

export function getMentions(limit = 50): Mention[] {
  return mentions.slice(0, limit);
}

export function getSummary(): Summary {
  const counts = { positive: 0, neutral: 0, negative: 0 };
  for (const m of mentions) counts[m.sentimentLabel] += 1;
  const total = mentions.length;
  return { counts, total };
}

export function getPlatformBreakdown(): PlatformBreakdown[] {
  const map = new Map<Platform, number>();
  for (const m of mentions) map.set(m.platform, (map.get(m.platform) || 0) + 1);
  const platforms: Platform[] = [
    "twitter",
    "reddit",
    "instagram",
    "facebook",
    "linkedin",
    "playstore",
    "forum",
  ];
  return platforms.map((p) => ({ platform: p, count: map.get(p) || 0 }));
}

export function getKeywordCloud(limit = 30): KeywordItem[] {
  const map = new Map<string, number>();
  for (const m of mentions)
    for (const k of m.keywords) map.set(k, (map.get(k) || 0) + 1);
  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([keyword, count]) => ({ keyword, count }));
}

export function getLanguageBreakdown(): LanguageItem[] {
  const langs = [
    "English",
    "Spanish",
    "Hindi",
    "Chinese",
    "French",
    "German",
    "Arabic",
  ] as const;
  const map = new Map<string, number>();
  for (const l of langs) map.set(l, 0);
  for (const m of mentions) {
    let h = 0;
    for (let i = 0; i < m.id.length; i++)
      h = (h * 31 + m.id.charCodeAt(i)) >>> 0;
    const idx = h % langs.length;
    const lang = langs[idx];
    map.set(lang, (map.get(lang) || 0) + 1);
  }
  return langs.map((l) => ({ language: l, count: map.get(l) || 0 }));
}

export function getTrends(windowMinutes = 60): TrendPoint[] {
  const now = Date.now();
  const start = now - windowMinutes * 60_000;
  const buckets: Record<string, TrendPoint> = {};
  for (let t = start; t <= now; t += 60_000) {
    const key = String(Math.floor(t / 60_000));
    buckets[key] = { t, positive: 0, neutral: 0, negative: 0 };
  }
  for (const m of mentions) {
    if (m.timestamp < start) continue;
    const key = String(Math.floor(m.timestamp / 60_000));
    const b = buckets[key];
    if (!b) continue;
    b[m.sentimentLabel] += 1;
  }
  return Object.values(buckets).sort((a, b) => a.t - b.t);
}

// Mock generator for demo/dev
const sampleKeywords = [
  "iphone 17",
  "battery",
  "camera",
  "shipping",
  "overheating",
  "screen",
  "price",
  "delivery",
  "software update",
  "performance",
  "design",
  "warranty",
  "charger",
  "display",
  "sound",
  "network",
];

const sampleTexts = [
  "Loving the new features on the iPhone 17! Camera is insane.",
  "Battery drains too fast after the latest update.",
  "Shipping took longer than expected, but product is solid.",
  "This is the best design so far. Super sleek!",
  "Overheating issue while gaming, anyone else?",
  "Screen colors are so vibrant!",
  "Price seems a bit high for the value.",
  "Delivery was quick and packaging was neat.",
  "Software update fixed most of my issues.",
];

const sampleUsers = [
  { handle: "@techguy", name: "Alex Chen", avatarUrl: "/placeholder.svg" },
  { handle: "@gamerpro", name: "Jamie Lee", avatarUrl: "/placeholder.svg" },
  { handle: "@reviewer", name: "Priya Patel", avatarUrl: "/placeholder.svg" },
  { handle: "@influencer", name: "Sam Johnson", avatarUrl: "/placeholder.svg" },
  { handle: "@dailynews", name: "Daily News", avatarUrl: "/placeholder.svg" },
];

export function startMockStream() {
  if (mockStarted) return;
  mockStarted = true;

  // Seed initial data
  for (let i = 0; i < 120; i++)
    pushMention(makeRandomMention(Date.now() - (120 - i) * 30_000));

  setInterval(() => {
    const burst = Math.random() < 0.15 ? 6 : 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < burst; i++) pushMention(makeRandomMention());
  }, 2500);
}

function makeRandomMention(time?: number): Mention {
  const platforms: Platform[] = [
    "twitter",
    "reddit",
    "instagram",
    "facebook",
    "linkedin",
    "playstore",
    "forum",
  ];
  const platform = randomItem(platforms);
  const user = randomItem(sampleUsers);
  const base = Math.random() * 2 - 1; // -1..1
  const nudge = Math.random() * 0.3 - 0.15;
  const sentimentScore = clamp(base + nudge, -1, 1);
  const sentimentLabel: Mention["sentimentLabel"] =
    sentimentScore > 0.2
      ? "positive"
      : sentimentScore < -0.2
        ? "negative"
        : "neutral";
  const keywords = Array.from(
    new Set([
      randomItem(sampleKeywords),
      randomItem(sampleKeywords),
      randomItem(sampleKeywords),
    ]),
  ).slice(0, 3);

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    text: randomItem(sampleTexts),
    platform,
    user,
    timestamp: time ?? Date.now(),
    sentimentScore,
    sentimentLabel,
    engagement: {
      likes: Math.floor(Math.random() * 500),
      shares: Math.floor(Math.random() * 200),
      comments: Math.floor(Math.random() * 150),
      upvotes:
        platform === "reddit" ? Math.floor(Math.random() * 400) : undefined,
    },
    keywords,
  };
}

export function toCSV(rows: Mention[]): string {
  const headers = [
    "id",
    "timestamp",
    "platform",
    "user_name",
    "user_handle",
    "sentiment_label",
    "sentiment_score",
    "text",
    "likes",
    "shares",
    "comments",
    "keywords",
  ];
  const lines = [headers.join(",")];
  for (const r of rows) {
    const vals = [
      r.id,
      String(r.timestamp),
      r.platform,
      r.user.name,
      r.user.handle,
      r.sentimentLabel,
      r.sentimentScore.toFixed(3),
      JSON.stringify(r.text),
      String(r.engagement.likes),
      String(r.engagement.shares),
      String(r.engagement.comments),
      JSON.stringify(r.keywords.join("|")),
    ];
    lines.push(vals.join(","));
  }
  return lines.join("\n");
}
