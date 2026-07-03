"use client";

import { useDashboard } from "@/context/DashboardContext";
import StatCard from "@/components/StatCard";

function formatNumber(n: number) {
  return n.toLocaleString();
}

export default function DashboardPageClient() {
  const { data, updateWeeklyGoal, isLoaded } = useDashboard();
  const { profile, recentActivities, weeklyGoals, stats } = data;
  const firstName = profile.name.split(" ")[0];

  if (!isLoaded) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-muted">
        Loading dashboard…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-linear-to-r from-accent/10 via-transparent to-accent-secondary/10 p-6 glow-accent">
        <h1 className="text-2xl font-bold text-foreground">
          Let&apos;s get moving, <span className="gradient-text">{firstName}</span> 💪
        </h1>
        <p className="mt-1 text-sm text-muted">
          Your fitness overview for today. Stay consistent — every rep counts!
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Workouts This Week"
          value={String(stats.workoutsThisWeek)}
          change="+1"
          trend="up"
          accentColor="from-accent/20 to-accent/5"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75V6m0 0L9.75 8.25M12 6l2.25 2.25" />
            </svg>
          }
        />
        <StatCard
          title="Calories Burned"
          value={formatNumber(stats.caloriesBurned)}
          change="+12%"
          trend="up"
          accentColor="from-accent-secondary/20 to-accent-secondary/5"
          icon={
            <svg className="w-5 h-5 text-accent-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
            </svg>
          }
        />
        <StatCard
          title="Daily Steps"
          value={formatNumber(stats.dailySteps)}
          change="+5%"
          trend="up"
          accentColor="from-success/20 to-success/5"
          icon={
            <svg className="w-5 h-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          }
        />
        <StatCard
          title="Active Minutes"
          value={String(stats.activeMinutes)}
          change="-8%"
          trend="down"
          accentColor="from-warning/20 to-warning/5"
          icon={
            <svg className="w-5 h-5 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-sm font-semibold text-foreground">Recent Workouts</h3>
          <div className="space-y-4">
            {recentActivities.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-lg border border-border bg-card-hover/30 p-3 transition-colors hover:bg-card-hover"
              >
                <div
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    item.type === "success"
                      ? "bg-success"
                      : item.type === "warning"
                        ? "bg-warning"
                        : "bg-accent"
                  }`}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{item.action}</p>
                  <p className="text-xs text-muted">{item.project}</p>
                </div>
                <span className="shrink-0 text-xs text-muted">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-sm font-semibold text-foreground">Weekly Goals</h3>
          <p className="mb-4 text-xs text-muted">Drag sliders to update progress (saved automatically).</p>
          <div className="space-y-4">
            {weeklyGoals.map((stat) => (
              <div key={stat.label}>
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="text-muted">{stat.label}</span>
                  <span className="font-medium text-foreground">{stat.value}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={stat.value}
                  onChange={(e) => updateWeeklyGoal(stat.label, Number(e.target.value))}
                  className="w-full accent-accent"
                  aria-label={`${stat.label} progress`}
                />
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-accent transition-all"
                    style={{ width: `${stat.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
