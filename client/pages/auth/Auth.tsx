import { useState } from "react";
import { useAuth } from "@/auth/context";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BackButton } from "@/components/BackButton";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [fullName, setFullName] = useState("");
  const [website, setWebsite] = useState("");
  const [industry, setIndustry] = useState("");
  const [hqLocation, setHqLocation] = useState("");
  const [keywords, setKeywords] = useState("");
  const [products, setProducts] = useState("");
  const [languages, setLanguages] = useState("");
  const [regions, setRegions] = useState("");
  const [twitter, setTwitter] = useState("");
  const [youtube, setYoutube] = useState("");
  const [reddit, setReddit] = useState("");
  const [notifyNegative, setNotifyNegative] = useState(false);
  const [reportsFrequency, setReportsFrequency] = useState("");
  const [accept, setAccept] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, registerCompany } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      mode === "register" &&
      (!accept || !fullName || !website || !industry || !companyName || !email || !password || !twitter || !reddit)
    ) {
      alert("Please fill all required fields and accept terms.");
      return;
    }
    if (mode === "register") {
      const kw = keywords.split(/[\,\n]/).map((x) => x.trim()).filter(Boolean);
      if (kw.length < 5 || kw.length > 15) {
        alert("Keywords must be between 5 and 15");
        return;
      }
    }
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        const kw = keywords.split(/[\,\n]/).map((x) => x.trim()).filter(Boolean);
        const prof = {
          brandName: companyName,
          industry,
          hqLocation,
          keywords: kw,
          products: products.split(/[\,\n]/).map((x) => x.trim()).filter(Boolean),
          regions: regions.split(/[\,\n]/).map((x) => x.trim()).filter(Boolean),
          languages: languages.split(/[\,\n]/).map((x) => x.trim()).filter(Boolean),
          socialLinks: { website, twitter, youtube, reddit },
          alertPrefs: { notifyNegativeSpikes: notifyNegative, reportsFrequency: reportsFrequency || undefined },
        } as any;
        await registerCompany(companyName, email, password, prof);
      }
      nav("/dashboard");
    } catch (e) {
      alert("Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-gradient-to-br from-background to-secondary/40">
      <div className="p-4 md:hidden">
        <BackButton fallback="/" />
      </div>
      <div className="hidden md:block relative p-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="h-full w-full rounded-3xl overflow-hidden border border-border"
        >
          <img
            src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=60"
            alt="analytics"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </div>
      <div className="px-6 md:px-10 py-10 grid place-items-center">
        <motion.form
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={onSubmit}
          className="w-full max-w-md rounded-2xl border border-border bg-card/70 backdrop-blur p-6 shadow-xl"
        >
          <h1 className="text-2xl font-bold">
            {mode === "login" ? "Sign in" : "Register Company"}
          </h1>
          {mode === "register" && (
            <>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm">Company name</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm">Full name</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required={mode === "register"}
                  />
                </div>
                <div>
                  <label className="text-sm">Company website</label>
                  <input
                    type="url"
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    required={mode === "register"}
                  />
                </div>
                <div>
                  <label className="text-sm">Industry</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    required={mode === "register"}
                  />
                </div>
                <div>
                  <label className="text-sm">Headquarters Location</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={hqLocation}
                    onChange={(e) => setHqLocation(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm">Keywords (5-15, comma-separated)</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm">Product Names (comma-separated)</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={products}
                    onChange={(e) => setProducts(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm">Regions (comma-separated)</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={regions}
                    onChange={(e) => setRegions(e.target.value)}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm">Primary languages (comma-separated)</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={languages}
                    onChange={(e) => setLanguages(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm">Twitter handle (required)</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={twitter}
                    onChange={(e) => setTwitter(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm">YouTube Channel</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={youtube}
                    onChange={(e) => setYoutube(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm">Reddit Community (required)</label>
                  <input
                    className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                    value={reddit}
                    onChange={(e) => setReddit(e.target.value)}
                    required
                  />
                </div>
                <div className="sm:col-span-2 grid sm:grid-cols-2 gap-4 items-center">
                  <label className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <input type="checkbox" checked={notifyNegative} onChange={(e) => setNotifyNegative(e.target.checked)} /> Notify for spikes in negative sentiment
                  </label>
                  <div>
                    <label className="text-sm">Report Frequency</label>
                    <select
                      className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
                      value={reportsFrequency}
                      onChange={(e) => setReportsFrequency(e.target.value)}
                    >
                      <option value="">None</option>
                      <option value="daily">Daily</option>
                      <option value="weekly">Weekly</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}
          <div className="mt-4">
            <label className="text-sm">Email</label>
            <input
              type="email"
              className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mt-4">
            <label className="text-sm">Password</label>
            <input
              type="password"
              className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {mode === "register" && (
            <label className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={accept}
                onChange={(e) => setAccept(e.target.checked)}
              />{" "}
              I agree to the Terms and Privacy Policy
            </label>
          )}
          <button
            disabled={loading}
            className="mt-6 w-full h-10 rounded-md bg-primary text-primary-foreground hover:opacity-90"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign in"
                : "Create account"}
          </button>
          <div className="mt-3 text-sm text-center text-muted-foreground">
            {mode === "login" ? (
              <span>
                New company?{" "}
                <button
                  type="button"
                  onClick={() => setMode("register")}
                  className="text-primary hover:underline"
                >
                  Create account
                </button>
              </span>
            ) : (
              <span>
                Have an account?{" "}
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="text-primary hover:underline"
                >
                  Sign in
                </button>
              </span>
            )}
          </div>
        </motion.form>
      </div>
    </div>
  );
}
