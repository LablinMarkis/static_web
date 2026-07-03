import { TrendDownIcon, TrendUpIcon } from "./Icons";

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  trend: "up" | "down";
  icon: React.ReactNode;
  accentColor?: string;
};

export default function StatCard({
  title,
  value,
  change,
  trend,
  icon,
  accentColor = "from-accent/20 to-accent/5",
}: StatCardProps) {
  return (
    <div className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-accent/30 hover:bg-card-hover">
      <div className="flex items-start justify-between">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-lg bg-linear-to-br ${accentColor} text-accent`}
        >
          {icon}
        </div>
        <div
          className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
            trend === "up"
              ? "bg-success/10 text-success"
              : "bg-danger/10 text-danger"
          }`}
        >
          {trend === "up" ? (
            <TrendUpIcon className="w-3 h-3" />
          ) : (
            <TrendDownIcon className="w-3 h-3" />
          )}
          {change}
        </div>
      </div>
      <div className="mt-4">
        <p className="text-sm text-muted">{title}</p>
        <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
      </div>
    </div>
  );
}
