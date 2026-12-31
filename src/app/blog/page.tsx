import Link from "next/link";
import BlogExplorer from "@/components/blocks/BlogExplorer";
import { PostFeature } from "@/components/blocks/PostCard";
import { Icon } from "@/components/ui/Icon";
import { loadContent } from "@/lib/content";
import { formatLongDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blog nhân sự — tin tức, chính sách và nghiệp vụ mới nhất",
  description:
    "Cập nhật luật lao động, tiền lương, bảo hiểm xã hội, thuế TNCN, tuyển dụng và quản trị nhân sự cho doanh nghiệp Việt. Kèm mẫu biểu và checklist việc phải làm.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const { q, category } = await searchParams;
  const { posts, categories, featured, trending } = await loadContent();
  const list = posts.filter((p: any) => p.id !== featured?.id);

  return (
    <div>
      {/* masthead */}
      <section className="grain relative overflow-hidden border-b border-line grad-dark text-paper-soft">
        <div className="rule-grid pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-paper-soft/15 pb-8">
            <div>
              <p className="eyebrow flex items-center gap-2 text-amber-soft">
                <span className="pulse-dot h-2 w-2 rounded-full bg-brass" /> Bảng tin Chị HR ·
                cập nhật {formatLongDate(new Date())}
              </p>
              <h1 className="font-display mt-3 text-[2.6rem] leading-[1.05] sm:text-[3.4rem]">
                Tin nhân sự <em className="text-mint not-italic">mới nhất</em> cho
                <br className="hidden sm:block" /> người làm HR Việt
              </h1>
            </div>
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-mint/80">
              Nghị định – thông tư mới, ngưỡng lương – thuế thay đổi, nghiệp vụ xử lý tình huống và
              tài nguyên tải về. Mỗi bài đều có ví dụ số và danh sách việc cần làm.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {categories.map((c: any) => (
              <Link
                key={c.slug}
                href={`/blog/chu-de/${c.slug}`}
                className="rounded-full border border-paper-soft/25 px-4 py-2 text-[0.84rem] font-medium text-mint/85 transition-all hover:-translate-y-0.5 hover:border-brass hover:text-amber-soft"
              >
                {c.name} <span className="text-mint/65">({c.count})</span>
              </Link>
            ))}
            <Link
              href="/tai-nguyen"
              className="ml-auto inline-flex items-center gap-2 rounded-full bg-brass px-4 py-2 text-[0.84rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
            >
              <Icon name="doc" size={16} /> Tải mẫu biểu HR
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          {featured ? <PostFeature post={featured as any} /> : null}
          <div className="mt-10">
            <BlogExplorer
              posts={list as any}
              categories={categories as any}
              initialCategory={category ?? ""}
              initialQuery={q ?? ""}
            />
          </div>
        </div>

        <aside className="space-y-7 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-line bg-paper-soft p-6 shadow-card">
            <p className="eyebrow flex items-center gap-2">
              <Icon name="trend" size={15} className="text-clay" /> Đang được tìm nhiều
            </p>
            <ul className="mt-4 space-y-3.5">
              {trending.map((p: any, i: number) => (
                <li key={p.slug} className="flex gap-3">
                  <span className="font-display text-[1.1rem] leading-none text-brass/80">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="text-[0.88rem] font-medium leading-snug text-ink hover:text-forest"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-forest/20 bg-mint/30 p-6">
            <p className="eyebrow text-forest">Hỏi chuyên gia</p>
            <h3 className="font-display mt-2 text-[1.35rem] leading-tight text-ink">
              Tình huống của bạn chưa có trong bài viết?
            </h3>
            <p className="mt-2.5 text-[0.88rem] leading-relaxed text-ink-soft">
              Gửi mô tả ngắn, đội pháp chế và payroll trả lời trong một ngày làm việc. Hoàn toàn miễn
              phí, không cần hợp đồng.
            </p>
            <Link
              href="/lien-he"
              className="mt-4 inline-flex items-center gap-2 rounded-full grad-brand px-5 py-3 text-[0.86rem] font-semibold text-paper-soft"
            >
              Gửi câu hỏi <Icon name="arrow" size={16} />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
