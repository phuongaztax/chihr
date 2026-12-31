import { NextResponse } from "next/server";
import { getPosts } from "@/lib/repo";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = Math.min(Number(searchParams.get("limit") ?? 20) || 20, 60);
  const category = searchParams.get("category") ?? undefined;
  const q = searchParams.get("q") ?? undefined;

  try {
    const rows = await getPosts({ limit, category, q });
    return NextResponse.json({
      total: rows.length,
      posts: rows.map((p) => ({
        slug: p.slug,
        title: p.title,
        dek: p.dek,
        excerpt: p.excerpt,
        coverUrl: p.coverUrl,
        coverCredit: p.coverCredit,
        author: p.author,
        authorRole: p.authorRole,
        tags: p.tags,
        publishedAt: p.publishedAt,
        readingMinutes: p.readingMinutes,
        featured: p.featured,
        pinned: p.pinned,
        viewCount: p.viewCount,
        category: p.category
          ? { slug: p.category.slug, name: p.category.name, accent: p.category.accent }
          : null,
      })),
    });
  } catch (error) {
    console.error("API posts:", error);
    return NextResponse.json(
      { error: "Không tải được bài viết" },
      { status: 500 },
    );
  }
}
