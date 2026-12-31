import { sql } from "drizzle-orm";
import { db } from "@/db";
import { categories, jobs, posts, services } from "@/db/schema";
import { categorySeed, jobsSeed, postSeed } from "@/data/posts";
import { serviceSeed } from "@/data/services";

/** Xoá bài viết, dịch vụ, việc làm, chuyên mục rồi nạp lại dữ liệu mẫu. */
export async function seedDatabase() {
  await db.execute(
    sql`truncate table ${posts}, ${services}, ${jobs}, ${categories} restart identity cascade`,
  );

  const catRows = await db
    .insert(categories)
    .values(
      categorySeed.map((c) => ({
        slug: c.slug,
        name: c.name,
        description: c.description,
        accent: c.accent,
      })),
    )
    .returning();

  const catId = new Map(catRows.map((c) => [c.slug, c.id]));

  await db.insert(services).values(
    serviceSeed.map((s, i) => ({
      slug: s.slug,
      title: s.title,
      tagline: s.tagline,
      excerpt: s.excerpt,
      icon: s.icon,
      priceFrom: s.priceFrom,
      priceUnit: s.priceUnit,
      setupFee: s.setupFee,
      sla: s.sla,
      highlights: s.highlights,
      intro: s.intro,
      deliverables: s.deliverables,
      process: s.process,
      faq: s.faq,
      metrics: s.metrics,
      sortOrder: i,
    })),
  );

  await db.insert(posts).values(
    postSeed.map((p) => ({
      slug: p.slug,
      title: p.title,
      dek: p.dek,
      excerpt: p.excerpt,
      content: p.content,
      coverUrl: p.coverUrl,
      coverCredit: p.coverCredit,
      categoryId: catId.get(p.category) ?? null,
      author: p.author,
      authorRole: p.authorRole,
      authorNote: p.authorNote,
      tags: p.tags,
      publishedAt: new Date(p.publishedAt),
      updatedAt: p.updatedAt ? new Date(p.updatedAt) : null,
      readingMinutes: p.readingMinutes,
      featured: !!p.featured,
      pinned: !!p.pinned,
      viewCount: 120 + Math.floor(Math.random() * 900),
    })),
  );

  await db.insert(jobs).values(
    jobsSeed.map((j) => ({
      slug: j.slug,
      title: j.title,
      department: j.department,
      location: j.location,
      level: j.level,
      salaryMin: j.salaryMin,
      salaryMax: j.salaryMax,
      employmentType: j.employmentType,
      summary: j.summary,
      responsibilities: j.responsibilities,
      requirements: j.requirements,
      perks: j.perks,
      postedAt: new Date(j.postedAt),
      closingAt: new Date(j.closingAt),
    })),
  );

  return { categories: catRows.length, posts: postSeed.length, services: serviceSeed.length, jobs: jobsSeed.length };
}
