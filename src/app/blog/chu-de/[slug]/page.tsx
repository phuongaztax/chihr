import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogExplorer from "@/components/blocks/BlogExplorer";
import { Icon } from "@/components/ui/Icon";
import { loadContent } from "@/lib/content";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { categories } = await loadContent();
  const cat = categories.find((c: any) => c.slug === slug) as any;
  if (!cat) return { title: "Chuyên đề không tồn tại" };
  return { title: `Blog nhân sự — ${cat.name}`, description: cat.description };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const { posts, categories } = await loadContent();
  const cat = categories.find((c: any) => c.slug === slug) as any;

  if (!cat) notFound();

  const count = posts.filter((p: any) => p.category?.slug === slug).length;

  return (
    <div>
      <section className="grain relative overflow-hidden border-b border-line grad-deep text-paper-soft">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
          <nav className="flex items-center gap-2 text-[0.82rem] text-mint/75">
            <Link href="/" className="hover:text-paper-soft">Trang chủ</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-paper-soft">Blog nhân sự</Link>
            <span>/</span>
            <span className="text-amber-soft">{cat.name}</span>
          </nav>
          <h1 className="font-display mt-5 text-[2.4rem] leading-tight sm:text-[3.1rem]">{cat.name}</h1>
          <p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-mint/85">{cat.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-[0.85rem] text-mint/75">
            <span className="flex items-center gap-2 rounded-full bg-paper-soft/10 px-3.5 py-1.5">
              <Icon name="doc" size={15} /> {count} bài viết
            </span>
            <span className="flex items-center gap-2 rounded-full bg-paper-soft/10 px-3.5 py-1.5">
              <Icon name="users" size={15} /> Đội chuyên môn nhiều chuyên ngành đảm nhận
            </span>
            <Link
              href="/tai-nguyen"
              className="link-arrow ml-auto inline-flex items-center gap-2 font-semibold text-amber-soft"
            >
              Tải mẫu biểu liên quan <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 py-12 sm:px-6">
        <BlogExplorer posts={posts as any} categories={categories as any} initialCategory={slug} />
      </div>
    </div>
  );
}
