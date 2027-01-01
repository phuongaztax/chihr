import { getCategories, getPosts, getServices } from "@/lib/repo";
import { categorySeed, postSeed } from "@/data/posts";
import { serviceSeed } from "@/data/services";
import type { PostWithCategory, } from "@/lib/repo";

const fallbackService = (s: (typeof serviceSeed)[number], i: number) => ({
  id: -(i + 1),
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
  hero: s.hero,
  relatedTags: s.relatedTags,
});

const fallbackPost = (p: (typeof postSeed)[number], i: number) => {
  const cat = categorySeed.find((c) => c.slug === p.category);
  return {
    id: -(i + 1),
    slug: p.slug,
    title: p.title,
    dek: p.dek,
    excerpt: p.excerpt,
    content: p.content,
    coverUrl: p.coverUrl,
    coverCredit: p.coverCredit,
    categoryId: i,
    author: p.author,
    authorRole: p.authorRole,
    authorNote: p.authorNote,
    tags: p.tags,
    publishedAt: new Date(p.publishedAt),
    updatedAt: p.updatedAt ? new Date(p.updatedAt) : null,
    readingMinutes: p.readingMinutes,
    featured: !!p.featured,
    pinned: !!p.pinned,
    viewCount: 320 + i * 47,
    category: cat ? { id: i, slug: cat.slug, name: cat.name, accent: cat.accent, description: cat.description } : null,
  };
};

export type HomeContent = Awaited<ReturnType<typeof loadContent>>;
export type LoadedPost = PostWithCategory | ReturnType<typeof fallbackPost>;

export async function loadContent() {
  let dbServices: any[] = [];
  let dbPosts: any[] = [];
  let dbCats: any[] = [];

  try {
    [dbServices, dbPosts, dbCats] = await Promise.all([getServices(), getPosts({ limit: 40 }), getCategories()]);
  } catch {
    dbServices = [];
    dbPosts = [];
    dbCats = [];
  }

  const services = dbServices.length ? dbServices : serviceSeed.map(fallbackService);
  const posts = dbPosts.length
    ? dbPosts
    : [...postSeed].map(fallbackPost).sort(
        (a, b) =>
          Number(b.pinned) - Number(a.pinned) ||
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      );

  const categories = dbCats.length
    ? dbCats.map((c) => ({ ...c, count: posts.filter((p) => p.category?.slug === c.slug).length }))
    : categorySeed.map((c, i) => ({
        id: i,
        slug: c.slug,
        name: c.name,
        description: c.description,
        accent: c.accent,
        count: posts.filter((p) => p.category?.slug === c.slug).length,
      }));

  const featured = posts.find((p) => p.pinned) ?? posts[0];
  const rest = posts.filter((p) => p.id !== featured?.id);

  return {
    services,
    posts,
    categories,
    featured,
    recent: rest.slice(0, 4),
    trending: [...rest].sort((a: any, b: any) => b.viewCount - a.viewCount).slice(0, 5),
  };
}

export const serialize = <T,>(value: T): T => JSON.parse(JSON.stringify(value));
