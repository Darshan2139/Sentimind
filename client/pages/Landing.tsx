import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  Brain,
  TrendingUp,
  Bell,
  BarChart3,
  Shield,
} from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-white dark:to-background">
      <header className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary/10 grid place-items-center text-primary font-extrabold">
            S
          </div>
          <span className="text-lg font-semibold">Sentimind</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#features" className="hover:text-primary transition-colors">
            Features
          </a>
          <a href="#how" className="hover:text-primary transition-colors">
            How it works
          </a>
          <Link
            to="/auth"
            className="px-3 py-1.5 rounded-md border hover:bg-muted/60"
          >
            Sign in
          </Link>
          <Link
            to="/auth"
            className="px-4 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90"
          >
            Get started
          </Link>
          <ModeToggle />
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full blur-3xl bg-primary/20"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full blur-3xl bg-accent/20"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{
              repeat: Infinity,
              duration: 14,
              ease: "easeInOut",
              delay: 0.5,
            }}
          />
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-[1200px] mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                Real-Time Social Sentiment Tracker for Brand Reputation
              </h1>
              <p className="mt-4 text-muted-foreground text-lg">
                Monitor live opinions from Twitter, Reddit, Instagram, and
                reviews. Detect spikes, explore trends, and export beautiful
                reports.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/dashboard"
                    className="px-5 py-3 rounded-md bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/20 transition-transform"
                  >
                    Open Dashboard
                  </Link>
                </motion.div>
                <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
                  <a
                    href="#features"
                    className="px-5 py-3 rounded-md border hover:bg-muted/60 transition-transform"
                  >
                    Learn more
                  </a>
                </motion.div>
              </div>
              <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
                <span>Live updates</span>
                <span>AI-powered sentiment</span>
                <span>Exports (CSV)</span>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.02, rotate: 0.2 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=1200&q=60"
                  alt="dashboard"
                  className="rounded-xl border border-border shadow-2xl"
                />
              </motion.div>
              <div className="absolute -z-10 inset-0 blur-3xl bg-gradient-to-tr from-primary/30 to-accent/30 rounded-full" />
            </motion.div>
          </motion.div>
        </section>

        <section id="features" className="bg-secondary/40 py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="text-2xl font-bold">Why Sentimind?</h2>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="rounded-xl border border-border bg-white dark:bg-card p-5 hover:shadow-xl transition-all ring-0 hover:ring-1 hover:ring-primary/20"
                >
                  <div className="h-10 w-10 grid place-items-center rounded-md bg-primary/10 text-primary">
                    {f.icon}
                  </div>
                  <h3 className="mt-3 font-semibold">{f.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="use-cases" className="py-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="text-2xl font-bold">Use cases</h2>
            <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {useCases.map((u) => (
                <div
                  key={u.title}
                  className="rounded-xl border border-border p-5 bg-white dark:bg-card"
                >
                  <h3 className="font-semibold">{u.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{u.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="py-16">
          <div className="max-w-[1200px] mx-auto px-6 grid md:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-border p-6 bg-card/60"
              >
                <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground grid place-items-center font-bold">
                  {i + 1}
                </div>
                <h3 className="mt-3 font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <section id="testimonials" className="py-16 bg-secondary/40">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-2xl font-bold">What teams say</h2>
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-xl border border-border bg-white dark:bg-card p-5"
              >
                <p className="text-sm">“{t.quote}”</p>
                <div className="mt-3 text-sm text-muted-foreground">
                  — {t.name}, {t.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-10 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Sentimind. All rights reserved.
      </footer>
    </div>
  );
}

const features = [
  {
    icon: <Activity className="h-5 w-5" />,
    title: "Live Updates",
    desc: "Real-time mentions via WebSockets with instant charts and feed.",
  },
  {
    icon: <Brain className="h-5 w-5" />,
    title: "AI Sentiment",
    desc: "Accurate sentiment scoring and topic extraction.",
  },
  {
    icon: <TrendingUp className="h-5 w-5" />,
    title: "Trends & Keywords",
    desc: "Track spikes, trending hashtags, and growth.",
  },
  {
    icon: <Bell className="h-5 w-5" />,
    title: "Smart Alerts",
    desc: "Threshold, spikes, and keyword growth notifications.",
  },
  {
    icon: <BarChart3 className="h-5 w-5" />,
    title: "Exportable Reports",
    desc: "Generate CSV reports.",
  },
  {
    icon: <Shield className="h-5 w-5" />,
    title: "RBAC",
    desc: "Company owners and assigned team members with secure access.",
  },
];

const steps = [
  {
    title: "Create Company Account",
    desc: "Register your brand and set monitored keywords.",
  },
  {
    title: "Invite Team Members",
    desc: "Assign members with auto-generated credentials.",
  },
  {
    title: "Monitor & Act",
    desc: "Use dashboard, alerts, and exports to stay ahead.",
  },
];

const useCases = [
  {
    title: "Brand monitoring",
    desc: "Track sentiment and volume for your brand, products, and competitors.",
  },
  {
    title: "Crisis management",
    desc: "Detect spikes in negative sentiment and coordinate fast responses.",
  },
  {
    title: "Product feedback",
    desc: "Spot trending issues (battery, shipping, app crashes) in real-time.",
  },
  {
    title: "Campaign tracking",
    desc: "Measure hashtag performance and audience reaction across platforms.",
  },
  {
    title: "Support triage",
    desc: "Find and prioritize customers needing help on social channels.",
  },
  {
    title: "Market research",
    desc: "Discover emerging topics and keywords across communities.",
  },
];

const testimonials = [
  {
    name: "Alex Chen",
    role: "Marketing Lead",
    quote: "We caught issues before they blew up and saved a launch.",
  },
  {
    name: "Priya Patel",
    role: "CX Manager",
    quote: "The live feed and alerts help our team act within minutes.",
  },
  {
    name: "Sam Johnson",
    role: "Product Ops",
    quote: "Trends + keywords made sprint planning much smarter.",
  },
];
