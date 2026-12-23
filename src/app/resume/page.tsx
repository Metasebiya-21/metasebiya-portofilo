import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PublicResumeViewer from "@/components/PublicResumeViewer";
import { getProfileData, getResumeProfilesData } from "@/lib/portfolio-store";

export const metadata = {
  title: "Resume | Metasebiya",
};

// ?v=<slug> picks a resume; the first one (lowest sort order) is the default.
export default async function ResumePage({ searchParams }: { searchParams: Promise<{ v?: string }> }) {
  const { v } = await searchParams;
  const [profile, resumes] = await Promise.all([getProfileData(), getResumeProfilesData()]);
  const resume = resumes.find((r) => r.slug === v) ?? resumes[0];

  const tab = (active: boolean) =>
    `rounded-lg px-3 py-1.5 font-medium transition ${active ? "bg-blue-600 text-white" : "text-slate-600 hover:bg-slate-200 dark:text-slate-300 dark:hover:bg-slate-800"}`;

  return (
    <div className="flex min-h-screen flex-col font-sans">
      <Header />
      <main className="flex-1 w-full px-4 py-8 pt-24 max-w-5xl mx-auto flex flex-col items-center gap-4">
        {resumes.length > 1 && (
          <nav aria-label="Resume version" className="flex flex-wrap gap-2 text-sm">
            {resumes.map((r) => (
              <Link
                key={r.slug}
                href={r === resumes[0] ? "/resume" : `/resume?v=${r.slug}`}
                className={tab(r === resume)}
                aria-current={r === resume ? "page" : undefined}
              >
                {r.label}
              </Link>
            ))}
          </nav>
        )}
        <PublicResumeViewer key={resume.slug} profile={profile} resume={resume} />
      </main>
      <Footer />
    </div>
  );
}
