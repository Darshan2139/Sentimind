import { DashboardLayout } from "@/components/dashboard/Layout";
import { useEffect, useMemo, useState } from "react";
import { api } from "@/api/client";
import type { MentionDTO } from "@shared/api";
import { useSearchParams } from "react-router-dom";
import { SentimentCards } from "@/components/dashboard/SentimentCards";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { PlatformsChart } from "@/components/dashboard/PlatformsChart";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const [searchParams] = useSearchParams();
  const [platform, setPlatform] = useState<string>("all");
  const [sentiment, setSentiment] = useState<string>("all");
  const [items, setItems] = useState<MentionDTO[]>([]);

  useEffect(() => {
    api.mentions(200).then((r) => setItems(r.items));
  }, []);

  useEffect(() => {
    const qp = searchParams.get("q");
    if (qp) setQ(qp);
  }, [searchParams]);

  const results = useMemo(() => {
    return items.filter((m) => {
      const textMatch = q
        ? m.text.toLowerCase().includes(q.toLowerCase()) ||
          m.keywords.join(" ").toLowerCase().includes(q.toLowerCase())
        : true;
      const platMatch = platform === "all" ? true : m.platform === platform;
      const senMatch =
        sentiment === "all" ? true : m.sentimentLabel === sentiment;
      return textMatch && platMatch && senMatch;
    });
  }, [q, platform, sentiment, items]);

  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h1 className="text-xl font-semibold">Search & Monitor</h1>
          <div className="mt-4 grid sm:grid-cols-4 gap-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search brand, product, hashtag"
              className="h-10 rounded-md border border-border bg-white/60 px-3 col-span-2"
            />
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="h-10 rounded-md border border-border bg-white/60 px-3"
            >
              <option value="all">All platforms</option>
              {platforms.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            <select
              value={sentiment}
              onChange={(e) => setSentiment(e.target.value)}
              className="h-10 rounded-md border border-border bg-white/60 px-3"
            >
              <option value="all">Any sentiment</option>
              <option value="positive">Positive</option>
              <option value="neutral">Neutral</option>
              <option value="negative">Negative</option>
            </select>
          </div>
        </div>

        <section className="space-y-4">
          <div>
            <h2 className="text-sm text-muted-foreground">
              Brand Reputation Monitor
            </h2>
            <SentimentCards />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TrendChart />
            </div>
            <div>
              <PlatformsChart />
            </div>
          </div>
        </section>

        <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h2 className="font-semibold">
            Results ({results.length}) {q ? `for "${q}"` : ""}
          </h2>
          <div className="mt-3 divide-y divide-border">
            {results.map((m) => (
              <div
                key={m.id}
                className="py-3 flex items-start gap-3 hover:bg-muted/50 rounded-md px-2"
              >
                <img
                  src={m.user.avatarUrl}
                  className="h-8 w-8 rounded-full border"
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm flex items-center gap-2">
                    <span className="font-medium truncate">{m.user.name}</span>
                    <span className="text-muted-foreground truncate">
                      {m.user.handle}
                    </span>
                    <span className="ml-auto text-xs text-muted-foreground">
                      {m.platform}
                    </span>
                  </div>
                  <div className="text-sm mt-1">{m.text}</div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="px-2 py-0.5 rounded bg-muted/60 border border-border">
                      {m.sentimentLabel}
                    </span>
                    <span>Likes: {m.engagement.likes}</span>
                    <span>Shares: {m.engagement.shares}</span>
                    <span>Comments: {m.engagement.comments}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

const platforms = [
  "twitter",
  "reddit",
  "instagram",
  "facebook",
  "linkedin",
  "playstore",
  "forum",
];
