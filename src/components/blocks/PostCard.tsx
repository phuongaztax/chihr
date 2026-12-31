import Link from "next/link";
import { BrandMark, Icon } from "@/components/ui/Icon";
import { formatLongDate, relativeDate } from "@/lib/format";

type Cat = { slug: string; name: string; accent: string } | null;
type Card = {
  slug: string;
  title: string;
  dek: string;
  excerpt: string;
  coverUrl: string;
  coverCredit?: string;
  author: string;
  authorRole?: string;
  publishedAt: string | Date;
  readingMinutes: number;
  viewCount?: number;
  pinned?: boolean;
  category: Cat;
};

const accentBg: Record<string, string> = {
  forest: "grad-brand text-paper-soft",
  brass: "bg-brass text-paper-soft",
  jade: "bg-jade text-paper-soft",
  clay: "bg-clay text-paper-soft",
};

export function CategoryChip({ cat, ghost = false }: { cat: Cat; ghost?: boolean }) {
  if (!cat) return null;
  return (
    <Link
      href={`/blog/chu-de/${cat.slug}`}
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.8rem] font-semibold uppercase tracking-[0.12em] transition-transform hover:-translate-y-0.5 ${
        ghost
          ? "border border-paper-soft/40 text-paper-soft hover:bg-paper-soft hover:text-ink"
          : accentBg[cat.accent] ?? "grad-brand text-paper-soft"
      }`}
    >
      {cat.name}
    </Link>
  );
}

export function PostCard({ post, showCover = true }: { post: Card; showCover?: boolean }) {
  return (
    <article className="card-tilt group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper-soft shadow-card">
      {showCover ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Link href={`/blog/${post.slug}`} className="block h-full">
            <img
              src={post.coverUrl}
              alt={post.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.07]"
            />
          </Link>
          <span className="absolute left-3 top-3">
            <CategoryChip cat={post.category} ghost />
          </span>
          {post.pinned ? (
            <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-ink/85 px-2.5 py-1 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-amber-soft">
              Đã ghim
            </span>
          ) : null}
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-[0.8rem] text-ink-faint">
          <time dateTime={new Date(post.publishedAt).toISOString()}>
            {formatLongDate(post.publishedAt)}
          </time>
          <span className="h-1 w-1 rounded-full bg-line" />
          <span className="flex items-center gap-1">
            <Icon name="clock" size={13} /> {post.readingMinutes} phút
          </span>
        </div>
        <h3 className="mt-2.5 text-[1.12rem] font-semibold leading-snug text-ink">
          <Link href={`/blog/${post.slug}`} className="hover:text-forest">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[0.9rem] leading-relaxed text-ink-soft">
          {post.dek || post.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="flex items-center gap-2 text-[0.8rem] text-ink-faint">
            <BrandMark className="h-7 w-7 rounded-full" />
            {post.author}
          </span>
          <Link
            href={`/blog/${post.slug}`}
            className="link-arrow flex items-center gap-1.5 text-[0.8rem] font-semibold text-forest"
          >
            Đọc tiếp <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function PostRow({ post, index }: { post: Card & { publishedAt: any }; index: number }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group grid grid-cols-[auto_1fr] items-start gap-4 border-b border-line py-4 transition-colors hover:border-forest/40 sm:grid-cols-[auto_1fr_auto]"
    >
      <span className="font-display text-[1.4rem] leading-none text-brass/70">
        {String(index + 1).padStart(2, "0")}
      </span>
      <span>
        <span className="block text-[0.98rem] font-semibold leading-snug text-ink group-hover:text-forest">
          {post.title}
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-2 text-[0.8rem] text-ink-faint">
          <span>{post.category?.name}</span>
          <span className="h-1 w-1 rounded-full bg-line" />
          <span>{relativeDate(post.publishedAt)}</span>
          <span className="h-1 w-1 rounded-full bg-line" />
          <span>{post.viewCount ?? 0} lượt xem</span>
        </span>
      </span>
      <span className="hidden shrink-0 text-ink-faint transition-transform group-hover:translate-x-1 sm:block">
        <Icon name="arrow" size={18} />
      </span>
    </Link>
  );
}

export function PostFeature({ post }: { post: Card }) {
  return (
    <article className="group relative grid overflow-hidden rounded-[2rem] border border-line grad-dark text-paper-soft shadow-lift md:grid-cols-2">
      <div className="relative min-h-[280px] overflow-hidden">
        <img
          src={post.coverUrl}
          alt={post.title}
          className="kenburns absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent md:bg-gradient-to-r md:from-transparent md:via-ink/20 md:to-ink/85" />
      </div>
      <div className="relative flex flex-col justify-center gap-4 p-7 sm:p-9">
        <div className="flex items-center gap-3">
          <CategoryChip cat={post.category} ghost />
          <span className="text-[0.8rem] text-mint/70">
            Cập nhật {formatLongDate(post.publishedAt)}
          </span>
        </div>
        <h3 className="font-display text-[1.7rem] leading-tight sm:text-[2.05rem]">
          <Link href={`/blog/${post.slug}`} className="hover:text-amber-soft">
            {post.title}
          </Link>
        </h3>
        <p className="text-[0.95rem] leading-relaxed text-mint/85">{post.dek}</p>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-[0.8rem] text-mint/70">
          <span>{post.author}</span>
          <span className="flex items-center gap-1.5">
            <Icon name="clock" size={14} /> {post.readingMinutes} phút đọc
          </span>
          <Link
            href={`/blog/${post.slug}`}
            className="link-arrow ml-auto inline-flex items-center gap-2 rounded-full bg-brass px-4 py-2.5 text-[0.85rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
          >
            Đọc bài <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}
