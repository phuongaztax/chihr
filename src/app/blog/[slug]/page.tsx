import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReadingProgress, { TocNav } from "@/components/blocks/ReadingProgress";
import JsonLd from "@/components/ui/JsonLd";
import { PostCard } from "@/components/blocks/PostCard";
import ConsultForm from "@/components/blocks/ConsultForm";
import { BrandMark, Icon } from "@/components/ui/Icon";
import { Markdown, extractToc } from "@/lib/markdown";
import { loadContent } from "@/lib/content";
import { bumpViews } from "@/lib/repo";
import { formatLongDate, relativeDate, VND } from "@/lib/format";
import { serviceSeed } from "@/data/services";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { posts } = await loadContent();
  const post = posts.find((p: any) => p.slug === slug) as any;
  if (!post) return { title: "Bài viết không tồn tại" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [post.coverUrl] },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const { posts, services, categories } = await loadContent();
  const post = posts.find((p: any) => p.slug === slug) as any;

  if (!post) notFound();

  if (post.id > 0) void bumpViews(post.id);

  const toc = extractToc(post.content);
  const related = posts.filter((p: any) => p.slug !== post.slug && p.category?.slug === post.category?.slug).slice(0, 3);
  const fallbackRelated = posts.filter((p: any) => p.slug !== post.slug).slice(0, 3);
  const list = related.length ? related : fallbackRelated;
  const idx = posts.findIndex((p: any) => p.slug === post.slug);
  const prev = posts[idx - 1] as any;
  const next = posts[idx + 1] as any;
  const linkService =
    (services as any[]).find((s) => (post.tags ?? []).some((t: string) => s.title.toLowerCase().includes(t.toLowerCase()))) ??
    serviceSeed.find((s) => post.title.toLowerCase().includes(s.title.split(" ")[0].toLowerCase()));

  return (
    <article>
      <ReadingProgress />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: post.title,
          description: post.excerpt,
          image: post.coverUrl,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt ?? post.publishedAt,
          inLanguage: "vi-VN",
          author: { "@type": "Person", name: post.author, jobTitle: post.authorRole },
          publisher: {
            "@type": "Organization",
            name: "Chị HR",
            logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/chi-hr-logo.svg` },
          },
          mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
        }}
      />

      {/* cover */}
      <header className="grain relative overflow-hidden grad-dark">
        <img
          src={post.coverUrl}
          alt={post.title}
          className="kenburns absolute inset-0 h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/35" />
        <div className="relative mx-auto max-w-[860px] px-5 pb-14 pt-16 sm:px-6">
          <nav className="flex flex-wrap items-center gap-2 text-[0.8rem] text-mint/70">
            <Link href="/" className="hover:text-paper-soft">Trang chủ</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-paper-soft">Blog nhân sự</Link>
            <span>/</span>
            <Link href={`/blog/chu-de/${post.category?.slug ?? ""}`} className="hover:text-paper-soft">
              {post.category?.name}
            </Link>
          </nav>
          <h1 className="font-display mt-5 text-[2.1rem] leading-[1.12] text-paper-soft sm:text-[2.9rem]">
            {post.title}
          </h1>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-mint/85">{post.dek}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.84rem] text-mint/75">
            <span className="flex items-center gap-2">
              <BrandMark className="h-8 w-8 rounded-full" />
              {post.author} · {post.authorRole}
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="calendar" size={15} /> {formatLongDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="clock" size={15} /> {post.readingMinutes} phút đọc
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="spark" size={15} /> {VND(post.viewCount)} lượt xem
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <div className="mb-9 grid gap-3 rounded-2xl border border-line bg-paper-soft p-6 sm:grid-cols-3">
            {[
              { k: "Căn cứ", v: post.tags?.slice(0, 2).join(" · ") ?? "Văn bản hiện hành", icon: "doc" as const },
              { k: "Áp dụng từ", v: relativeDate(post.publishedAt) === "Hôm nay" ? "Kỳ tính thuế 2026" : "Hiện hành", icon: "calendar" as const },
              { k: "Đối tượng", v: "Doanh nghiệp 15–1.500 lao động", icon: "users" as const },
            ].map((b) => (
              <div key={b.k} className="flex items-start gap-3">
                <Icon name={b.icon} size={18} className="mt-0.5 shrink-0 text-forest" />
                <div>
                  <p className="text-[0.8rem] uppercase tracking-wider text-ink-faint">{b.k}</p>
                  <p className="mt-0.5 text-[0.88rem] font-medium leading-snug text-ink">{b.v}</p>
                </div>
              </div>
            ))}
          </div>

          <Markdown content={post.content} />

          <div className="mt-10 flex flex-wrap gap-2">
            {(post.tags ?? []).map((t: string) => (
              <span key={t} className="rounded-full border border-line bg-paper-soft px-3 py-1.5 text-[0.8rem] text-ink-soft">
                #{t}
              </span>
            ))}
          </div>

          {/* author box */}
          <div className="mt-10 flex flex-col gap-5 rounded-3xl border border-line bg-paper-deep/50 p-6 sm:flex-row">
            <BrandMark className="h-16 w-16 shrink-0 rounded-2xl" />
            <div>
              <p className="font-semibold text-ink">{post.author}</p>
              <p className="text-[0.85rem] text-forest">{post.authorRole}</p>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">{post.authorNote}</p>
              <p className="mt-3 text-[0.8rem] text-ink-faint">
                Bài viết nằm trong chuỗi nghiệp vụ của bản tin “Chị HR” — tóm tắt chính sách mới và việc
                phòng nhân sự phải làm.{" "}
                <Link href="/blog" className="font-semibold text-forest hover:underline">
                  Xem tất cả bài viết
                </Link>
              </p>
            </div>
          </div>

          {/* prev / next */}
          <nav className="mt-10 grid gap-4 sm:grid-cols-2">
            {prev ? (
              <Link href={`/blog/${prev.slug}`} className="card-tilt group rounded-2xl border border-line bg-paper-soft p-5">
                <span className="eyebrow flex items-center gap-1.5">
                  <Icon name="arrow" size={14} className="rotate-180" /> Bài trước
                </span>
                <p className="mt-2 text-[0.95rem] font-semibold leading-snug text-ink group-hover:text-forest">
                  {prev.title}
                </p>
              </Link>
            ) : null}
            {next ? (
              <Link href={`/blog/${next.slug}`} className="card-tilt group rounded-2xl border border-line bg-paper-soft p-5 sm:text-right">
                <span className="eyebrow flex items-center gap-1.5 sm:justify-end">
                  Bài tiếp theo <Icon name="arrow" size={14} />
                </span>
                <p className="mt-2 text-[0.95rem] font-semibold leading-snug text-ink group-hover:text-forest">
                  {next.title}
                </p>
              </Link>
            ) : null}
          </nav>
        </div>

        {/* sticky rail */}
        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          {toc.length > 2 ? <TocNav items={toc} /> : null}
          <div className="rounded-2xl border border-line bg-paper-soft p-5">
            <p className="eyebrow">Dịch vụ liên quan</p>
            <Link
              href={`/dich-vu/${linkService?.slug ?? "dich-vu-payroll"}`}
              className="mt-3 flex items-center justify-between gap-3 text-[0.92rem] font-semibold text-ink hover:text-forest"
            >
              {linkService?.title ?? "Dịch vụ payroll & bảo hiểm"}
              <Icon name="arrow" size={16} />
            </Link>
            <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-soft">
              {linkService?.tagline ?? "Chốt bảng lương đúng hẹn, không sai sót."}
            </p>
          </div>
          <ConsultForm
            compact
            title="Nhận bản tin & tư vấn"
            note="Để lại số, chúng tôi gửi thêm hướng dẫn áp dụng cho doanh nghiệp của bạn."
            source={`blog-${post.slug}`}
            serviceOptions={(services as any[]).map((s) => ({ slug: s.slug, title: s.title }))}
          />
        </aside>
      </div>

      {/* related */}
      <section className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-6">
        <h2 className="font-display text-[1.7rem] text-ink">Bài viết cùng chuyên mục</h2>
        <p className="mt-2 text-[0.92rem] text-ink-soft">
          Đọc tiếp trong chuyên đề <Link href={`/blog/chu-de/${post.category?.slug ?? ""}`} className="font-semibold text-forest hover:underline">{post.category?.name}</Link>.
        </p>
        <div className="mt-7 grid gap-6 md:grid-cols-3">
          {list.map((p: any) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </article>
  );
}
