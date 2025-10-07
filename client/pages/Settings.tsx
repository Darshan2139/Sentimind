import { DashboardLayout } from "@/components/dashboard/Layout";
import { ModeToggle } from "@/components/ModeToggle";
import { useAuth } from "@/auth/context";
import { useEffect, useState } from "react";

export default function SettingsPage() {
  const { state, logout, updateUser } = useAuth();
  const [name, setName] = useState<string>(state.user?.name || "");
  const [email, setEmail] = useState<string>(state.user?.email || "");
  const [compact, setCompact] = useState<boolean>(
    () => localStorage.getItem("prefs.compact") === "1",
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    () => localStorage.getItem("prefs.reducedMotion") === "1",
  );
  const [keywords, setKeywords] = useState<string>(
    () => localStorage.getItem("prefs.keywords") || "",
  );
  const [slackWebhook, setSlackWebhook] = useState<string>(
    () => localStorage.getItem("prefs.slackWebhook") || "",
  );
  const [emailAlerts, setEmailAlerts] = useState<boolean>(
    () => localStorage.getItem("prefs.emailAlerts") === "1",
  );

  useEffect(() => {
    localStorage.setItem("prefs.compact", compact ? "1" : "0");
    document.documentElement.classList.toggle("compact", compact);
  }, [compact]);

  useEffect(() => {
    localStorage.setItem("prefs.reducedMotion", reducedMotion ? "1" : "0");
    document.documentElement.style.setProperty(
      "--motion",
      reducedMotion ? "0" : "1",
    );
  }, [reducedMotion]);

  const saveAccount = () => {
    const user = { ...(state.user || {}), name, email };
    updateUser(user);
    alert("Saved");
  };

  useEffect(() => {
    localStorage.setItem("prefs.keywords", keywords);
  }, [keywords]);

  useEffect(() => {
    localStorage.setItem("prefs.slackWebhook", slackWebhook);
  }, [slackWebhook]);

  useEffect(() => {
    localStorage.setItem("prefs.emailAlerts", emailAlerts ? "1" : "0");
  }, [emailAlerts]);

  return (
    <DashboardLayout>
      <div className="grid gap-6">
        <section className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h1 className="text-xl font-semibold">Appearance</h1>
          <p className="text-sm text-muted-foreground">
            Toggle theme and density.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <ModeToggle />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={compact}
                onChange={(e) => setCompact(e.target.checked)}
              />{" "}
              Compact layout
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={(e) => setReducedMotion(e.target.checked)}
              />{" "}
              Reduced motion
            </label>
          </div>
        </section>

        <div>
          <a
            href="/dashboard"
            className="inline-block mb-2 px-3 py-2 rounded-md border hover:bg-muted/60"
          >
            Go to Dashboard
          </a>
        </div>

        <section className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h2 className="font-semibold">Account</h2>
          <div className="mt-3 grid sm:grid-cols-2 gap-3">
            <div>
              <label className="text-sm">Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
          </div>
          <button
            onClick={saveAccount}
            className="mt-4 px-3 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90"
          >
            Save
          </button>
          <button
            onClick={logout}
            className="mt-4 ml-2 px-3 py-2 rounded-md border hover:bg-muted/60"
          >
            Logout
          </button>
        </section>

        <section className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h2 className="font-semibold">Monitoring</h2>
          <p className="text-sm text-muted-foreground">
            Comma-separated keywords for default tracking.
          </p>
          <input
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="iphone 17, battery, overheating"
            className="mt-3 h-10 w-full rounded-md border border-border bg-white/60 px-3"
          />
        </section>

        <section className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h2 className="font-semibold">Notifications</h2>
          <div className="mt-3 grid sm:grid-cols-2 gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={emailAlerts}
                onChange={(e) => setEmailAlerts(e.target.checked)}
              />{" "}
              Email alerts
            </label>
            <div>
              <label className="text-sm">Slack webhook URL</label>
              <input
                value={slackWebhook}
                onChange={(e) => setSlackWebhook(e.target.value)}
                placeholder="https://hooks.slack.com/services/..."
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Slack/email delivery requires connecting Zapier or Slack later.
          </p>
        </section>
      </div>
    </DashboardLayout>
  );
}
