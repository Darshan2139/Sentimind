import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { useEffect, useState } from "react";
import { api } from "@/api/client";
import type { TrendsResponse } from "@shared/api";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler,
);
ChartJS.defaults.font.family = "Plus Jakarta Sans, Inter, system-ui";

export function TrendChart() {
  const [data, setData] = useState<TrendsResponse | null>(null);

  useEffect(() => {
    api.trends(60).then(setData).catch(console.error);
    const id = setInterval(
      () =>
        api
          .trends(60)
          .then(setData)
          .catch(() => {}),
      8000,
    );
    return () => clearInterval(id);
  }, []);

  const labels =
    data?.points.map((p) =>
      new Date(p.t).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    ) || [];
  const pos = data?.points.map((p) => p.positive) || [];
  const neu = data?.points.map((p) => p.neutral) || [];
  const neg = data?.points.map((p) => p.negative) || [];

  return (
    <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Sentiment Trend (Live)</h3>
      </div>
      <div className="mt-3">
        <Line
          data={{
            labels,
            datasets: [
              {
                label: "Positive",
                data: pos,
                fill: true,
                backgroundColor: "rgba(16,185,129,0.15)",
                borderColor: "rgba(16,185,129,0.8)",
                tension: 0.35,
                pointRadius: 0,
                borderWidth: 2,
              },
              {
                label: "Neutral",
                data: neu,
                fill: true,
                backgroundColor: "rgba(100,116,139,0.12)",
                borderColor: "rgba(100,116,139,0.7)",
                tension: 0.35,
                pointRadius: 0,
                borderWidth: 2,
              },
              {
                label: "Negative",
                data: neg,
                fill: true,
                backgroundColor: "rgba(244,63,94,0.12)",
                borderColor: "rgba(244,63,94,0.85)",
                tension: 0.35,
                pointRadius: 0,
                borderWidth: 2,
              },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            interaction: { intersect: false, mode: "index" as const },
            plugins: { legend: { display: true } },
            animations: {
              radius: { duration: 400 },
              tension: { duration: 600 },
            },
            scales: {
              x: { grid: { display: false } },
              y: { grid: { color: "rgba(148,163,184,0.1)" } },
            },
          }}
          height={220}
        />
      </div>
    </div>
  );
}
