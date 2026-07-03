"use client";

import { useState } from "react";
import { useDashboard } from "@/context/DashboardContext";
import type { Workout, WorkoutStatus } from "@/lib/types";

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Completed: "bg-success/10 text-success",
    "In Review": "bg-accent/10 text-accent",
    Pending: "bg-warning/10 text-warning",
  };
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[status] ?? "bg-muted/10 text-muted"}`}>
      {status}
    </span>
  );
}

const STATUSES: WorkoutStatus[] = ["Completed", "In Review", "Pending"];

export default function ReportsPageClient() {
  const {
    data,
    addWorkout,
    updateWorkout,
    deleteWorkout,
    updateFitnessGoal,
    addFitnessGoal,
    deleteFitnessGoal,
    isLoaded,
  } = useDashboard();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Workout, "id">>({
    title: "",
    author: "",
    date: "",
    status: "Pending",
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [newGoalName, setNewGoalName] = useState("");

  if (!isLoaded) {
    return <div className="text-sm text-muted">Loading reports…</div>;
  }

  const { workouts, fitnessGoals, reportActivities, profile } = data;
  const inputClass =
    "w-full rounded-lg border border-border bg-card-hover px-3 py-2 text-sm text-foreground outline-none focus:border-accent/50";

  function startEdit(workout: Workout) {
    setEditingId(workout.id);
    setForm({
      title: workout.title,
      author: workout.author,
      date: workout.date,
      status: workout.status,
    });
  }

  function openAddForm() {
    setShowAddForm(true);
    setEditingId(null);
    setForm({
      title: "",
      author: profile.name,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      status: "Pending",
    });
  }

  function cancelEdit() {
    setEditingId(null);
    setShowAddForm(false);
    setForm({
      title: "",
      author: "",
      date: "",
      status: "Pending",
    });
  }

  function saveEdit() {
    if (!editingId || !form.title.trim()) return;
    updateWorkout(editingId, form);
    cancelEdit();
  }

  function handleAdd() {
    if (!form.title.trim()) return;
    addWorkout({ ...form, author: form.author || profile.name });
    cancelEdit();
  }

  function handleAddGoal() {
    const name = newGoalName.trim();
    if (!name) return;
    addFitnessGoal({ name, progress: 0, status: "In Progress" });
    setNewGoalName("");
  }

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="text-sm font-semibold text-foreground">Workout Log</h3>
          <button
            type="button"
            onClick={openAddForm}
            className="rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
          >
            + Add Workout
          </button>
        </div>

        {(showAddForm || editingId) && (
          <div className="border-b border-border bg-card-hover/30 px-5 py-4">
            <p className="mb-3 text-xs font-medium text-muted">
              {editingId ? "Edit workout" : "New workout"}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <input
                className={inputClass}
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder="Workout title"
              />
              <input
                className={inputClass}
                value={form.author}
                onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                placeholder="Athlete"
              />
              <input
                className={inputClass}
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                placeholder="Date"
              />
              <select
                className={inputClass}
                value={form.status}
                onChange={(e) =>
                  setForm((f) => ({ ...f, status: e.target.value as WorkoutStatus }))
                }
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={editingId ? saveEdit : handleAdd}
                className="rounded-lg bg-accent px-4 py-2 text-sm text-white"
              >
                {editingId ? "Save" : "Add"}
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-lg border border-border px-4 py-2 text-sm text-muted"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-card-hover/50">
                {["Workout ID", "Workout", "Athlete", "Date", "Status", "Actions"].map(
                  (h) => (
                    <th
                      key={h}
                      className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {workouts.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-border last:border-0 transition-colors hover:bg-card-hover/50"
                >
                  <td className="px-5 py-3.5 text-foreground">{row.id}</td>
                  <td className="px-5 py-3.5 text-foreground">{row.title}</td>
                  <td className="px-5 py-3.5 text-foreground">{row.author}</td>
                  <td className="px-5 py-3.5 text-foreground">{row.date}</td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={row.status} />
                  </td>
                  <td className="px-5 py-3.5">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(row)}
                        className="text-xs text-accent hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (window.confirm(`Delete ${row.title}?`)) {
                            deleteWorkout(row.id);
                          }
                        }}
                        className="text-xs text-danger hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {workouts.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-sm text-muted">
                    No workouts yet. Add your first one above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-sm font-semibold text-foreground">Recent Activities</h3>
          <div className="space-y-3">
            {reportActivities.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-card-hover"
              >
                <p className="text-sm text-foreground">{item.action}</p>
                <span className="shrink-0 text-xs text-muted">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">Fitness Goals</h3>
          </div>
          <div className="mb-4 flex gap-2">
            <input
              className={`${inputClass} flex-1`}
              value={newGoalName}
              onChange={(e) => setNewGoalName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddGoal()}
              placeholder="New goal name"
            />
            <button
              type="button"
              onClick={handleAddGoal}
              className="rounded-lg bg-accent px-3 py-2 text-sm text-white"
            >
              Add
            </button>
          </div>
          <div className="space-y-4">
            {fitnessGoals.map((project) => (
              <div key={project.id}>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <input
                    className={`${inputClass} flex-1`}
                    value={project.name}
                    onChange={(e) =>
                      updateFitnessGoal(project.id, { name: e.target.value })
                    }
                  />
                  <input
                    className="w-24 rounded-lg border border-border bg-card-hover px-2 py-1 text-xs text-foreground"
                    value={project.status}
                    onChange={(e) =>
                      updateFitnessGoal(project.id, { status: e.target.value })
                    }
                    aria-label="Goal status"
                  />
                  <button
                    type="button"
                    onClick={() => deleteFitnessGoal(project.id)}
                    className="text-xs text-danger hover:underline"
                    aria-label="Delete goal"
                  >
                    ×
                  </button>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={project.progress}
                  onChange={(e) =>
                    updateFitnessGoal(project.id, {
                      progress: Number(e.target.value),
                    })
                  }
                  className="w-full accent-accent"
                  aria-label={`${project.name} progress`}
                />
                <div className="h-2 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-accent to-accent-secondary"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
                <p className="mt-1 text-right text-xs text-muted">{project.progress}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
