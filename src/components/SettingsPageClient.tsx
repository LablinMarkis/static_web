"use client";

import { useEffect, useState } from "react";
import { useDashboard } from "@/context/DashboardContext";
import { getDefaultDataForUser } from "@/lib/users";
import ToggleSwitch from "@/components/ToggleSwitch";
import type { Settings } from "@/lib/types";

export default function SettingsPageClient() {
  const {
    data,
    updateAccount,
    toggleDarkMode,
    toggleMetricUnits,
    setWeeklyGoalSessions,
    toggleNotification,
    resetData,
    isLoaded,
    activeUserId,
    userList,
    switchUser,
  } = useDashboard();

  const [accountDraft, setAccountDraft] = useState(data.settings.account);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setAccountDraft(data.settings.account);
  }, [data.settings.account]);

  if (!isLoaded) {
    return <div className="text-sm text-muted">Loading settings…</div>;
  }

  const { settings } = data;
  const inputClass =
    "w-full rounded-lg border border-border bg-card-hover px-4 py-2.5 text-sm text-foreground outline-none focus:border-accent/50";

  function handleAccountChange(field: keyof Settings["account"], value: string) {
    setAccountDraft((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  }

  function saveAccount() {
    updateAccount(accountDraft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <section className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
          Active Dashboard
        </h3>
        <p className="mb-4 text-xs text-muted">
          Each person has a separate dashboard with their own workouts, goals, and settings.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {userList.map((user) => {
            const active = user.id === activeUserId;
            return (
              <button
                key={user.id}
                type="button"
                onClick={() => switchUser(user.id)}
                className={`rounded-lg border p-4 text-left transition-colors ${
                  active
                    ? "border-accent bg-accent/10"
                    : "border-border hover:bg-card-hover"
                }`}
              >
                <p className="text-sm font-medium text-foreground">{user.name}</p>
                <p className="text-xs text-muted">{user.role}</p>
                {active && (
                  <span className="mt-2 inline-block text-xs font-semibold text-accent">
                    Currently viewing
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
            Account Information
          </h3>
          <button
            type="button"
            onClick={saveAccount}
            className="rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
          >
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
        <div className="space-y-4">
          {(
            [
              { key: "fullName", label: "Full Name" },
              { key: "email", label: "Email Address" },
              { key: "username", label: "Username" },
              { key: "fitnessLevel", label: "Fitness Level" },
            ] as const
          ).map(({ key, label }) => (
            <div key={key}>
              <label htmlFor={key} className="mb-1.5 block text-xs font-medium text-muted">
                {label}
              </label>
              <input
                id={key}
                type="text"
                value={accountDraft[key]}
                onChange={(e) => handleAccountChange(key, e.target.value)}
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
          Fitness Preferences
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <p className="text-sm font-medium text-foreground">Dark Mode</p>
              <p className="text-xs text-muted">Easier on the eyes during late-night workouts</p>
            </div>
            <ToggleSwitch
              enabled={settings.darkMode}
              onToggle={toggleDarkMode}
              label="Toggle dark mode"
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <p className="text-sm font-medium text-foreground">Metric Units</p>
              <p className="text-xs text-muted">Display weight in kg and distance in km</p>
            </div>
            <ToggleSwitch
              enabled={settings.metricUnits}
              onToggle={toggleMetricUnits}
              label="Toggle metric units"
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div>
              <p className="text-sm font-medium text-foreground">Weekly Goal</p>
              <p className="text-xs text-muted">Target number of workouts per week</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setWeeklyGoalSessions(settings.weeklyGoalSessions - 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm hover:bg-card-hover"
                aria-label="Decrease weekly goal"
              >
                −
              </button>
              <span className="min-w-16 text-center text-sm font-medium text-accent">
                {settings.weeklyGoalSessions} sessions
              </span>
              <button
                type="button"
                onClick={() => setWeeklyGoalSessions(settings.weeklyGoalSessions + 1)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-sm hover:bg-card-hover"
                aria-label="Increase weekly goal"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
          Notification Settings
        </h3>
        <div className="space-y-3">
          {settings.notifications.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between rounded-lg border border-border p-4"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{item.label}</p>
                <p className="text-xs text-muted">{item.desc}</p>
              </div>
              <ToggleSwitch
                enabled={item.enabled}
                onToggle={() => toggleNotification(item.id)}
                label={item.label}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-danger/30 bg-card p-6">
        <h3 className="mb-2 text-sm font-semibold text-foreground">Reset Dashboard</h3>
        <p className="mb-4 text-xs text-muted">
          Restore {data.profile.name.split(" ")[0]}&apos;s dashboard to defaults. Other profiles are not affected.
        </p>
        <button
          type="button"
          onClick={() => {
            if (
              window.confirm(
                `Reset ${data.profile.name}'s dashboard data to defaults?`
              )
            ) {
              resetData();
              setAccountDraft(getDefaultDataForUser(activeUserId).settings.account);
            }
          }}
          className="rounded-lg border border-danger/50 px-4 py-2 text-sm text-danger hover:bg-danger/10"
        >
          Reset to Defaults
        </button>
      </section>
    </div>
  );
}
