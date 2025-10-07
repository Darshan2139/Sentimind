import { useEffect, useState } from "react";
import { api } from "@/api/client";
import type { SummaryResponse } from "@shared/api";
import { motion } from "framer-motion";

export function SentimentCards() {
  const [data, setData] = useState<SummaryResponse | null>(null);

  useEffect(() => {
    api.summary().then(setData).catch(console.error);
    const id = setInterval(
      () =>
        api
          .summary()
          .then(setData)
          .catch(() => {}),
      5000,
    );
    return () => clearInterval(id);
  }, []);

  const cards = [
    {
      key: "positive",
      title: "Positive",
      color:
        "from-emerald-500/20 to-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
    },
    {
      key: "neutral",
      title: "Neutral",
      color:
        "from-slate-500/20 to-slate-500/10 border-slate-500/30 text-slate-600 dark:text-slate-300",
    },
    {
      key: "negative",
      title: "Negative",
      color:
        "from-rose-500/20 to-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400",
    },
  ] as const;

  const total = data?.total || 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {cards.map((c) => {
        const count = data ? (data.counts as any)[c.key] : 0;
        const pct = total ? Math.round((count / total) * 100) : 0;
        return (
          <motion.div
            key={c.key}
            whileHover={{ y: -2 }}
            className={`rounded-xl border ${c.color} bg-gradient-to-br p-4`}
          >
            <div className="text-sm text-muted-foreground">{c.title}</div>
            <div className="mt-1 flex items-end justify-between">
              <div className="text-3xl font-bold">{count.toLocaleString()}</div>
              <div className="text-sm">{pct}%</div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
