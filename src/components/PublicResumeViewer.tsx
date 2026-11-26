"use client";

import { useLayoutEffect, useRef } from "react";
import { Inter } from "next/font/google";
import type { jsPDF } from "jspdf";
import RichText from "@/components/RichText";
import type { getExperiencesData, getProfileData } from "@/lib/portfolio-store";
import type { ResumeExtras } from "@/lib/resume-extras";
import styles from "./Resume.module.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700", "800"] });

const MAX_FONT_PX = 11.5;
const MIN_FONT_PX = 8;

// Shrinks the base font until both columns fit the page, so content edits can't push it onto a second page.
function fitToPage(sheet: HTMLElement) {
  const overflows = () => Array.from(sheet.children).some((col) => col.scrollHeight > sheet.clientHeight);
  let size = MAX_FONT_PX;
  sheet.style.setProperty("--fs", `${size}px`);
  while (overflows() && size > MIN_FONT_PX) {
    size -= 0.25;
    sheet.style.setProperty("--fs", `${size}px`);
  }
}

// The page image keeps the exact look; this adds the same text as an invisible layer at each line's
// position (like an OCR'd scan), so ATS parsers can extract it and readers can select and search it.
function addTextLayer(pdf: jsPDF, sheet: HTMLElement) {
  const origin = sheet.getBoundingClientRect();
  const mmPerPx = pdf.internal.pageSize.getWidth() / origin.width;
  const walker = document.createTreeWalker(sheet, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  pdf.setFont("helvetica", "normal");

  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const upper = node.parentElement && getComputedStyle(node.parentElement).textTransform === "uppercase";
    const text = node.textContent ?? "";
    // Group the words of this text node into visual lines (a new line starts when the top changes).
    let line: { text: string; left: number; top: number; right: number; height: number } | null = null;
    const flush = () => {
      if (!line) return;
      const fontPt = (line.height / 1.2) * mmPerPx * (72 / 25.4);
      pdf.setFontSize(fontPt);
      const widthMm = (line.right - line.left) * mmPerPx;
      // The built-in PDF font is WinAnsi-only, so arrows are spelled out instead of turning into garbage.
      const out = (upper ? line.text.toUpperCase() : line.text).replace(/→/g, "->");
      const naturalMm = pdf.getTextWidth(out) || widthMm;
      pdf.text(`${out} `, (line.left - origin.left) * mmPerPx, (line.top - origin.top) * mmPerPx, {
        baseline: "top",
        renderingMode: "invisible",
        horizontalScale: widthMm / naturalMm,
      });
      line = null;
    };
    for (const match of text.matchAll(/\S+/g)) {
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rect = range.getBoundingClientRect();
      if (line && Math.abs(rect.top - line.top) < 2) {
        line.text += ` ${match[0]}`;
        line.right = rect.right;
      } else {
        flush();
        line = { text: match[0], left: rect.left, top: rect.top, right: rect.right, height: rect.height };
      }
    }
    flush();
  }
}

type Props = {
  profile: Awaited<ReturnType<typeof getProfileData>>;
  experiences: Awaited<ReturnType<typeof getExperiencesData>>;
  extras: ResumeExtras;
};

const displayUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function PublicResumeViewer({ profile, experiences, extras }: Props) {
  const nameParts = profile.name.trim().split(/\s+/);
  const lastName = nameParts.length > 1 ? nameParts.pop() : "";
  const contact = [
    { text: profile.location },
    extras.phone && { text: extras.phone, href: `tel:${extras.phone.replace(/[^+\d]/g, "")}` },
    profile.email && { text: profile.email, href: `mailto:${profile.email}` },
    profile.linkedin && { text: displayUrl(profile.linkedin), href: profile.linkedin },
    profile.website && { text: displayUrl(profile.website), href: profile.website },
  ].filter((item) => item && item.text) as { text: string; href?: string }[];

  const sheetRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return;
    fitToPage(sheet);
    // Re-fit once web fonts finish loading, since they change text metrics.
    void document.fonts.ready.then(() => fitToPage(sheet));
  }, []);

  async function handleDownloadPdf() {
    const sheet = sheetRef.current;
    if (!sheet) return;
    await document.fonts.ready;
    const html2pdf = (await import("html2pdf.js")).default;
    const worker = html2pdf()
      .set({
        margin: 0,
        filename: `${profile.name.trim().replace(/\s+/g, "_")}_Resume.pdf`,
        image: { type: "jpeg", quality: 0.95 },
        enableLinks: true,
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      })
      .from(sheet)
      .toPdf();
    addTextLayer((await worker.get("pdf")) as jsPDF, sheet);
    await worker.save();
  }

  return (
    <div className="fade-in flex w-full flex-col gap-6">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Resume</h1>
          <p className="mt-1 text-slate-500 dark:text-slate-400">View and download my one-page resume.</p>
        </div>
        <button
          type="button"
          onClick={handleDownloadPdf}
          className="rounded-xl bg-blue-600 px-5 py-2.5 font-medium text-white shadow transition hover:bg-blue-700 active:scale-95"
        >
          Download as PDF
        </button>
      </div>

      <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-slate-100 p-2 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900">
        <div ref={sheetRef} className={`${styles.sheet} ${inter.className}`}>
          <aside className={styles.sidebar}>
            <h2 className={styles.name}>
              {nameParts.join(" ")}
              {lastName && <br />}
              {lastName}
            </h2>
            <p className={styles.title}>{profile.role}</p>

            <h3 className={styles.heading}>Contact</h3>
            <ul className={styles.plainList}>
              {contact.map((item) => (
                <li key={item.text}>{item.href ? <a href={item.href}>{item.text}</a> : item.text}</li>
              ))}
            </ul>

            <h3 className={styles.heading}>Skills</h3>
            {extras.skills.map((group) => (
              <div key={group.label} className={styles.group}>
                <div className={styles.groupLabel}>{group.label}</div>
                <div>{group.value}</div>
              </div>
            ))}

            <h3 className={styles.heading}>Education</h3>
            {extras.education.map((item) => (
              <div key={item.degree} className={styles.group}>
                <div className={styles.groupLabel}>{item.degree}</div>
                <div>{item.school}</div>
                <div>{item.period}</div>
              </div>
            ))}

            <h3 className={styles.heading}>Highlights</h3>
            <ul className={styles.plainList}>
              {extras.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>

          <main className={styles.main}>
            <h3 className={styles.heading}>Profile</h3>
            <p>
              <RichText text={profile.summary} />
            </p>

            <h3 className={styles.heading}>Experience</h3>
            {experiences.map((job) => (
              <section key={`${job.title}-${job.role}`}>
                <div className={styles.entryHead}>
                  <span className={styles.company}>{job.title}</span>
                  <span className={styles.period}>{job.period}</span>
                </div>
                <div className={styles.role}>{job.role}</div>
                <ul className={styles.bullets}>
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>
                      <RichText text={bullet} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <h3 className={styles.heading}>Projects</h3>
            <ul className={styles.bullets}>
              {extras.projects.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>

            <h3 className={styles.heading}>Publications</h3>
            <ul className={styles.bullets}>
              {extras.publications.map((item) => (
                <li key={item}>
                  <RichText text={item} />
                </li>
              ))}
            </ul>
          </main>
        </div>
      </div>
    </div>
  );
}
