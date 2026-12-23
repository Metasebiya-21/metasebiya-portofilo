import { test } from "node:test";
import assert from "node:assert/strict";
import {
  fallbackResumeProfiles,
  parseResumeProfile,
  resumeProfileFromForm,
  resumeProfileToForm,
} from "../src/lib/resume-profiles";

const [base] = fallbackResumeProfiles;

test("every fallback profile is valid and round-trips through the admin form", () => {
  for (const profile of fallbackResumeProfiles) {
    assert.deepEqual(parseResumeProfile(profile), profile, profile.slug);
    assert.deepEqual(parseResumeProfile(resumeProfileFromForm(resumeProfileToForm(profile))), profile, profile.slug);
  }
  assert.equal(new Set(fallbackResumeProfiles.map((p) => p.slug)).size, fallbackResumeProfiles.length, "slugs are unique");
});

test("experience text: header lines start jobs, '- ' lines are their bullets", () => {
  const form = { ...resumeProfileToForm(base), experience: "Acme | Engineer | 2020 - 2021\n- Built **X**\n- Shipped Y\nBeta | Lead | 2022" };
  assert.deepEqual(parseResumeProfile(resumeProfileFromForm(form))?.experience, [
    { title: "Acme", role: "Engineer", period: "2020 - 2021", bullets: ["Built **X**", "Shipped Y"] },
    { title: "Beta", role: "Lead", period: "2022", bullets: [] },
  ]);
});

test("skill values may contain colons; only the first one splits", () => {
  const form = { ...resumeProfileToForm(base), skills: "Ops: k8s: helm, argo" };
  assert.deepEqual(parseResumeProfile(resumeProfileFromForm(form))?.skills, [{ label: "Ops", value: "k8s: helm, argo" }]);
});

test("malformed or oversized input is rejected", () => {
  const form = resumeProfileToForm(base);
  const reject = (patch: Partial<typeof form>) => assert.equal(parseResumeProfile(resumeProfileFromForm({ ...form, ...patch })), null, JSON.stringify(patch));
  reject({ skills: "No colon here" });
  reject({ education: "Degree only" });
  reject({ experience: "- bullet before any job" });
  reject({ experience: "Company only\n- bullet" });
  reject({ slug: "Has Spaces" });
  reject({ slug: "" });
  reject({ label: "" });
  reject({ sortOrder: "abc" });
  assert.equal(parseResumeProfile({ ...base, highlights: ["x".repeat(1001)] }), null);
  assert.equal(parseResumeProfile({ ...base, projects: "not a list" }), null);
  assert.equal(parseResumeProfile(null), null);
});
