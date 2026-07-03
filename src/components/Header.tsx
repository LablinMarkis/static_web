"use client";

import { usePathname } from "next/navigation";
import { useDashboard } from "@/context/DashboardContext";
import { BellIcon } from "./Icons";
import ProfileSwitcher from "./ProfileSwitcher";
import ThemeToggle from "./ThemeToggle";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/profile": "Profile",
  "/analytics": "Analytics",
  "/reports": "Reports",
  "/settings": "Settings",
};

export default function Header() {
  const pathname = usePathname();
  const { data } = useDashboard();
  const title = pageTitles[pathname] ?? "Dashboard";
  const { profile } = data;
  const firstName = profile.name.split(" ")[0];
  const enabledNotifications = data.settings.notifications.filter((n) => n.enabled).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/80 px-6 backdrop-blur-md">
      <div>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        <p className="text-xs text-muted" suppressHydrationWarning>
          Welcome back, {firstName} — keep pushing toward your fitness goals.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <ThemeToggle />

        <button
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:bg-card-hover hover:text-foreground"
          aria-label="Notifications"
        >
          <BellIcon className="w-4 h-4" />
          {enabledNotifications > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
              {enabledNotifications}
            </span>
          )}
        </button>

        <ProfileSwitcher />
      </div>
    </header>
  );
}
