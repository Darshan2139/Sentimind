import { DashboardLayout } from "@/components/dashboard/Layout";
import { useEffect, useState } from "react";
import { api } from "@/api/client";

interface AlertRule {
  id: string;
  name: string;
  type: "negative_threshold" | "spike" | "keyword";
  value: number | string;
}

export default function AlertsPage() {
  const [rules, setRules] = useState<AlertRule[]>(() =>
    JSON.parse(localStorage.getItem("alerts.rules") || "[]"),
  );
  const [name, setName] = useState("");
  const [type, setType] = useState<AlertRule["type"]>("negative_threshold");
  const [value, setValue] = useState<string>("50");

  useEffect(() => {
    localStorage.setItem("alerts.rules", JSON.stringify(rules));
  }, [rules]);

  const add = () => {
    setRules((rs) => [
      {
        id: `${Date.now()}`,
        name,
        type,
        value: type === "keyword" ? value : (Number(value) as any),
      },
      ...rs,
    ]);
    setName("");
    setValue("50");
  };
  const remove = (id: string) =>
    setRules((rs) => rs.filter((r) => r.id !== id));

  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <div className="flex items-center justify-between">
          <a
            href="/dashboard"
            className="inline-block px-3 py-2 rounded-md border hover:bg-muted/60"
          >
            Go to Dashboard
          </a>
        </div>
        <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h1 className="text-xl font-semibold">Alerts</h1>
          <div className="grid sm:grid-cols-4 gap-3 mt-4">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Search name (e.g., iPhone 17)"
              className="h-10 rounded-md border border-border bg-white/60 px-3 col-span-2"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="h-10 rounded-md border border-border bg-white/60 px-3"
            >
              <option value="negative_threshold">Negative &gt; %</option>
              <option value="spike">Spike &gt; baseline %</option>
              <option value="keyword">Keyword trend</option>
            </select>
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={type === "keyword" ? "keyword" : "%"}
              className="h-10 rounded-md border border-border bg-white/60 px-3"
            />
          </div>
          <button
            onClick={add}
            className="mt-3 px-3 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90"
          >
            Create alert
          </button>
        </div>

        <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h2 className="font-semibold">Active Alerts</h2>
          <div className="mt-3 divide-y divide-border">
            {rules.map((r) => (
              <div key={r.id} className="py-3 flex items-center gap-3">
                <div className="font-medium">{r.name}</div>
                <div className="text-sm text-muted-foreground">
                  {r.type} → {String(r.value)}
                </div>
                <button
                  onClick={() => remove(r.id)}
                  className="ml-auto px-2 py-1 rounded-md border border-rose-300 text-rose-600 hover:bg-rose-50"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h1 className="text-xl font-semibold">Reports</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Download CSV now. PDF/PPTX can be added next.
          </p>
          <button
            onClick={() => api.exportCSV()}
            className="mt-3 px-3 py-2 rounded-md border hover:bg-muted/60"
          >
            Export CSV
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
