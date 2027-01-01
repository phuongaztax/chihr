import type { MetadataRoute } from "next";
import { loadContent } from "@/lib/content";
import { categorySeed, jobsSeed } from "@/data/posts";
import { JOBS_OPEN, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const BASE = SITE_URL;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { posts, services } = await loadContent();

  return [
    { url: BASE, changeFrequency: "daily", priority: 1 },
    { url: `${BASE}/dich-vu`, changeFrequency: "weekly", priority: 0.9 },
    ...services.map((s) => ({
      url: `${BASE}/dich-vu/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${BASE}/blog`, changeFrequency: "daily", priority: 0.9 },
    ...categorySeed.map((c) => ({
      url: `${BASE}/blog/chu-de/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...posts.map((p) => ({
      url: `${BASE}/blog/${p.slug}`,
      lastModified: p.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: `${BASE}/bang-gia`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/cong-cu`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/cong-cu/tinh-luong`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/cong-cu/thoi-gian-dong-bhxh`, changeFrequency: "monthly", priority: 0.7 },
    ...(JOBS_OPEN ? [{ url: `${BASE}/tuyen-dung`, changeFrequency: "weekly" as const, priority: 0.7 }] : []),
    ...(JOBS_OPEN ? jobsSeed : []).map((j) => ({
      url: `${BASE}/tuyen-dung/${j.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.5,
    })),
    { url: `${BASE}/van-ban-luat`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${BASE}/tai-nguyen`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE}/ve-chung-toi`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${BASE}/lien-he`, changeFrequency: "yearly", priority: 0.6 },
  ];
}
