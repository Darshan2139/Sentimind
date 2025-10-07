import { useState } from "react";
import { useAuth } from "@/auth/context";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, registerCompany } = useAuth();
  const nav = useNavigate();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        await login(email, password);
      } else {
        await registerCompany(companyName, email, password);
      }
      nav("/dashboard");
    } catch (e) {
      alert("Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-br from-background to-secondary/50 px-4">
      <motion.form initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onSubmit={onSubmit} className="w-full max-w-md rounded-2xl border border-border bg-card/70 backdrop-blur p-6">
        <h1 className="text-2xl font-bold">{mode === "login" ? "Sign in" : "Register Company"}</h1>
        {mode === "register" && (
          <div className="mt-4">
            <label className="text-sm">Company name</label>
            <input className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3" value={companyName} onChange={(e) => setCompanyName(e.target.value)} required />
          </div>
        )}
        <div className="mt-4">
          <label className="text-sm">Email</label>
          <input type="email" className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="mt-4">
          <label className="text-sm">Password</label>
          <input type="password" className="mt-1 w-full h-10 rounded-md border border-border bg-white/60 px-3" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button disabled={loading} className="mt-6 w-full h-10 rounded-md bg-primary text-primary-foreground hover:opacity-90">{loading ? "Please wait..." : mode === "login" ? "Sign in" : "Create account"}</button>
        <div className="mt-3 text-sm text-center text-muted-foreground">
          {mode === "login" ? (
            <span>
              New company? <button type="button" onClick={() => setMode("register")} className="text-primary hover:underline">Create account</button>
            </span>
          ) : (
            <span>
              Have an account? <button type="button" onClick={() => setMode("login")} className="text-primary hover:underline">Sign in</button>
            </span>
          )}
        </div>
      </motion.form>
    </div>
  );
}
