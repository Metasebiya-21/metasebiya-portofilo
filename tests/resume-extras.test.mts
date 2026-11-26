import { test } from "node:test";
import assert from "node:assert/strict";
import {
  fallbackResumeExtras,
  parseResumeExtras,
  resumeExtrasFromForm,
  resumeExtrasToForm,
} from "../src/lib/resume-extras";

test("form text round-trips to the same data", () => {
  const form = resumeExtrasToForm(fallbackResumeExtras);
  assert.deepEqual(parseResumeExtras(resumeExtrasFromForm(form)), fallbackResumeExtras);
});

test("skill values may contain colons; only the first one splits", () => {
  const form = { ...resumeExtrasToForm(fallbackResumeExtras), skills: "Ops: k8s: helm, argo" };
  assert.deepEqual(parseResumeExtras(resumeExtrasFromForm(form))?.skills, [{ label: "Ops", value: "k8s: helm, argo" }]);
});

test("malformed or oversized input is rejected", () => {
  const form = resumeExtrasToForm(fallbackResumeExtras);
  assert.equal(parseResumeExtras(resumeExtrasFromForm({ ...form, skills: "No colon here" })), null);
  assert.equal(parseResumeExtras(resumeExtrasFromForm({ ...form, education: "Degree only" })), null);
  assert.equal(parseResumeExtras({ ...fallbackResumeExtras, highlights: ["x".repeat(1001)] }), null);
  assert.equal(parseResumeExtras({ ...fallbackResumeExtras, projects: "not a list" }), null);
  assert.equal(parseResumeExtras(null), null);
});
