"use client";

import { useDashboard } from "@/context/DashboardContext";
import { MoonIcon, SunIcon } from "./Icons";

export default function ThemeToggle() {
  const { data, toggleDarkMode, isLoaded } = useDashboard();
  const isDark = data.settings.darkMode;

  return (
    <button
      onClick={toggleDarkMode}
      disabled={!isLoaded}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-muted transition-colors hover:bg-card-hover hover:text-foreground"
      aria-label="Toggle theme"
    >
      {isDark ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
    </button>
  );
}
