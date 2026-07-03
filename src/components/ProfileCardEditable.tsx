"use client";

import { useState } from "react";
import { useDashboard } from "@/context/DashboardContext";
import type { Profile } from "@/lib/types";

export default function ProfileCardEditable() {
  const { data, updateProfile, isLoaded } = useDashboard();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Profile>(data.profile);
  const [newSkill, setNewSkill] = useState("");

  if (!isLoaded) {
    return <div className="text-sm text-muted">Loading profile…</div>;
  }

  const profile = editing ? draft : data.profile;

  function startEdit() {
    setDraft(data.profile);
    setEditing(true);
  }

  function cancelEdit() {
    setDraft(data.profile);
    setEditing(false);
  }

  function saveEdit() {
    updateProfile(draft);
    setEditing(false);
  }

  function updateField<K extends keyof Profile>(key: K, value: Profile[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function addSkill() {
    const trimmed = newSkill.trim();
    if (!trimmed || draft.skills.includes(trimmed)) return;
    setDraft((prev) => ({ ...prev, skills: [...prev.skills, trimmed] }));
    setNewSkill("");
  }

  function removeSkill(skill: string) {
    setDraft((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  }

  function updateEducation(
    index: number,
    field: "degree" | "school" | "year",
    value: string
  ) {
    setDraft((prev) => ({
      ...prev,
      education: prev.education.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      ),
    }));
  }

  function addEducation() {
    setDraft((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { degree: "", school: "", year: "" },
      ],
    }));
  }

  function removeEducation(index: number) {
    setDraft((prev) => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index),
    }));
  }

  const inputClass =
    "w-full rounded-lg border border-border bg-card-hover px-3 py-2 text-sm text-foreground outline-none focus:border-accent/50";

  return (
    <div className="space-y-6">
      <div className="flex justify-end gap-2">
        {editing ? (
          <>
            <button
              type="button"
              onClick={cancelEdit}
              className="rounded-lg border border-border px-4 py-2 text-sm text-muted hover:bg-card-hover"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={saveEdit}
              className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              Save Profile
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={startEdit}
            className="rounded-lg border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent hover:bg-accent/20"
          >
            Edit Profile
          </button>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-accent-secondary text-3xl font-bold text-white">
            {profile.name
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div className="flex-1 space-y-3 text-center sm:text-left">
            {editing ? (
              <>
                <input
                  className={inputClass}
                  value={draft.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Full name"
                />
                <input
                  className={inputClass}
                  value={draft.role}
                  onChange={(e) => updateField("role", e.target.value)}
                  placeholder="Role"
                />
                <textarea
                  className={`${inputClass} min-h-20 resize-y`}
                  value={draft.bio}
                  onChange={(e) => updateField("bio", e.target.value)}
                  placeholder="Bio"
                />
                <input
                  className={inputClass}
                  value={draft.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="Email"
                />
                <input
                  className={inputClass}
                  value={draft.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  placeholder="Location"
                />
              </>
            ) : (
              <>
                <h3 className="text-xl font-bold text-foreground">{profile.name}</h3>
                <p className="text-sm text-accent">{profile.role}</p>
                <p className="mt-2 text-sm text-muted">{profile.bio}</p>
                <div className="mt-3 flex flex-wrap justify-center gap-4 sm:justify-start">
                  <span className="text-xs text-muted">{profile.email}</span>
                  <span className="text-xs text-muted">{profile.location}</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted">
          Fitness Specialties
        </h4>
        <div className="flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-1 rounded-full border border-accent/20 bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
            >
              {skill}
              {editing && (
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="ml-1 text-accent-secondary hover:text-danger"
                  aria-label={`Remove ${skill}`}
                >
                  ×
                </button>
              )}
            </span>
          ))}
        </div>
        {editing && (
          <div className="mt-3 flex gap-2">
            <input
              className={`${inputClass} flex-1`}
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSkill()}
              placeholder="Add a specialty"
            />
            <button
              type="button"
              onClick={addSkill}
              className="rounded-lg bg-accent px-3 py-2 text-sm text-white"
            >
              Add
            </button>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="text-sm font-semibold uppercase tracking-wider text-muted">
            Certifications &amp; Training
          </h4>
          {editing && (
            <button
              type="button"
              onClick={addEducation}
              className="text-xs font-medium text-accent hover:underline"
            >
              + Add entry
            </button>
          )}
        </div>
        <div className="space-y-4">
          {(editing ? draft.education : profile.education).map((item, index) => (
            <div
              key={`${item.degree}-${index}`}
              className="flex items-start gap-4 border-l-2 border-accent/30 pl-4"
            >
              {editing ? (
                <div className="flex-1 space-y-2">
                  <input
                    className={inputClass}
                    value={item.degree}
                    onChange={(e) => updateEducation(index, "degree", e.target.value)}
                    placeholder="Degree / certification"
                  />
                  <input
                    className={inputClass}
                    value={item.school}
                    onChange={(e) => updateEducation(index, "school", e.target.value)}
                    placeholder="Organization"
                  />
                  <input
                    className={inputClass}
                    value={item.year}
                    onChange={(e) => updateEducation(index, "year", e.target.value)}
                    placeholder="Year"
                  />
                  <button
                    type="button"
                    onClick={() => removeEducation(index)}
                    className="text-xs text-danger hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div>
                  <p className="font-medium text-foreground">{item.degree}</p>
                  <p className="text-sm text-muted">{item.school}</p>
                  <p className="text-xs text-muted">{item.year}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
