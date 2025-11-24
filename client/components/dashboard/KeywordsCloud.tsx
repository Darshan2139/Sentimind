import { useEffect, useMemo, useState } from "react";
import { api } from "@/api/client";
import type { KeywordsResponse } from "@shared/api";
import { useNavigate } from "react-router-dom";

export function KeywordsCloud() {
  const [data, setData] = useState<KeywordsResponse | null>(null);

  useEffect(() => {
    api.keywords(30).then(setData).catch(console.error);
    const id = setInterval(
      () =>
        api
          .keywords(30)
          .then(setData)
          .catch(() => {}),
      12000,
    );
    return () => clearInterval(id);
  }, []);

  const max = useMemo(
    () => (data ? Math.max(1, ...data.items.map((i) => i.count)) : 1),
    [data],
  );

  const nav = useNavigate();
  return (
    <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Trending Keywords & Hashtags</h3>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {data?.items.map((k) => {
          const scale = k.count / max;
          const size = 0.9 + scale * 0.9; // 0.9rem - 1.8rem
          const opacity = 0.5 + scale * 0.5;
          return (
            <button
              key={k.keyword}
              onClick={() => nav(`/search?q=${encodeURIComponent(k.keyword)}`)}
              className="rounded-md border border-border px-2 py-1 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
              style={{ fontSize: `${size}rem`, opacity }}
            >
              #{k.keyword}
            </button>
          );
        })}
      </div>
    </div>
  );
}
