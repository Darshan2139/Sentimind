import { DashboardLayout } from "@/components/dashboard/Layout";

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <div className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
        <h1 className="text-xl font-semibold">Settings</h1>
        <p className="text-muted-foreground mt-2 text-sm">Connect APIs (Twitter/X, Reddit, Slack), configure notifications, and security options. Ask to implement next.</p>
      </div>
    </DashboardLayout>
  );
}
