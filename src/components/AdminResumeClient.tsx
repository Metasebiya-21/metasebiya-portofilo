"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { parseResumeProfile, resumeProfileFromForm, type ResumeProfileForm } from "@/lib/resume-profiles";

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950";

const fields: { key: keyof ResumeProfileForm; label: string; hint: string; rows?: number }[] = [
  { key: "label", label: "Tab label", hint: "Shown on the resume page tabs, e.g. “ML Engineer”." },
  { key: "role", label: "Title", hint: "Shown under your name, e.g. “Data & Machine Learning Engineer”." },
  { key: "sortOrder", label: "Order", hint: "Lower numbers come first. The first resume is the default at /resume." },
  { key: "summary", label: "Profile summary", hint: "Use **text** for bold.", rows: 5 },
  { key: "phone", label: "Phone", hint: "Shown in the contact list. Leave empty to hide it." },
  { key: "skills", label: "Skills", hint: "One group per line: Label: value, value, value", rows: 8 },
  {
    key: "experience",
    label: "Experience",
    hint: "Each job starts with a line “Company | Role | Period”, followed by “- bullet” lines. Use **text** for bold.",
    rows: 18,
  },
  { key: "education", label: "Education", hint: "One per line: Degree | School | Period", rows: 3 },
  { key: "highlights", label: "Highlights", hint: "One per line.", rows: 4 },
  { key: "projects", label: "Projects", hint: "One per line. Use **text** for bold.", rows: 4 },
  { key: "publications", label: "Publications", hint: "One per line. Use **text** for bold and *text* for italic.", rows: 3 },
];

type Props = { tabs: { slug: string; label: string }[]; initial: ResumeProfileForm; isNew: boolean };

export default function AdminResumeClient({ tabs, initial, isNew }: Props) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const save = async () => {
    setError("");
    setMessage("");
    const profile = parseResumeProfile(resumeProfileFromForm(form));
    if (!profile) {
      setError(
        "Check the fields: URL key uses lowercase letters, numbers and dashes; skills need “Label: value”; education needs “Degree | School | Period”; each job needs “Company | Role | Period” before its “- ” bullets.",
      );
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/admin/resume", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, isNew }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setError(body.error || "Failed to save resume.");
        return;
      }
      if (isNew) router.push(`/admin/resume?v=${profile.slug}`);
      else setMessage("Resume saved.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Delete the “${form.label}” resume? This can't be undone.`)) return;
    setError("");
    setBusy(true);
    try {
      const response = await fetch(`/api/admin/resume?slug=${encodeURIComponent(form.slug)}`, { method: "DELETE" });
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setError(body.error || "Failed to delete resume.");
        return;
      }
      router.push("/admin/resume");
      router.refresh();
    } finally {
      setBusy(false);
    }
  };

  const tabClass = (active: boolean) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium ${active ? "bg-sky-600 text-white" : "border border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"}`;

  return (
    <main className="space-y-6 pb-8">
      <section className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">Resumes</h1>
          {!isNew && (
            <a href={`/resume?v=${form.slug}`} target="_blank" className="text-sm text-sky-600 hover:underline">
              View this resume ↗
            </a>
          )}
        </div>

        <nav aria-label="Resumes" className="mt-4 flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <a key={tab.slug} href={`/admin/resume?v=${tab.slug}`} className={tabClass(!isNew && tab.slug === initial.slug)}>
              {tab.label}
            </a>
          ))}
          <a href="/admin/resume?v=new" className={tabClass(isNew)}>
            + New resume
          </a>
        </nav>

        <p className="mt-4 text-sm text-slate-500">
          Each resume is complete on its own. Only your name and contact links come from the Content page. Text that
          doesn&apos;t fit is shrunk automatically to keep it on one page.
          {isNew && " This new resume starts as a copy of the first one."}
        </p>

        <div className="mt-4 space-y-4">
          <label className="block">
            <span className="mb-1 block text-xs uppercase tracking-wide text-slate-500">URL key</span>
            <input
              value={form.slug}
              readOnly={!isNew}
              onChange={(event) => setForm({ ...form, slug: event.target.value })}
              className={`${inputClass} ${isNew ? "" : "opacity-60"}`}
              placeholder="ml-engineer"
            />
            <span className="mt-1 block text-xs text-slate-500">
              {isNew
                ? "Lowercase letters, numbers and dashes. The resume will be at /resume?v=<key>. Can't be changed later."
                : `This resume is at /resume?v=${form.slug}.`}
            </span>
          </label>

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

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={save}
            disabled={busy}
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white hover:bg-sky-700 disabled:opacity-50"
          >
            {busy ? "Saving…" : isNew ? "Create resume" : "Save resume"}
          </button>
          {!isNew && tabs.length > 1 && (
            <button
              type="button"
              onClick={remove}
              disabled={busy}
              className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-800 dark:hover:bg-red-950"
            >
              Delete resume
            </button>
          )}
        </div>
      </section>
    </main>
  );
}
