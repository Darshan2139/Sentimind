import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-white">
      <header className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary/10 grid place-items-center text-primary font-extrabold">S</div>
          <span className="text-lg font-semibold">Sentimind</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#features" className="hover:text-primary transition-colors">Features</a>
          <a href="#how" className="hover:text-primary transition-colors">How it works</a>
          <a href="#pricing" className="hover:text-primary transition-colors">Pricing</a>
          <Link to="/auth" className="px-3 py-1.5 rounded-md border hover:bg-muted/60">Sign in</Link>
          <Link to="/auth" className="px-4 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90">Get started</Link>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-[1200px] mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">Real-Time Social Sentiment Tracker for Brand Reputation</h1>
              <p className="mt-4 text-muted-foreground text-lg">Monitor live opinions from Twitter, Reddit, Instagram, and reviews. Detect spikes, explore trends, and export beautiful reports.</p>
              <div className="mt-6 flex items-center gap-3">
                <Link to="/dashboard" className="px-5 py-3 rounded-md bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/20">Open Dashboard</Link>
                <a href="#features" className="px-5 py-3 rounded-md border hover:bg-muted/60">Learn more</a>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
                <span>Live updates</span>
                <span>AI-powered sentiment</span>
                <span>Exports (CSV)</span>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
              <img src="/placeholder.svg" alt="dashboard" className="rounded-xl border border-border shadow-2xl" />
              <div className="absolute -z-10 inset-0 blur-3xl bg-gradient-to-tr from-primary/30 to-accent/30 rounded-full" />
            </motion.div>
          </motion.div>
        </section>

        <section id="features" className="bg-secondary/40 py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="text-2xl font-bold">Why Sentimind?</h2>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => (
                <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-xl border border-border bg-white p-5 hover:shadow-xl transition-shadow">
                  <div className="text-3xl">{f.icon}</div>
                  <h3 className="mt-3 font-semibold">{f.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="py-16">
          <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="rounded-xl border border-border p-6 bg-card/60">
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground grid place-items-center font-bold">{i + 1}</div>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="pricing" className="py-12 bg-secondary/40">
          <div className="max-w-[1000px] mx-auto px-6 grid md:grid-cols-3 gap-6">
            {plans.map((p) => (
              <motion.div key={p.name} whileHover={{ y: -4 }} className="rounded-xl border border-border bg-white p-6">
                <div className="text-sm text-muted-foreground">{p.name}</div>
                <div className="text-3xl font-extrabold mt-1">{p.price}</div>
                <ul className="mt-4 space-y-2 text-sm">
                  {p.features.map((x) => (
                    <li key={x} className="flex items-center gap-2"><span>✔</span>{x}</li>
                  ))}
                </ul>
                <Link to="/auth" className="mt-6 inline-block w-full text-center px-4 py-2 rounded-md bg-primary text-primary-foreground hover:opacity-90">Start</Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="py-10 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Sentimind. All rights reserved.</footer>
    </div>
  );
}

const features = [
  { icon: "⚡", title: "Live Updates", desc: "Real-time mentions via WebSockets with instant charts and feed." },
  { icon: "🤖", title: "AI Sentiment", desc: "Accurate sentiment scoring and topic extraction." },
  { icon: "📈", title: "Trends & Keywords", desc: "Track spikes, trending hashtags, and growth." },
  { icon: "🔔", title: "Smart Alerts", desc: "Threshold, spikes, and keyword growth notifications." },
  { icon: "📊", title: "Exportable Reports", desc: "Generate CSV today; PDF/PPTX on request." },
  { icon: "🔐", title: "RBAC", desc: "Company owners and assigned team members with secure access." },
];

const steps = [
  { title: "Create Company Account", desc: "Register your brand and set monitored keywords." },
  { title: "Invite Team Members", desc: "Assign members with auto-generated credentials." },
  { title: "Monitor & Act", desc: "Use dashboard, alerts, and exports to stay ahead." },
];

const plans = [
  { name: "Starter", price: "$0", features: ["Live dashboard", "CSV export", "Up to 2 team members"] },
  { name: "Pro", price: "$49/mo", features: ["Alerts", "Unlimited searches", "Up to 10 team members"] },
  { name: "Enterprise", price: "Custom", features: ["SAML/SSO", "Analytics API", "Dedicated support"] },
];
