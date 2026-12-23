// Sends all scraped proposals to Gemini in one call and writes a pattern report.
// Run: npm run upwork:analyze   (needs GEMINI_API_KEY in .env.local)
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { readFile, writeFile } from "node:fs/promises";
import { OUT, type Proposal } from "./scrape-proposals";

const REPORT = "data/upwork/report.md";
// shortcut: per-proposal text capped and everything sent in one call; fine for a few hundred proposals on Gemini's 1M context, batch if it grows past that.
const MAX_CHARS = 8000;

const SYSTEM = `You are an Upwork hiring expert reviewing a freelancer's own proposal history to explain why they are not winning jobs.
Each proposal page includes the job post (title, description, budget, client history, proposal count) and the freelancer's bid and cover letter, plus status (viewed, interviewing, declined, archived reason, etc.).

Write a markdown report with:
1. A table: one row per proposal — job title, job type/budget, client signals (payment verified, spend, hire rate, location), competition (proposal count), my bid vs budget, connects spent, outcome (viewed? replied? hired? archived reason), cover letter opening line.
2. Funnel numbers: sent → viewed → replied/interviewed → hired, and what differs between proposals that got viewed and those that didn't.
3. The top recurring problems, most damaging first, each backed by specific proposals as evidence (job targeting, timing/how late I applied, pricing, generic vs tailored openings, length, proof/portfolio, profile-to-job fit, low-quality clients).
4. Concrete changes to make, and a rewritten example cover letter for one of the jobs that shows the fixes.
Only state what the data supports; say when a field is missing from the pages.`;

async function main() {
// Deleted job posts come back as a short "We can't find this page" stub.
const proposals: Proposal[] = JSON.parse(await readFile(OUT, "utf8")).filter((p: Proposal) => p.text.length > 500);
if (!proposals.length) throw new Error(`No proposals in ${OUT}. Run npm run upwork:scrape first.`);
if (!process.env.GEMINI_API_KEY) throw new Error("Missing GEMINI_API_KEY.");

const body = proposals
  .map((p, i) => `=== Proposal ${i + 1} [${p.list}] ${p.url}\n${p.text.slice(0, MAX_CHARS)}`)
  .join("\n\n");

const llm = new ChatGoogleGenerativeAI({
  model: process.env.GEMINI_MODEL || "gemini-2.5-flash",
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.2,
});
console.log(`Analyzing ${proposals.length} proposals...`);
const res = await llm.invoke([new SystemMessage(SYSTEM), new HumanMessage(body)]);
await writeFile(REPORT, typeof res.content === "string" ? res.content : JSON.stringify(res.content, null, 2));
console.log(`Report written to ${REPORT}`);
}

main();
