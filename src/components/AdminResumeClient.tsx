"use client";

import { useState } from "react";
import { parseResumeExtras, resumeExtrasFromForm, type ResumeExtrasForm } from "@/lib/resume-extras";

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950";

const fields: { key: keyof ResumeExtrasForm; label: string; hint: string; rows?: number }[] = [
  { key: "phone", label: "Phone", hint: "Shown in the resume's contact list. Leave empty to hide it." },
  { key: "skills", label: "Skills", hint: "One group per line: Label: value, value, value", rows: 9 },
  { key: "education", label: "Education", hint: "One per line: Degree | School | Period", rows: 3 },
  { key: "highlights", label: "Highlights", hint: "One per line.", rows: 4 },
  { key: "projects", label: "Projects", hint: "One per line. Use **text** for bold.", rows: 4 },
  { key: "publications", label: "Publications", hint: "One per line. Use **text** for bold and *text* for italic.", rows: 3 },
];

export default function AdminResumeClient({ initial }: { initial: ResumeExtrasForm }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const save = async () => {
    setError("");
    setMessage("");
    const data = parseResumeExtras(resumeExtrasFromForm(form));
    if (!data) {
      setError("Every line needs all its parts (skills: “Label: value”, education: “Degree | School | Period”).");
      return;
    }
    setSaving(true);
    try {
      const response = await fetch("/api/admin/resume", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setError(body.error || "Failed to save resume.");
        return;
      }
      setMessage("Resume saved.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="space-y-6 pb-8">
      <section className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">Resume</h1>
          <a href="/resume" target="_blank" className="text-sm text-sky-600 hover:underline">
            View resume ↗
          </a>
        </div>
        <p className="mt-2 text-sm text-slate-500">
          Name, role, contact links, profile summary and experience come from the Content page. These sections are only
          used on the resume. Text that doesn&apos;t fit is shrunk automatically to keep it on one page.
        </p>

        <div className="mt-4 space-y-4">
          {fields.map(({ key, label, hint, rows }) => (
            <label key={key} className="block">
              <span className="mb-1 block text-xs uppercase tracking-wide text-slate-500">{label}</span>
              {rows ? (
                <textarea
                  rows={rows}
                  value={form[key]}
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                  className={`${inputClass} font-mono`}
                />
              ) : (
                <input
                  value={form[key]}
                  onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                  className={inputClass}
                />
              )}
              <span className="mt-1 block text-xs text-slate-500">{hint}</span>
            </label>
          ))}
        </div>

        {error && <p role="alert" className="mt-4 text-sm text-red-600">{error}</p>}
        {message && <p role="status" className="mt-4 text-sm text-emerald-600">{message}</p>}

        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="mt-4 rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
        >
          {saving ? "Saving…" : "Save resume"}
        </button>
      </section>
    </main>
  );
}
