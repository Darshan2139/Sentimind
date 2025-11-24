import { DashboardLayout } from "@/components/dashboard/Layout";

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="flex items-center justify-between">
        <a
          href="/dashboard"
          className="inline-block px-3 py-2 rounded-md border hover:bg-muted/60"
        >
          Go to Dashboard
        </a>
      </div>
      <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-6 mt-2">
        <h1 className="text-xl font-semibold">Reports</h1>
        <p className="text-muted-foreground mt-2 text-sm">
          Generate and browse historical reports. Export CSV today; PDF/PPTX can
          be added on request.
        </p>
      </div>
    </DashboardLayout>
  );
}
