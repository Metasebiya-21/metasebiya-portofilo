import { resumeProfiles as fallback } from "@/content/resume";

export type ResumeExperience = { title: string; role: string; period: string; bullets: string[] };

// One resume per target role (e.g. Data Engineer, ML Engineer). Name and contact links come from the Profile.
export type ResumeProfile = {
  slug: string; // URL key: /resume?v=<slug>
  label: string; // tab label
  role: string; // title under the name
  summary: string;
  phone: string;
  sortOrder: number;
  skills: { label: string; value: string }[];
  experience: ResumeExperience[];
  education: { degree: string; school: string; period: string }[];
  highlights: string[];
  projects: string[];
  publications: string[];
};

export const fallbackResumeProfiles: ResumeProfile[] = fallback;

const MAX_ITEMS = 30;
const MAX_TEXT = 1000;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const text = (value: unknown, max = MAX_TEXT) =>
  typeof value === "string" && value.trim().length <= max ? value.trim() : null;

function list<T>(value: unknown, item: (entry: unknown) => T | null): T[] | null {
  if (!Array.isArray(value) || value.length > MAX_ITEMS) return null;
  const items = value.map(item);
  return items.every((entry) => entry !== null) ? (items as T[]) : null;
}

const record = (value: unknown) => (value && typeof value === "object" ? (value as Record<string, unknown>) : {});
const strings = (value: unknown) => list(value, (entry) => text(entry) || null);

// Validates untrusted input (admin request body or a database row). Returns null if anything is malformed.
export function parseResumeProfile(input: unknown): ResumeProfile | null {
  const raw = record(input);
  const slug = text(raw.slug, 40);
  const label = text(raw.label, 60);
  const role = text(raw.role, 120);
  const summary = text(raw.summary, 2000);
  const phone = text(raw.phone ?? "", 40);
  const sortOrder = Number.isInteger(raw.sortOrder) && Math.abs(raw.sortOrder as number) <= 1000 ? (raw.sortOrder as number) : null;
  const skills = list(raw.skills, (entry) => {
    const { label, value } = record(entry);
    const l = text(label, 80);
    const v = text(value);
    return l && v ? { label: l, value: v } : null;
  });
  const experience = list(raw.experience, (entry) => {
    const { title, role, period, bullets } = record(entry);
    const t = text(title, 200);
    const r = text(role, 200);
    const p = text(period, 100);
    const b = strings(bullets);
    return t && r && p !== null && b ? { title: t, role: r, period: p, bullets: b } : null;
  });
  const education = list(raw.education, (entry) => {
    const { degree, school, period } = record(entry);
    const d = text(degree, 200);
    const s = text(school, 200);
    const p = text(period, 100);
    return d && s && p !== null ? { degree: d, school: s, period: p } : null;
  });
  const highlights = strings(raw.highlights);
  const projects = strings(raw.projects);
  const publications = strings(raw.publications);

  if (!slug || !SLUG.test(slug) || !label || !role || !summary || phone === null || sortOrder === null) return null;
  if (!skills || !experience || !education || !highlights || !projects || !publications) return null;
  return { slug, label, role, summary, phone, sortOrder, skills, experience, education, highlights, projects, publications };
}

// Plain-text form used by the admin editor: one entry per line.
//   skills:     "Label: comma, separated, values"
//   education:  "Degree | School | Period"
//   experience: "Company | Role | Period" followed by "- bullet" lines; blank lines between jobs are optional.
export type ResumeProfileForm = Record<Exclude<keyof ResumeProfile, "sortOrder">, string> & { sortOrder: string };

const lines = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

export function resumeProfileToForm(profile: ResumeProfile): ResumeProfileForm {
  return {
    slug: profile.slug,
    label: profile.label,
    role: profile.role,
    summary: profile.summary,
    phone: profile.phone,
    sortOrder: String(profile.sortOrder),
    skills: profile.skills.map((s) => `${s.label}: ${s.value}`).join("\n"),
    experience: profile.experience
      .map((job) => [`${job.title} | ${job.role} | ${job.period}`, ...job.bullets.map((b) => `- ${b}`)].join("\n"))
      .join("\n\n"),
    education: profile.education.map((e) => [e.degree, e.school, e.period].join(" | ")).join("\n"),
    highlights: profile.highlights.join("\n"),
    projects: profile.projects.join("\n"),
    publications: profile.publications.join("\n"),
  };
}

function experienceFromText(value: string) {
  const jobs: ResumeExperience[] = [];
  for (const line of lines(value)) {
    if (line.startsWith("- ")) {
      // A bullet before any "Company | Role | Period" line becomes an invalid job, so parsing rejects it.
      if (!jobs.length) jobs.push({ title: "", role: "", period: "", bullets: [] });
      jobs[jobs.length - 1].bullets.push(line.slice(2).trim());
    } else {
      const [title = "", role = "", period = ""] = line.split("|").map((part) => part.trim());
      jobs.push({ title, role, period, bullets: [] });
    }
  }
  return jobs;
}

// Returns the parsed lists; malformed lines come back as invalid entries so parseResumeProfile rejects them.
export function resumeProfileFromForm(form: ResumeProfileForm) {
  return {
    slug: form.slug.trim(),
    label: form.label.trim(),
    role: form.role.trim(),
    summary: form.summary.trim(),
    phone: form.phone.trim(),
    sortOrder: Number(form.sortOrder),
    skills: lines(form.skills).map((line) => {
      const at = line.indexOf(":");
      return at > 0 ? { label: line.slice(0, at).trim(), value: line.slice(at + 1).trim() } : { label: line, value: "" };
    }),
    experience: experienceFromText(form.experience),
    education: lines(form.education).map((line) => {
      const [degree = "", school = "", period = ""] = line.split("|").map((part) => part.trim());
      return { degree, school, period };
    }),
    highlights: lines(form.highlights),
    projects: lines(form.projects),
    publications: lines(form.publications),
  };
}
