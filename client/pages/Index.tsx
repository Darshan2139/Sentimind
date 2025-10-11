import { DashboardLayout } from "@/components/dashboard/Layout";
import { SentimentCards } from "@/components/dashboard/SentimentCards";
import { TrendChart } from "@/components/dashboard/TrendChart";
import { PlatformsChart } from "@/components/dashboard/PlatformsChart";
import { KeywordsCloud } from "@/components/dashboard/KeywordsCloud";
import { MentionsFeed } from "@/components/dashboard/MentionsFeed";
import { LanguagesChart } from "@/components/dashboard/LanguagesChart";

export default function Index() {
  return (
    <DashboardLayout>
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Brand Reputation Monitor
            </h1>
            <p className="text-sm text-muted-foreground">
              Real-time Social Sentiment Tracker across Twitter, Reddit,
              Instagram and more
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/api/export/csv"
              className="text-sm px-3 py-2 rounded-md border border-border hover:bg-muted/60"
            >
              Export CSV
            </a>
          </div>
        </div>
        <SentimentCards />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <TrendChart />
        </div>
        <div>
          <PlatformsChart />
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div>
          <KeywordsCloud />
        </div>
        <div className="lg:col-span-2">
          <MentionsFeed />
        </div>
      </section>

      <section className="grid grid-cols-1 gap-6">
        <LanguagesChart />
      </section>
    </DashboardLayout>
  );
}
