/**
 * Push the content in src/content/* into the database the live site reads from.
 *
 * Non-destructive: nothing is deleted.
 *  - Profile row 1 and the resume profiles in src/content/resume.ts are upserted by slug (others are kept).
 *  - Experiences: matched by title+role and updated (or created); ones not in src/content are hidden.
 *  - Projects: upserted by title; projects not in src/content/projects.ts are hidden.
 *  - Categories and tech stacks are upserted and linked.
 *
 * Usage: npm run db:sync-content   (needs DATABASE_URL, e.g. from .env.local)
 */
import { PrismaClient } from "@prisma/client";
import Redis from "ioredis";
import { profile } from "../src/content/profile";
import { experiences } from "../src/content/experience";
import { projects } from "../src/content/projects";
import { aboutContent } from "../src/content/about";
import { resumeProfiles } from "../src/content/resume";

const prisma = new PrismaClient();

async function main() {
  const profileData = {
    name: profile.name,
    brandName: profile.brandName,
    role: profile.role,
    headline: profile.headline,
    location: profile.location,
    email: profile.email,
    linkedin: profile.linkedin,
    github: profile.github,
    website: profile.website,
    contactIntro: profile.contactIntro,
    summary: profile.summary,
  };

  await prisma.$transaction(
    async (tx) => {
      for (const resume of resumeProfiles) {
        await tx.resumeProfile.upsert({ where: { slug: resume.slug }, update: resume, create: resume });
      }
      await tx.profile.upsert({ where: { id: 1 }, update: profileData, create: { id: 1, ...profileData } });

      const categoryNames = new Set<string>([
        ...projects.map((p) => p.category),
        ...aboutContent.skillGroups.map((g) => g.label),
      ]);
      for (const name of categoryNames) {
        await tx.category.upsert({ where: { name }, update: {}, create: { name } });
      }
      const categoryId = new Map((await tx.category.findMany()).map((c) => [c.name, c.id]));

      const techNames = new Set<string>([
        ...projects.flatMap((p) => p.tags),
        ...experiences.flatMap((e) => e.techStacks),
      ]);
      for (const name of techNames) {
        await tx.techStack.upsert({ where: { name }, update: {}, create: { name } });
      }
      for (const group of aboutContent.skillGroups) {
        for (const skill of group.skills) {
          await tx.techStack.upsert({
            where: { name: skill },
            update: { categoryId: categoryId.get(group.label) },
            create: { name: skill, categoryId: categoryId.get(group.label) },
          });
        }
      }
      const techId = new Map((await tx.techStack.findMany()).map((t) => [t.name, t.id]));

      // Match existing rows by title+role so re-running the sync updates them instead of piling up copies.
      const existing = await tx.experience.findMany({ orderBy: { id: "asc" } });
      const keptIds: number[] = [];
      for (const [index, item] of experiences.entries()) {
        const data = { period: item.period, bullets: item.bullets, sortOrder: index, visibleToPublic: true };
        const match = existing.find((e) => e.title === item.title && e.role === item.role && !keptIds.includes(e.id));
        const row = match
          ? await tx.experience.update({ where: { id: match.id }, data })
          : await tx.experience.create({ data: { title: item.title, role: item.role, ...data } });
        keptIds.push(row.id);
        await tx.experienceTech.deleteMany({ where: { experienceId: row.id } });
        await tx.experienceTech.createMany({
          data: item.techStacks.map((name) => ({ experienceId: row.id, techStackId: techId.get(name)! })),
          skipDuplicates: true,
        });
      }
      await tx.experience.updateMany({ where: { id: { notIn: keptIds } }, data: { visibleToPublic: false } });

      const titles = projects.map((p) => p.title);
      await tx.project.updateMany({ where: { title: { notIn: titles } }, data: { visibleToPublic: false } });
      for (const [index, item] of projects.entries()) {
        const data = {
          categoryId: categoryId.get(item.category)!,
          summary: item.summary,
          description: item.summary,
          link: item.link || null,
          visibleToPublic: true,
          sortOrder: index,
        };
        const row = await tx.project.upsert({
          where: { title: item.title },
          update: data,
          create: { title: item.title, images: [], ...data },
        });
        await tx.projectTech.deleteMany({ where: { projectId: row.id } });
        await tx.projectTech.createMany({
          data: item.tags.map((name) => ({ projectId: row.id, techStackId: techId.get(name)! })),
          skipDuplicates: true,
        });
      }
    },
    { timeout: 60000 },
  );

  if (process.env.REDIS_URL) {
    const redis = new Redis(process.env.REDIS_URL, { lazyConnect: true, maxRetriesPerRequest: 1 });
    try {
      await redis.connect();
      const keys = await redis.keys("portfolio:*");
      if (keys.length) await redis.del(...keys);
      console.log(`Cleared ${keys.length} cached keys.`);
    } catch (error) {
      console.warn("Could not clear Redis cache (it expires within 5 minutes):", error);
    } finally {
      redis.disconnect();
    }
  }

  console.log("Content synced. Experiences and projects not in src/content were hidden, not deleted.");
}

main()
  .catch((error) => {
    console.error("Sync failed:", error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
