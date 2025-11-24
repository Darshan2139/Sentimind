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
import type { LanguagesResponse } from "@shared/api";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);
ChartJS.defaults.font.family = "Plus Jakarta Sans, Inter, system-ui";

export function LanguagesChart() {
  const [data, setData] = useState<LanguagesResponse | null>(null);

  useEffect(() => {
    api
      .languages()
      .then(setData)
      .catch(() => {});
    const id = setInterval(
      () =>
        api
          .languages()
          .then(setData)
          .catch(() => {}),
      10000,
    );
    return () => clearInterval(id);
  }, []);

  const labels = data?.items.map((i) => i.language) || [];
  const values = data?.items.map((i) => i.count) || [];

  return (
    <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Posts by Language</h3>
      </div>
      <div className="mt-3">
        <Bar
          data={{
            labels,
            datasets: [
              {
                label: "Mentions",
                data: values,
                backgroundColor: "rgba(99,102,241,0.6)",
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
          height={220}
        />
      </div>
    </div>
  );
}
