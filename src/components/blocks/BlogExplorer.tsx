"use client";

import { useMemo, useState } from "react";
import { PostCard } from "@/components/blocks/PostCard";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { Icon } from "@/components/ui/Icon";
import { relativeDate } from "@/lib/format";

type P = {
  slug: string;
  title: string;
  dek: string;
  excerpt: string;
  coverUrl: string;
  author: string;
  publishedAt: string;
  readingMinutes: number;
  viewCount: number;
  pinned: boolean;
  tags: string[];
  category: { slug: string; name: string; accent: string } | null;
};

const SORTS = [
  { key: "new", label: "Mới nhất" },
  { key: "views", label: "Nhiều người đọc" },
  { key: "long", label: "Đọc sâu hơn" },
];

export default function BlogExplorer({
  posts,
  categories,
  initialCategory = "",
  initialQuery = "",
}: {
  posts: P[];
  categories: { slug: string; name: string }[];
  initialCategory?: string;
  initialQuery?: string;
}) {
  const [q, setQ] = useState(initialQuery);
  const [cat, setCat] = useState(initialCategory);
  const [sort, setSort] = useState("new");
  const [visible, setVisible] = useState(9);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = posts.filter((p) => {
      const okCat = !cat || p.category?.slug === cat;
      const okTerm =
        !term ||
        p.title.toLowerCase().includes(term) ||
        p.excerpt.toLowerCase().includes(term) ||
        p.dek.toLowerCase().includes(term) ||
        (p.tags ?? []).some((t) => t.toLowerCase().includes(term));
      return okCat && okTerm;
    });
    if (sort === "views") list = [...list].sort((a, b) => b.viewCount - a.viewCount);
    else if (sort === "long") list = [...list].sort((a, b) => b.readingMinutes - a.readingMinutes);
    else
      list = [...list].sort(
        (a, b) =>
          Number(b.pinned) - Number(a.pinned) ||
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
      );
    return list;
  }, [q, cat, sort, posts]);

  const shown = filtered.slice(0, visible);

  return (
    <div>
      <div className="sticky top-[68px] z-20 -mx-5 mb-8 border-y border-line bg-paper/95 px-5 py-4 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="flex flex-1 items-center gap-3 rounded-full border border-line bg-paper-soft px-4 py-2.5 focus-within:border-forest">
            <Icon name="search" size={18} className="text-ink-faint" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setVisible(9);
              }}
              placeholder="Tìm theo chủ đề: lương tối thiểu, thuế TNCN, sa thải, onboarding…"
              className="w-full bg-transparent text-[0.9rem] outline-none placeholder:text-ink-faint"
              aria-label="Tìm bài viết"
            />
            {q ? (
              <button type="button" onClick={() => setQ("")} aria-label="Xoá từ khoá">
                <Icon name="close" size={16} className="text-ink-faint hover:text-clay" />
              </button>
            ) : null}
          </label>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="eyebrow shrink-0">Sắp xếp</span>
            {SORTS.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setSort(s.key)}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-[0.82rem] font-medium transition-colors ${
                  sort === s.key
                    ? "border-forest grad-brand text-paper-soft"
                    : "border-line bg-paper-soft text-ink-soft hover:border-forest/50"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setCat("")}
            className={`rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors ${
              !cat ? "grad-dark text-paper-soft" : "bg-paper-deep text-ink-soft hover:bg-line"
            }`}
          >
            Tất cả ({posts.length})
          </button>
          {categories.map((c) => {
            const count = posts.filter((p) => p.category?.slug === c.slug).length;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => {
                  setCat(c.slug);
                  setVisible(9);
                }}
                className={`rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors ${
                  cat === c.slug
                    ? "grad-dark text-paper-soft"
                    : "bg-paper-deep text-ink-soft hover:bg-line"
                }`}
              >
                {c.name} ({count})
              </button>
            );
          })}
          <span className="ml-auto text-[0.8rem] text-ink-faint">
            {filtered.length} bài phù hợp · bài mới nhất:{" "}
            {posts[0]?.pinned ? "Đã ghim đầu trang" : `${posts[0]?.readingMinutes ?? 0} phút đọc`}
          </span>
        </div>
      </div>

      {shown.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-line bg-paper-soft p-12 text-center">
          <Icon name="search" size={30} className="mx-auto text-ink-faint" />
          <p className="mt-4 font-semibold text-ink">Chưa có bài viết khớp với bộ lọc</p>
          <p className="mx-auto mt-2 max-w-md text-[0.9rem] text-ink-soft">
            Thử từ khoá khác như “bảo hiểm”, “thử việc”, “phỏng vấn” — hoặc gửi câu hỏi để đội chuyên
            môn viết bài trả lời.
          </p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setCat("");
            }}
            className="mt-5 rounded-full grad-brand px-5 py-2.5 text-[0.85rem] font-semibold text-paper-soft"
          >
            Xoá bộ lọc
          </button>
        </div>
      )}

      {visible < filtered.length ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + 6)}
            className="group inline-flex items-center gap-2.5 rounded-full border border-forest/30 bg-paper-soft px-6 py-3.5 text-[0.9rem] font-semibold text-forest transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-paper-soft"
          >
            Xem thêm {Math.min(6, filtered.length - visible)} bài
            <Icon name="chevron" size={18} className="transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      ) : null}

      <div className="mt-14 grid items-center gap-6 rounded-3xl border border-line bg-paper-deep/60 p-7 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 className="font-display text-[1.5rem] text-ink">Không muốn bỏ sót văn bản mới</h3>
          <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
            Mỗi sáng thứ Hai, chúng tôi gửi tóm tắt những thay đổi về lương – bảo hiểm – luật lao động
            kèm checklist việc cần làm. Hơn 9.400 trưởng phòng nhân sự đang nhận bản tin này.
          </p>
        </div>
        <NewsletterForm tone="light" />
      </div>
    </div>
  );
}
