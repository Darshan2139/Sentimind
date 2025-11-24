import { DashboardLayout } from "@/components/dashboard/Layout";
import { ModeToggle } from "@/components/ModeToggle";
import { useAuth } from "@/auth/context";
import { useEffect, useState } from "react";
import { api } from "@/api/client";
import { toast } from "@/hooks/use-toast";

export default function SettingsPage() {
  const { state, logout, updateUser } = useAuth();
  const [name, setName] = useState<string>(state.user?.name || "");
  const [email, setEmail] = useState<string>(state.user?.email || "");
  const [password, setPassword] = useState<string>("");

  // Brand/company profile
  const [brandName, setBrandName] = useState<string>(
    state.user?.profile?.brandName || "",
  );
  const [industry, setIndustry] = useState<string>(
    state.user?.profile?.industry || "",
  );
  const [hqLocation, setHqLocation] = useState<string>(
    state.user?.profile?.hqLocation || "",
  );
  const [keywordsStr, setKeywordsStr] = useState<string>(
    (state.user?.profile?.keywords || []).join(", "),
  );
  const [productsStr, setProductsStr] = useState<string>(
    (state.user?.profile?.products || []).join(", "),
  );
  const [regionsStr, setRegionsStr] = useState<string>(
    (state.user?.profile?.regions || []).join(", "),
  );
  const [languagesStr, setLanguagesStr] = useState<string>(
    (state.user?.profile?.languages || []).join(", "),
  );
  const [website, setWebsite] = useState<string>(
    state.user?.profile?.socialLinks?.website || "",
  );
  const [twitter, setTwitter] = useState<string>(
    state.user?.profile?.socialLinks?.twitter || "",
  );
  const [youtube, setYoutube] = useState<string>(
    state.user?.profile?.socialLinks?.youtube || "",
  );
  const [reddit, setReddit] = useState<string>(
    state.user?.profile?.socialLinks?.reddit || "",
  );
  const [notifyNegative, setNotifyNegative] = useState<boolean>(
    !!state.user?.profile?.alertPrefs?.notifyNegativeSpikes,
  );
  const [reportsFrequency, setReportsFrequency] = useState<
    "daily" | "weekly" | "" | any
  >(state.user?.profile?.alertPrefs?.reportsFrequency || "");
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

  const saveAccount = async () => {
    try {
      const res = await api.profile.update({
        name,
        email,
        password: password || undefined,
      });
      updateUser({ name: res.account.name, email: res.account.email });
      setPassword("");
      toast({ title: "Account saved" });
    } catch (e: any) {
      toast({ title: "Failed to save account", variant: "destructive" as any });
    }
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

  useEffect(() => {
    // Load latest profile
    (async () => {
      try {
        const res = await api.profile.get();
        if (res.profile) {
          setBrandName(res.profile.brandName || "");
          setIndustry(res.profile.industry || "");
          setHqLocation(res.profile.hqLocation || "");
          setKeywordsStr((res.profile.keywords || []).join(", "));
          setProductsStr((res.profile.products || []).join(", "));
          setRegionsStr((res.profile.regions || []).join(", "));
          setLanguagesStr((res.profile.languages || []).join(", "));
          setWebsite(res.profile.socialLinks?.website || "");
          setTwitter(res.profile.socialLinks?.twitter || "");
          setYoutube(res.profile.socialLinks?.youtube || "");
          setReddit(res.profile.socialLinks?.reddit || "");
          setNotifyNegative(!!res.profile.alertPrefs?.notifyNegativeSpikes);
          setReportsFrequency(
            (res.profile.alertPrefs?.reportsFrequency as any) || "",
          );
        }
      } catch {}
    })();
  }, []);

  const saveProfile = async () => {
    const parseList = (s: string) =>
      s
        .split(/[,\n]/)
        .map((x) => x.trim())
        .filter(Boolean);
    const payload = {
      profile: {
        brandName,
        industry,
        hqLocation,
        keywords: parseList(keywordsStr),
        products: parseList(productsStr),
        regions: parseList(regionsStr),
        languages: parseList(languagesStr),
        socialLinks: {
          website: website || undefined,
          twitter,
          youtube: youtube || undefined,
          reddit,
        },
        alertPrefs: {
          notifyNegativeSpikes: notifyNegative,
          reportsFrequency: reportsFrequency || undefined,
        },
      },
    };
    try {
      const res = await api.profile.update(payload as any);
      updateUser({ profile: res.profile });
      toast({ title: "Profile saved" });
    } catch (e: any) {
      toast({
        title: "Failed to save profile",
        description: "Ensure 5–15 keywords and Twitter/Reddit are provided.",
        variant: "destructive" as any,
      });
    }
  };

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
          <div className="mt-3 grid sm:grid-cols-3 gap-3">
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
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">New password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank to keep current"
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={saveAccount}
              className="mt-4 px-3 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90"
            >
              Save Account
            </button>
            <button
              onClick={logout}
              className="mt-4 px-3 py-2 rounded-md border hover:bg-muted/60"
            >
              Logout
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card/60 backdrop-blur p-6">
          <h2 className="font-semibold">Brand / Company Profile</h2>
          <div className="mt-3 grid sm:grid-cols-3 gap-3">
            <div>
              <label className="text-sm">Brand Name</label>
              <input
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">Industry Type</label>
              <input
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">Headquarters Location</label>
              <input
                value={hqLocation}
                onChange={(e) => setHqLocation(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="text-sm">
                Keywords (5-15, comma-separated)
              </label>
              <input
                value={keywordsStr}
                onChange={(e) => setKeywordsStr(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="text-sm">Product Names (comma-separated)</label>
              <input
                value={productsStr}
                onChange={(e) => setProductsStr(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">Website URL</label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">Twitter handle (required)</label>
              <input
                value={twitter}
                onChange={(e) => setTwitter(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">YouTube Channel</label>
              <input
                value={youtube}
                onChange={(e) => setYoutube(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">Reddit Community (required)</label>
              <input
                value={reddit}
                onChange={(e) => setReddit(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">
                Primary Languages (comma-separated)
              </label>
              <input
                value={languagesStr}
                onChange={(e) => setLanguagesStr(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div>
              <label className="text-sm">Regions (comma-separated)</label>
              <input
                value={regionsStr}
                onChange={(e) => setRegionsStr(e.target.value)}
                className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
              />
            </div>
            <div className="sm:col-span-3 grid sm:grid-cols-3 gap-3 items-center">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={notifyNegative}
                  onChange={(e) => setNotifyNegative(e.target.checked)}
                />{" "}
                Notify spikes in negative sentiment
              </label>
              <div>
                <label className="text-sm">Report Frequency</label>
                <select
                  value={reportsFrequency}
                  onChange={(e) => setReportsFrequency(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-border bg-white/60 px-3"
                >
                  <option value="">None</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>
            </div>
          </div>
          <button
            onClick={saveProfile}
            className="mt-4 px-3 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90"
          >
            Save Profile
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
