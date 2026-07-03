"use client";

import { useEffect, useRef, useState } from "react";
import { useDashboard } from "@/context/DashboardContext";
import type { UserId } from "@/lib/users";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function ProfileSwitcher() {
  const { data, activeUserId, userList, switchUser, isLoaded } = useDashboard();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const { profile } = data;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSwitch(userId: UserId) {
    switchUser(userId);
    setOpen(false);
  }

  return (
    <div ref={rootRef} className="relative ml-2">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        disabled={!isLoaded}
        className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-1.5 transition-colors hover:bg-card-hover"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Switch dashboard profile"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-secondary text-xs font-bold text-white">
          {initials(profile.name)}
        </div>
        <div className="hidden text-left sm:block" suppressHydrationWarning>
          <p className="text-sm font-medium text-foreground">{profile.name}</p>
          <p className="text-xs text-muted">{profile.role}</p>
        </div>
        <svg
          className={`hidden h-4 w-4 text-muted sm:block ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Dashboard profiles"
          className="absolute right-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-xl border border-border bg-card shadow-lg"
        >
          <p className="border-b border-border px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Switch Dashboard
          </p>
          {userList.map((user) => {
            const active = user.id === activeUserId;
            return (
              <button
                key={user.id}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSwitch(user.id)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-card-hover ${
                  active ? "bg-accent/10" : ""
                }`}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-accent/80 to-accent-secondary/80 text-xs font-bold text-white">
                  {initials(user.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{user.name}</p>
                  <p className="truncate text-xs text-muted">{user.role}</p>
                </div>
                {active && (
                  <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-semibold text-accent">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
