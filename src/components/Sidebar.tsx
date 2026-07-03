"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnalyticsIcon,
  DashboardIcon,
  ProfileIcon,
  ReportsIcon,
  SettingsIcon,
} from "./Icons";

const navItems = [
  { href: "/", label: "Dashboard", icon: DashboardIcon },
  { href: "/profile", label: "Profile", icon: ProfileIcon },
  { href: "/analytics", label: "Analytics", icon: AnalyticsIcon },
  { href: "/reports", label: "Reports", icon: ReportsIcon },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];

const MOTIVATION_QUOTE =
  "The only bad workout is the one that didn't happen.";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-border bg-sidebar">
      <div className="flex h-16 items-center gap-3 border-b border-border px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-accent to-accent-secondary">
          <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
          </svg>
        </div>
        <div>
          <h1 className="text-sm font-semibold text-foreground">FitPulse</h1>
          <p className="text-xs text-muted">Fitness Dashboard</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted">
          Menu
        </p>
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                isActive
                  ? "bg-accent/10 text-accent glow-accent"
                  : "text-muted hover:bg-card-hover hover:text-foreground"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-accent" : ""}`} />
              {label}
              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-4">
        <div className="rounded-lg bg-linear-to-br from-accent/10 to-accent-secondary/10 p-4">
          <p className="text-xs font-medium text-foreground">Daily Motivation</p>
          <p className="mt-1 text-xs text-muted" suppressHydrationWarning>
            &ldquo;{MOTIVATION_QUOTE}&rdquo;
          </p>
        </div>
      </div>
    </aside>
  );
}
