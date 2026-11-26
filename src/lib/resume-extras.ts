import { resumeExtras as fallback } from "@/content/resume";

export type ResumeExtras = {
  phone: string;
  skills: { label: string; value: string }[];
  education: { degree: string; school: string; period: string }[];
  highlights: string[];
  projects: string[];
  publications: string[];
};

export const fallbackResumeExtras: ResumeExtras = fallback;

const MAX_ITEMS = 30;
const MAX_TEXT = 1000;

const text = (value: unknown, max = MAX_TEXT) =>
  typeof value === "string" && value.trim().length <= max ? value.trim() : null;

function list<T>(value: unknown, item: (entry: unknown) => T | null): T[] | null {
  if (!Array.isArray(value) || value.length > MAX_ITEMS) return null;
  const items = value.map(item);
  return items.every((entry) => entry !== null) ? (items as T[]) : null;
}

const record = (value: unknown) => (value && typeof value === "object" ? (value as Record<string, unknown>) : {});

// Validates untrusted input (admin request body or a database row). Returns null if anything is malformed.
export function parseResumeExtras(input: unknown): ResumeExtras | null {
  const raw = record(input);
  const phone = text(raw.phone ?? "", 40);
  const skills = list(raw.skills, (entry) => {
    const { label, value } = record(entry);
    const l = text(label, 80);
    const v = text(value);
    return l && v ? { label: l, value: v } : null;
  });
  const education = list(raw.education, (entry) => {
    const { degree, school, period } = record(entry);
    const d = text(degree, 200);
    const s = text(school, 200);
    const p = text(period, 100);
    return d && s && p !== null ? { degree: d, school: s, period: p } : null;
  });
  const strings = (value: unknown) => list(value, (entry) => text(entry) || null);
  const highlights = strings(raw.highlights);
  const projects = strings(raw.projects);
  const publications = strings(raw.publications);

  if (phone === null || !skills || !education || !highlights || !projects || !publications) return null;
  return { phone, skills, education, highlights, projects, publications };
}

// Plain-text form used by the admin editor: one entry per line.
//   skills:    "Label: comma, separated, values"
//   education: "Degree | School | Period"
export type ResumeExtrasForm = Record<Exclude<keyof ResumeExtras, "phone">, string> & { phone: string };

const lines = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

export function resumeExtrasToForm(extras: ResumeExtras): ResumeExtrasForm {
  return {
    phone: extras.phone,
    skills: extras.skills.map((s) => `${s.label}: ${s.value}`).join("\n"),
    education: extras.education.map((e) => [e.degree, e.school, e.period].join(" | ")).join("\n"),
    highlights: extras.highlights.join("\n"),
    projects: extras.projects.join("\n"),
    publications: extras.publications.join("\n"),
  };
}

// Returns the parsed lists; malformed lines come back as invalid entries so parseResumeExtras rejects them.
export function resumeExtrasFromForm(form: ResumeExtrasForm) {
  return {
    phone: form.phone.trim(),
    skills: lines(form.skills).map((line) => {
      const at = line.indexOf(":");
      return at > 0 ? { label: line.slice(0, at).trim(), value: line.slice(at + 1).trim() } : { label: line, value: "" };
    }),
    education: lines(form.education).map((line) => {
      const [degree = "", school = "", period = ""] = line.split("|").map((part) => part.trim());
      return { degree, school, period };
    }),
    highlights: lines(form.highlights),
    projects: lines(form.projects),
    publications: lines(form.publications),
  };
}
