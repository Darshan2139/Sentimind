import { ReactNode, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Home, Search, Bell, TrendingUp, Users, Settings } from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";
import { BackButton } from "@/components/BackButton";

const navItems = [
  { to: "/", label: "Overview", icon: <Home className="h-4 w-4" /> },
  { to: "/search", label: "Search & Monitor", icon: <Search className="h-4 w-4" /> },
  { to: "/alerts", label: "Alerts & Reports", icon: <Bell className="h-4 w-4" /> },
  { to: "/trends", label: "Historical Trends", icon: <TrendingUp className="h-4 w-4" /> },
  { to: "/account", label: "Account / Team", icon: <Users className="h-4 w-4" /> },
  { to: "/settings", label: "Settings", icon: <Settings className="h-4 w-4" /> },
];

export function DashboardLayout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/40 text-foreground">
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-background/70 bg-background/60 border-b border-border">
        <div className="max-w-[1400px] mx-auto px-4 h-16 flex items-center gap-4">
          <BackButton />
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-primary/10 grid place-items-center text-primary font-extrabold">S</div>
            <span className="text-xl font-bold tracking-tight">Sentimind</span>
          </div>
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                placeholder="Search brands, products, hashtags..."
                className="w-full h-10 rounded-md bg-muted/50 border border-border pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40"
              />
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-4 ml-6">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} className={cn("text-sm hover:text-primary", pathname === item.to ? "text-primary" : "text-muted-foreground")}>{item.label}</Link>
            ))}
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <button className="relative h-9 w-9 grid place-items-center rounded-md hover:bg-muted/60 border border-border">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-4 w-4 text-[10px] grid place-items-center rounded-full bg-primary text-primary-foreground">3</span>
            </button>
            <ModeToggle />
            <Link to="/auth" className="hidden sm:block px-3 py-1.5 rounded-md border hover:bg-muted/60">Sign in</Link>
            <Link to="/dashboard" className="hidden sm:block px-3 py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90">Dashboard</Link>
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-primary/20 to-accent/40 border border-border" />
          </div>
        </div>
      </header>
      <div className="max-w-[1400px] mx-auto px-4 grid grid-cols-12 gap-6 py-6">
        <aside className="hidden md:block col-span-3 xl:col-span-2">
          <nav className="sticky top-20 bg-card/60 backdrop-blur rounded-xl border border-border p-2">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-muted/70",
                  pathname === item.to ? "bg-muted/80" : ""
                )}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
            <div className="mt-3 p-3 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border border-border">
              <p className="text-xs text-muted-foreground">Real-time Social Sentiment Tracker for Brand Reputation</p>
            </div>
          </nav>
        </aside>
        <main className="col-span-12 md:col-span-9 xl:col-span-10 space-y-6">{children}</main>
      </div>
    </div>
  );
}
