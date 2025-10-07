import { useEffect, useState } from "react";
import { api } from "@/api/client";
import type { MentionDTO } from "@shared/api";
import { onMention } from "@/services/socket";

export function MentionsFeed() {
  const [items, setItems] = useState<MentionDTO[]>([]);

  useEffect(() => {
    api
      .mentions(40)
      .then((r) => setItems(r.items))
      .catch(console.error);
    const off = onMention((m: MentionDTO) => {
      setItems((prev) => [m, ...prev].slice(0, 60));
    });
    const id = setInterval(
      () =>
        api
          .mentions(40)
          .then((r) => setItems(r.items))
          .catch(() => {}),
      15000,
    );
    return () => {
      off();
      clearInterval(id);
    };
  }, []);

  return (
    <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Recent Mentions</h3>
        <button
          onClick={() => api.exportCSV()}
          className="text-sm px-3 py-1.5 rounded-md border border-border hover:bg-muted/60"
        >
          Export CSV
        </button>
      </div>
      <div className="mt-3 max-h-[480px] overflow-auto divide-y divide-border">
        {items.map((m) => (
          <div key={m.id} className="py-3 flex items-start gap-3">
            <img
              src={m.user.avatarUrl}
              alt="avatar"
              className="h-8 w-8 rounded-full border border-border"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium truncate">{m.user.name}</span>
                <span className="text-muted-foreground truncate">
                  {m.user.handle}
                </span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {new Date(m.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <div className="text-sm mt-1">{m.text}</div>
              <div className="mt-2 flex items-center gap-2 text-xs">
                <Badge sentiment={m.sentimentLabel} />
                <span className="px-2 py-0.5 rounded bg-muted/60 border border-border">
                  {m.platform}
                </span>
                <div className="ml-auto flex items-center gap-3 text-muted-foreground">
                  <span>Likes: {m.engagement.likes}</span>
                  <span>Shares: {m.engagement.shares}</span>
                  <span>Comments: {m.engagement.comments}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Badge({
  sentiment,
}: {
  sentiment: "positive" | "neutral" | "negative";
}) {
  const cfg =
    sentiment === "positive"
      ? {
          text: "Positive",
          cls: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30",
        }
      : sentiment === "negative"
        ? {
            text: "Negative",
            cls: "bg-rose-500/15 text-rose-600 border-rose-500/30",
          }
        : {
            text: "Neutral",
            cls: "bg-slate-500/15 text-slate-600 border-slate-500/30",
          };
  return (
    <span className={`px-2 py-0.5 rounded border text-xs ${cfg.cls}`}>
      {cfg.text}
    </span>
  );
}
