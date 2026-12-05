// Scrapes your own Upwork proposals (active + archived) with the job post text, via a real Chrome window you log into.
// Run: npm run upwork:scrape   (first run: log in in the opened window; the session is kept in .upwork-profile/)
import { chromium, type Page } from "playwright";
import { existsSync } from "node:fs";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

export const OUT = "data/upwork/proposals.json";
const LISTS = {
  active: "https://www.upwork.com/nx/proposals/",
  archived: "https://www.upwork.com/nx/proposals/archived",
} as const;

export type Proposal = { id: string; list: keyof typeof LISTS; url: string; title: string; text: string; scrapedAt: string };

export function proposalId(href: string): string | null {
  return href.match(/\/proposals\/(\d{6,})(?:[/?#]|$)/)?.[1] ?? null;
}

// Slow, human-paced requests so the account doesn't look like a bot.
const pause = () => new Promise((r) => setTimeout(r, 3000 + Math.random() * 3000));

async function collectLinks(page: Page, url: string): Promise<string[]> {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  if (!page.url().includes("/nx/proposals")) {
    console.log("Log in to Upwork in the browser window (waiting up to 5 min)...");
    await page.waitForURL(/\/nx\/proposals/, { timeout: 300_000 });
  }
  const links = new Set<string>();
  for (let pageNo = 1; pageNo <= 50; pageNo++) {
    await page.waitForLoadState("networkidle").catch(() => {});
    for (const href of await page.$$eval("a[href*='/proposals/']", (as) => as.map((a) => (a as HTMLAnchorElement).href))) {
      if (proposalId(href)) links.add(href.split(/[?#]/)[0]);
    }
    const next = page.getByRole("button", { name: /next/i }).first();
    if (!(await next.isVisible().catch(() => false)) || !(await next.isEnabled().catch(() => false))) break;
    await next.click();
    await pause();
  }
  return [...links];
}

async function main() {
  await mkdir(dirname(OUT), { recursive: true });
  const saved: Proposal[] = JSON.parse(await readFile(OUT, "utf8").catch(() => "[]"));
  const done = new Set(saved.map((p) => p.id));

  // Chrome 136+ blocks automating your real profile, so reuse its login by copying its cookies (macOS keychain decrypts them for any profile).
  if (process.env.CHROME_PROFILE) {
    const profile = join(homedir(), "Library/Application Support/Google/Chrome", process.env.CHROME_PROFILE);
    // Chrome versions differ on where the cookie DB lives; copy it to the same relative spot.
    const rel = existsSync(join(profile, "Network/Cookies")) ? "Network/Cookies" : "Cookies";
    await mkdir(dirname(join(".upwork-profile/Default", rel)), { recursive: true });
    await copyFile(join(profile, rel), join(".upwork-profile/Default", rel));
    console.log(`Copied login cookies from Chrome "${process.env.CHROME_PROFILE}".`);
  }
  const ctx = await chromium.launchPersistentContext(".upwork-profile", {
    channel: "chrome",
    headless: false,
    // Without these, Cloudflare and "Sign in with Google" detect automation and block the login.
    ignoreDefaultArgs: ["--enable-automation"],
    args: ["--disable-blink-features=AutomationControlled"],
  });
  const page = ctx.pages()[0] ?? (await ctx.newPage());
  try {
    for (const list of Object.keys(LISTS) as (keyof typeof LISTS)[]) {
      const links = await collectLinks(page, LISTS[list]);
      console.log(`${list}: ${links.length} proposals found`);
      for (const url of links) {
        const id = proposalId(url)!;
        if (done.has(id)) continue;
        await pause();
        await page.goto(url, { waitUntil: "domcontentloaded" });
        await page.waitForLoadState("networkidle").catch(() => {});
        // Expand truncated job descriptions / cover letters before reading.
        for (const more of await page.getByRole("button", { name: /^(more|show more|view more)$/i }).all()) {
          await more.click().catch(() => {});
        }
        const text = await page.locator("main").first().innerText().catch(() => page.locator("body").innerText());
        saved.push({ id, list, url, title: await page.title(), text, scrapedAt: new Date().toISOString() });
        done.add(id);
        await writeFile(OUT, JSON.stringify(saved, null, 2)); // save as we go so a crash/captcha loses nothing
        console.log(`  saved ${id} (${saved.length} total)`);
      }
    }
  } finally {
    await ctx.close();
  }
  console.log(`Done. ${saved.length} proposals in ${OUT}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) main();
