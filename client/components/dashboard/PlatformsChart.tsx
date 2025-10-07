import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { useEffect, useState } from "react";
import { api } from "@/api/client";
import type { PlatformsResponse } from "@shared/api";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);
ChartJS.defaults.font.family = "Plus Jakarta Sans, Inter, system-ui";

export function PlatformsChart() {
  const [data, setData] = useState<PlatformsResponse | null>(null);

  useEffect(() => {
    api.platforms().then(setData).catch(console.error);
    const id = setInterval(
      () =>
        api
          .platforms()
          .then(setData)
          .catch(() => {}),
      10000,
    );
    return () => clearInterval(id);
  }, []);

  const labels = data?.items.map((i) => i.platform) || [];
  const values = data?.items.map((i) => i.count) || [];

  return (
    <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Top Platforms</h3>
      </div>
      <div className="mt-3">
        <Bar
          data={{
            labels,
            datasets: [
              {
                label: "Mentions",
                data: values,
                backgroundColor: [
                  "rgba(59,130,246,0.6)",
                  "rgba(234,88,12,0.6)",
                  "rgba(236,72,153,0.6)",
                  "rgba(37,99,235,0.6)",
                  "rgba(2,132,199,0.6)",
                  "rgba(34,197,94,0.6)",
                  "rgba(217,119,6,0.6)",
                ],
              },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            animation: { duration: 700 },
            scales: {
              x: { grid: { display: false } },
              y: { grid: { color: "rgba(148,163,184,0.1)" } },
            },
          }}
          height={200}
        />
      </div>
    </div>
  );
}
