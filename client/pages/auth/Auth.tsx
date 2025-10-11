import { useState } from "react";
import { useAuth } from "@/auth/context";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BackButton } from "@/components/BackButton";
import { toast } from "@/hooks/use-toast";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [fullName, setFullName] = useState("");
  const [website, setWebsite] = useState("");
  const [industry, setIndustry] = useState("");
  const [hqLocation, setHqLocation] = useState("");
  const [keywordsList, setKeywordsList] = useState<string[]>([]);
  const [keywordInput, setKeywordInput] = useState("");
  const [productsList, setProductsList] = useState<string[]>([]);
  const [productInput, setProductInput] = useState("");
  const [languagesList, setLanguagesList] = useState<string[]>([]);
  const [languageInput, setLanguageInput] = useState("");
  const [regionsList, setRegionsList] = useState<string[]>([]);
  const [regionInput, setRegionInput] = useState("");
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
      (!accept ||
        !fullName ||
        !website ||
        !industry ||
        !companyName ||
        !email ||
        !password ||
        !twitter ||
        !reddit)
    ) {
      toast({
        title: "Missing required fields",
        description: "Fill all required fields and accept terms.",
      });
      return;
    }
    if (mode === "register") {
      const kw = keywordsList;
      if (kw.length < 5 || kw.length > 15) {
        toast({
          title: "Invalid keywords count",
          description: "Add between 5 and 15 keywords.",
          variant: "destructive" as any,
        });
        return;
      }
    }
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
        toast({ title: "Signed in", description: "Welcome back" });
      } else {
        const kw = keywordsList;
        const prof = {
          brandName: companyName,
          industry,
          hqLocation,
          keywords: kw,
          products: productsList,
          regions: regionsList,
          languages: languagesList,
          socialLinks: { website, twitter, youtube, reddit },
          alertPrefs: {
            notifyNegativeSpikes: notifyNegative,
            reportsFrequency: reportsFrequency || undefined,
          },
        } as any;
        await registerCompany(companyName, email, password, prof);
        toast({
          title: "Account created",
          description: "Welcome to Sentimind",
        });
      }
      nav("/dashboard");
    } catch (e: any) {
      toast({
        title: "Authentication failed",
        description: "Check details and try again.",
        variant: "destructive" as any,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/40">
      <header className="sticky top-0 z-10 h-14 border-b border-border bg-background/60 backdrop-blur">
        <div className="mx-auto max-w-3xl h-full px-4 flex items-center gap-3">
          <BackButton fallback="/" />
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-primary/10 grid place-items-center text-primary font-extrabold">
              S
            </div>
            <span className="text-lg font-semibold tracking-tight">
              Sentimind
            </span>
          </div>
        </div>
      </header>
      <div className="px-4 py-8 grid place-items-center">
        <motion.form
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={onSubmit}
          className="w-full max-w-3xl rounded-2xl border border-border bg-card/70 backdrop-blur p-6 shadow-xl"
        >
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">
              {mode === "login" ? "Sign in" : "Register Company"}
            </h1>
            <div className="text-xs text-muted-foreground">
              Secure access to your brand dashboard
            </div>
          </div>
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
                  <label className="text-sm">
                    Keywords (5-15). Type and press Enter to add
                  </label>
                  <div className="mt-1 w-full rounded-md border border-border bg-white/60 px-2 py-1">
                    <div className="flex flex-wrap gap-1">
                      {keywordsList.map((k) => (
                        <span
                          key={k}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary/10 text-primary text-xs"
                        >
                          {k}
                          <button
                            type="button"
                            onClick={() =>
                              setKeywordsList((arr) =>
                                arr.filter((x) => x !== k),
                              )
                            }
                            className="text-primary/80 hover:text-primary"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <input
                        className="flex-1 min-w-[140px] h-8 bg-transparent outline-none px-2"
                        value={keywordInput}
                        onChange={(e) => setKeywordInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === ",") {
                            e.preventDefault();
                            const v = keywordInput.trim();
                            if (!v) return;
                            if (
                              !keywordsList.includes(v) &&
                              keywordsList.length < 15
                            ) {
                              setKeywordsList((arr) => [...arr, v]);
                            }
                            setKeywordInput("");
                          } else if (
                            e.key === "Backspace" &&
                            !keywordInput &&
                            keywordsList.length
                          ) {
                            setKeywordsList((arr) => arr.slice(0, -1));
                          }
                        }}
                        placeholder="Add keyword and press Enter"
                      />
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {keywordsList.length} added
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm">
                    Product Names. Type and press Enter to add
                  </label>
                  <div className="mt-1 w-full rounded-md border border-border bg-white/60 px-2 py-1">
                    <div className="flex flex-wrap gap-1">
                      {productsList.map((p) => (
                        <span
                          key={p}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary/10 text-primary text-xs"
                        >
                          {p}
                          <button
                            type="button"
                            onClick={() =>
                              setProductsList((arr) =>
                                arr.filter((x) => x !== p),
                              )
                            }
                            className="text-primary/80 hover:text-primary"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <input
                        className="flex-1 min-w-[140px] h-8 bg-transparent outline-none px-2"
                        value={productInput}
                        onChange={(e) => setProductInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === ",") {
                            e.preventDefault();
                            const v = productInput.trim();
                            if (!v) return;
                            if (!productsList.includes(v))
                              setProductsList((arr) => [...arr, v]);
                            setProductInput("");
                          } else if (
                            e.key === "Backspace" &&
                            !productInput &&
                            productsList.length
                          ) {
                            setProductsList((arr) => arr.slice(0, -1));
                          }
                        }}
                        placeholder="Add product and press Enter"
                      />
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {productsList.length} added
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm">
                    Regions. Type and press Enter to add
                  </label>
                  <div className="mt-1 w-full rounded-md border border-border bg-white/60 px-2 py-1">
                    <div className="flex flex-wrap gap-1">
                      {regionsList.map((r) => (
                        <span
                          key={r}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary/10 text-primary text-xs"
                        >
                          {r}
                          <button
                            type="button"
                            onClick={() =>
                              setRegionsList((arr) =>
                                arr.filter((x) => x !== r),
                              )
                            }
                            className="text-primary/80 hover:text-primary"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <input
                        className="flex-1 min-w-[140px] h-8 bg-transparent outline-none px-2"
                        value={regionInput}
                        onChange={(e) => setRegionInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === ",") {
                            e.preventDefault();
                            const v = regionInput.trim();
                            if (!v) return;
                            if (!regionsList.includes(v))
                              setRegionsList((arr) => [...arr, v]);
                            setRegionInput("");
                          } else if (
                            e.key === "Backspace" &&
                            !regionInput &&
                            regionsList.length
                          ) {
                            setRegionsList((arr) => arr.slice(0, -1));
                          }
                        }}
                        placeholder="Add region and press Enter"
                      />
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {regionsList.length} added
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <label className="text-sm">
                    Primary languages. Type and press Enter to add
                  </label>
                  <div className="mt-1 w-full rounded-md border border-border bg-white/60 px-2 py-1">
                    <div className="flex flex-wrap gap-1">
                      {languagesList.map((l) => (
                        <span
                          key={l}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary/10 text-primary text-xs"
                        >
                          {l}
                          <button
                            type="button"
                            onClick={() =>
                              setLanguagesList((arr) =>
                                arr.filter((x) => x !== l),
                              )
                            }
                            className="text-primary/80 hover:text-primary"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <input
                        className="flex-1 min-w-[140px] h-8 bg-transparent outline-none px-2"
                        value={languageInput}
                        onChange={(e) => setLanguageInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === ",") {
                            e.preventDefault();
                            const v = languageInput.trim();
                            if (!v) return;
                            if (!languagesList.includes(v))
                              setLanguagesList((arr) => [...arr, v]);
                            setLanguageInput("");
                          } else if (
                            e.key === "Backspace" &&
                            !languageInput &&
                            languagesList.length
                          ) {
                            setLanguagesList((arr) => arr.slice(0, -1));
                          }
                        }}
                        placeholder="Add language and press Enter"
                      />
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {languagesList.length} added
                  </div>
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
                    <input
                      type="checkbox"
                      checked={notifyNegative}
                      onChange={(e) => setNotifyNegative(e.target.checked)}
                    />{" "}
                    Notify for spikes in negative sentiment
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
