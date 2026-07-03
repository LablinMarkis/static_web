import StatCard from "@/components/StatCard";

const monthlyData = [
  { month: "Jan", value: 12 },
  { month: "Feb", value: 16 },
  { month: "Mar", value: 14 },
  { month: "Apr", value: 18 },
  { month: "May", value: 20 },
  { month: "Jun", value: 17 },
];

const workoutSplit = [
  { source: "Strength Training", percentage: 35, color: "bg-accent" },
  { source: "Cardio", percentage: 30, color: "bg-accent-secondary" },
  { source: "Flexibility / Yoga", percentage: 20, color: "bg-success" },
  { source: "Sports & Other", percentage: 15, color: "bg-warning" },
];

export default function AnalyticsPage() {
  const maxValue = Math.max(...monthlyData.map((d) => d.value));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Workouts"
          value="97"
          change="+14%"
          trend="up"
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          }
        />
        <StatCard
          title="Avg. Heart Rate"
          value="128 bpm"
          change="+3%"
          trend="up"
          accentColor="from-danger/20 to-danger/5"
          icon={
            <svg className="w-5 h-5 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
          }
        />
        <StatCard
          title="Calories / Week"
          value="12.4K"
          change="+9%"
          trend="up"
          accentColor="from-accent-secondary/20 to-accent-secondary/5"
          icon={
            <svg className="w-5 h-5 text-accent-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
            </svg>
          }
        />
        <StatCard
          title="Rest Days"
          value="2 / wk"
          change="Optimal"
          trend="up"
          accentColor="from-success/20 to-success/5"
          icon={
            <svg className="w-5 h-5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 9.563C9 8.252 10.121 7.25 11.25 7.25S13.5 8.252 13.5 9.563V11.25m-2.25 0h4.5" />
            </svg>
          }
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-6 text-sm font-semibold text-foreground">
            Monthly Workouts
          </h3>
          <div className="flex h-48 items-end justify-between gap-2">
            {monthlyData.map((item) => (
              <div key={item.month} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-medium text-accent">{item.value}</span>
                <div
                  className="chart-bar w-full rounded-t-md bg-linear-to-t from-accent/80 to-accent-secondary/60"
                  style={{ height: `${(item.value / maxValue) * 100}%`, minHeight: "8px" }}
                />
                <span className="text-xs text-muted">{item.month}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-6 text-sm font-semibold text-foreground">
            Workout Split
          </h3>
          <div className="space-y-4">
            {workoutSplit.map((item) => (
              <div key={item.source}>
                <div className="mb-1.5 flex justify-between text-sm">
                  <span className="text-foreground">{item.source}</span>
                  <span className="font-medium text-muted">{item.percentage}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-border">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <svg viewBox="0 0 120 120" className="h-36 w-36">
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="12" />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="12"
                strokeDasharray="110 314"
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="var(--accent-secondary)"
                strokeWidth="12"
                strokeDasharray="94 314"
                strokeDashoffset="-110"
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="var(--success)"
                strokeWidth="12"
                strokeDasharray="63 314"
                strokeDashoffset="-204"
                strokeLinecap="round"
                transform="rotate(-90 60 60)"
              />
              <text x="60" y="58" textAnchor="middle" fill="var(--foreground)" fontSize="14" fontWeight="bold">
                100%
              </text>
              <text x="60" y="72" textAnchor="middle" fill="var(--muted)" fontSize="8">
                Activity
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
