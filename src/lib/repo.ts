import { and, desc, eq, ilike, or } from "drizzle-orm";
import { db } from "@/db";
import {
  applications,
  categories,
  jobs,
  leads,
  posts,
  services,
  subscribers,
} from "@/db/schema";
import type { Category, Job, Post, Service } from "@/db/schema";

export type PostWithCategory = Post & { category: Category | null };

const flat = (
  rows: { post: Post; category: Category | null }[],
): PostWithCategory[] => rows.map((r) => ({ ...r.post, category: r.category }));

export async function getPosts(
  opts: { limit?: number; category?: string; q?: string; exclude?: number } = {},
) {
  const conditions = [];
  if (opts.category) conditions.push(eq(categories.slug, opts.category));
  if (opts.q) {
    conditions.push(
      or(ilike(posts.title, `%${opts.q}%`), ilike(posts.excerpt, `%${opts.q}%`))!,
    );
  }

  const base = db
    .select({ post: posts, category: categories })
    .from(posts)
    .leftJoin(categories, eq(posts.categoryId, categories.id));

  const rows = await (conditions.length
    ? base.where(and(...conditions))
    : base)
    .orderBy(desc(posts.pinned), desc(posts.publishedAt))
    .limit(opts.limit ?? 40);

  return flat(rows).filter((p) => p.id !== opts.exclude);
}

export async function getPostBySlug(slug: string): Promise<PostWithCategory | null> {
  const rows = await db
    .select({ post: posts, category: categories })
    .from(posts)
    .leftJoin(categories, eq(posts.categoryId, categories.id))
    .where(eq(posts.slug, slug))
    .limit(1);
  return flat(rows)[0] ?? null;
}

/** Tăng lượt xem — không chặn người đọc nếu thống kê lỗi. */
export async function bumpViews(id: number) {
  try {
    await db
      .update(posts)
      .set({ viewCount: sql`${posts.viewCount} + 1` })
      .where(eq(posts.id, id));
  } catch {
    /* bỏ qua */
  }
}

export async function getCategories(): Promise<Category[]> {
  return db.select().from(categories).orderBy(asc(categories.id));
}

import { asc, sql } from "drizzle-orm";

export async function getServices(): Promise<Service[]> {
  return db.select().from(services).orderBy(asc(services.sortOrder));
}

export async function getServiceBySlug(slug: string) {
  const rows = await db.select().from(services).where(eq(services.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function getJobs(): Promise<Job[]> {
  return db.select().from(jobs).orderBy(desc(jobs.postedAt));
}

export async function getJobBySlug(slug: string) {
  const rows = await db.select().from(jobs).where(eq(jobs.slug, slug)).limit(1);
  return rows[0] ?? null;
}

export async function insertLead(input: {
  name: string;
  phone: string;
  email: string;
  company?: string | null;
  serviceSlug?: string | null;
  headcount?: string | null;
  message?: string | null;
  source?: string;
}) {
  const rows = await db
    .insert(leads)
    .values({
      name: input.name,
      phone: input.phone,
      email: input.email,
      company: input.company ?? null,
      serviceSlug: input.serviceSlug ?? null,
      headcount: input.headcount ?? null,
      message: input.message ?? null,
      source: input.source ?? "website",
    })
    .returning();
  return rows[0];
}

export async function countLeads() {
  const rows = await db.select({ n: sql<number>`count(*)::int` }).from(leads);
  return rows[0]?.n ?? 0;
}

export async function insertApplication(input: {
  jobSlug: string;
  name: string;
  phone: string;
  email: string;
  experience: string;
  expectedSalary?: number | null;
  note?: string | null;
}) {
  const rows = await db.insert(applications).values(input).returning();
  return rows[0];
}

export async function upsertSubscriber(email: string, frequency = "weekly") {
  const rows = await db
    .insert(subscribers)
    .values({ email, frequency })
    .onConflictDoNothing()
    .returning();
  return { subscribed: rows.length > 0, email };
}

export async function getStats() {
  const [p, s, j, l] = await Promise.all([
    db.select({ n: sql<number>`count(*)::int` }).from(posts),
    db.select({ n: sql<number>`count(*)::int` }).from(services),
    db.select({ n: sql<number>`count(*)::int` }).from(jobs),
    db.select({ n: sql<number>`count(*)::int` }).from(leads),
  ]);
  return {
    posts: p[0]?.n ?? 0,
    services: s[0]?.n ?? 0,
    jobs: j[0]?.n ?? 0,
    leads: l[0]?.n ?? 0,
  };
}
