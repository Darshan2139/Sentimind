import { DashboardLayout } from "@/components/dashboard/Layout";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { PlatformsChart } from "@/components/dashboard/PlatformsChart";

export default function TrendsPage() {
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
          <h1 className="text-xl font-semibold">Historical Trends</h1>
          <p className="text-muted-foreground mt-2 text-sm">
            Mentions over time and platform comparison.
          </p>
        </div>
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrendChart />
          </div>
          <div>
            <PlatformsChart />
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
