"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ConsultForm from "@/components/blocks/ConsultForm";
import { PostCard, PostFeature, PostRow } from "@/components/blocks/PostCard";
import { Icon, type IconKey } from "@/components/ui/Icon";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { VND } from "@/lib/format";
import { useCountUp } from "@/lib/hooks";
import { EMAIL, PHONE } from "@/lib/site";

/* ------------------------------------------------------------------ */
function Counter({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) {
  const { ref, value: shown } = useCountUp(value);
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {VND(shown)}
      {suffix}
    </span>
  );
}

/* ------------------------------------------------------------------ */
export function TrustStrip({ tags }: { tags: string[] }) {
  return (
    <section className="border-b border-line bg-paper-soft/70">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-md text-[0.9rem] leading-relaxed text-ink-soft">
          Được tin cậy bởi doanh nghiệp <strong className="text-ink">sản xuất, bán lẻ, logistics, FDI</strong>{" "}
          tại 18 tỉnh thành — từ 15 đến 3.000 lao động.
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-[0.8rem] font-medium text-ink-soft transition-colors hover:border-forest hover:text-forest"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
type Svc = {
  slug: string;
  title: string;
  tagline: string;
  excerpt: string;
  icon: IconKey;
  priceFrom: number;
  priceUnit: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
};

export function ServiceTabs({ items }: { items: Svc[] }) {
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];

  return (
    <section id="dich-vu" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Dịch vụ nhân sự"
        title={
          <>
            Bảy nhóm dịch vụ, <span className="text-grad">một đầu mối</span> phụ trách
          </>
        }
        lead="Bạn chọn từng phần việc hoặc thuê trọn gói. Dù theo cách nào, vẫn có một người chịu trách nhiệm chính và đường dây nóng phản hồi trong 4 giờ làm việc."
        action={
          <Link
            href="/dich-vu"
            className="link-arrow inline-flex items-center gap-2 rounded-full border border-forest/30 px-5 py-3 text-[0.88rem] font-semibold text-forest transition-colors hover:bg-ink hover:text-paper-soft"
          >
            So sánh chi tiết <Icon name="arrow" size={17} />
          </Link>
        }
      />

      <div className="mt-10 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <ul className="flex gap-2 overflow-x-auto no-scrollbar pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
          {items.map((s, i) => (
            <li key={s.slug} className="shrink-0 lg:shrink">
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`group flex w-full items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all ${
                  active === i
                    ? "border-forest grad-brand text-paper-soft shadow-card"
                    : "border-line bg-paper-soft text-ink hover:border-forest/40"
                }`}
              >
                <Icon
                  name={s.icon ?? "spark"}
                  size={20}
                  className={active === i ? "text-amber-soft" : "text-forest"}
                />
                <span className="whitespace-nowrap text-[0.9rem] font-semibold lg:whitespace-normal">
                  {s.title}
                </span>
                <span
                  className={`ml-auto hidden text-[0.8rem] font-medium lg:block ${
                    active === i ? "text-paper-soft" : "text-ink-faint"
                  }`}
                >
                  0{i + 1}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {current ? (
          <div className="relative overflow-hidden rounded-3xl border border-line bg-paper-soft p-7 shadow-card sm:p-9">
            <div className="dot-grid pointer-events-none absolute -right-16 -top-16 h-64 w-64 opacity-50" />
            <div className="relative grid gap-8 md:grid-cols-[1.35fr_1fr]">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                  <Icon name={current.icon ?? "spark"} size={24} />
                </span>
                <h3 className="font-display mt-4 text-[1.75rem] leading-tight text-ink">{current.title}</h3>
                <p className="mt-1.5 text-[0.95rem] font-medium text-brass">{current.tagline}</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">{current.excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Link
                    href={`/dich-vu/${current.slug}`}
                    className="inline-flex items-center gap-2 rounded-full grad-brand px-5 py-3 text-[0.88rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
                  >
                    Xem chi tiết dịch vụ <Icon name="arrow" size={16} />
                  </Link>
                  <Link
                    href="/bang-gia"
                    className="text-[0.88rem] font-semibold text-ink-soft underline-offset-4 hover:text-forest hover:underline"
                  >
                    Bảng giá & điều khoản
                  </Link>
                </div>
              </div>
              <div className="rounded-2xl border border-line bg-paper p-5">
                <p className="eyebrow">Bao gồm</p>
                <ul className="mt-3 space-y-2.5">
                  {current.highlights.slice(0, 4).map((h) => (
                    <li key={h} className="flex gap-2.5 text-[0.86rem] leading-snug text-ink-soft">
                      <Icon name="check" size={16} className="mt-0.5 shrink-0 text-jade" />
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-4">
                  <div>
                    <p className="text-[0.8rem] uppercase tracking-wider text-ink-faint">Chi phí từ</p>
                    <p className="font-display text-lg text-forest">
                      {VND(current.priceFrom)}
                      <span className="ml-1 text-[0.8rem] font-normal text-ink-soft">{current.priceUnit}</span>
                    </p>
                  </div>
                  {(current.metrics ?? []).slice(0, 1).map((m) => (
                    <div key={m.label}>
                      <p className="text-[0.8rem] uppercase tracking-wider text-ink-faint">{m.label}</p>
                      <p className="font-display text-lg text-ink">{m.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function ProcessTimeline({
  steps,
}: {
  steps: { no: string; title: string; detail: string; duration: string }[];
}) {
  return (
    <section className="grain relative overflow-hidden grad-dark py-20 text-paper-soft">
      <div className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6">
        <span className="eyebrow flex items-center gap-2 text-amber-soft">
          <span className="h-[2px] w-10 grad-line" /> Quy trình hợp tác
        </span>
        <h2 className="font-display balanced mt-3 max-w-2xl text-3xl leading-[1.15] sm:text-[2.6rem]">
          Không “nhận việc rồi làm” — chúng tôi bàn giao cả <em className="text-mint not-italic">lý do</em> phía sau
          mỗi con số.
        </h2>

        <ol className="mt-12 grid gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.no} delay={i * 90} className="relative">
              <div className="flex items-center gap-3">
                <span className="font-display text-[2.1rem] leading-none text-amber-soft">{s.no}</span>
                <span className="h-px flex-1 bg-paper-soft/20" />
              </div>
              <h3 className="mt-4 text-[1.05rem] font-semibold">{s.title}</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-mint/75">{s.detail}</p>
              <span className="mt-3 inline-block rounded-full border border-paper-soft/20 px-2.5 py-1 text-[0.8rem] text-mint/70">
                {s.duration}
              </span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function StatsBand({
  stats,
}: {
  stats: { value: number; suffix: string; label: string; note: string }[];
}) {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-6">
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <div key={s.label} className="group bg-paper-soft p-7 transition-colors hover:bg-mint/25">
            <p className="font-display text-[2.5rem] leading-none text-forest">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-3 text-[0.92rem] font-semibold leading-snug text-ink">{s.label}</p>
            <p className="mt-1.5 text-[0.8rem] text-ink-faint">
              {s.note}
              <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-brass opacity-0 transition-opacity group-hover:opacity-100" />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function InsightSection({
  featured,
  posts,
  rows,
  categories,
}: {
  featured: any;
  posts: any[];
  rows: any[];
  categories: { slug: string; name: string; description: string }[];
}) {
  return (
    <section id="blog" className="mx-auto max-w-[1240px] px-5 py-20 sm:px-6">
      <SectionHeading
        eyebrow="Bảng tin nhân sự"
        title={
          <>
            Chính sách thay đổi <span className="italic text-brass">hằng tuần</span>. Chúng tôi đọc giúp bạn.
          </>
        }
        lead="Nghị định mới, ngưỡng lương điều chỉnh, hạn nộp hồ sơ — tất cả được tóm tắt thành việc phải làm, kèm mẫu biểu và ví dụ số."
        action={
          <Link
            href="/blog"
            className="link-arrow inline-flex items-center gap-2 text-[0.9rem] font-semibold text-forest"
          >
            Toàn bộ {posts.length + rows.length} bài viết <Icon name="arrow" size={17} />
          </Link>
        }
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="space-y-6">
          {featured ? <PostFeature post={featured} /> : null}
          <div className="grid gap-6 sm:grid-cols-2">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="rounded-3xl border border-line bg-paper-soft p-6 shadow-card">
            <h3 className="font-display flex items-center gap-2 text-[1.35rem] text-ink">
              <Icon name="trend" size={20} className="text-clay" /> Đọc nhiều tuần này
            </h3>
            <div className="mt-3">
              {rows.map((p, i) => (
                <PostRow key={p.slug} post={p} index={i} />
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-paper-deep/50 p-6">
            <p className="eyebrow">Chuyên đề</p>
            <div className="mt-3 grid gap-2">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/blog/chu-de/${c.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-paper-soft px-4 py-3 transition-all hover:-translate-y-0.5 hover:shadow-card"
                >
                  <span>
                    <span className="block text-[0.9rem] font-semibold text-ink group-hover:text-forest">
                      {c.name}
                    </span>
                    <span className="mt-0.5 block line-clamp-1 text-[0.8rem] text-ink-faint">
                      {c.description}
                    </span>
                  </span>
                  <Icon name="arrow" size={16} className="shrink-0 text-ink-faint group-hover:text-forest" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function ToolTeaser() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-4 sm:px-6">
      <div className="grid overflow-hidden rounded-3xl border border-line bg-paper-soft shadow-card md:grid-cols-2">
        <div className="p-8 sm:p-10">
          <span className="eyebrow flex items-center gap-2">
            <Icon name="spark" size={14} className="text-brass" /> Công cụ miễn phí
          </span>
          <h2 className="font-display mt-3 text-[1.9rem] leading-tight text-ink">
            Tính lương & thuế TNCN theo biểu 5 bậc 2027
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
            Nhập lương gross, phụ cấp, số người phụ thuộc và vùng lương tối thiểu — nhận ngay thực nhận,
            khoản khấu trừ bảo hiểm, số thuế tạm nộp và so sánh với biểu thuế cũ.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/cong-cu/tinh-luong"
              className="inline-flex items-center gap-2 rounded-full grad-brand px-5 py-3 text-[0.88rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
            >
              Máy tính lương <Icon name="arrow" size={16} />
            </Link>
            <Link
              href="/cong-cu/thoi-gian-dong-bhxh"
              className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-[0.88rem] font-semibold text-ink transition-colors hover:border-forest hover:text-forest"
            >
              Tính trợ cấp thôi việc, BHTN
            </Link>
          </div>
        </div>
        <div className="relative hidden grad-dark p-8 sm:block">
          <div className="rule-grid pointer-events-none absolute inset-0 opacity-20" />
          <div className="relative space-y-3">
            {[
              ["Giảm trừ bản thân", "15.500.000 đ/tháng"],
              ["Giảm trừ người phụ thuộc", "6.200.000 đ/tháng"],
              ["Bậc 1 · đến 10 triệu TNTT", "5%"],
              ["Bậc 3 · trên 30–60 triệu", "20%"],
              ["Trần đóng BHXH (20× tham chiếu)", "50.600.000 đ"],
            ].map(([k, v], i) => (
              <div
                key={k}
                className="flex items-center justify-between rounded-xl border border-paper-soft/12 bg-paper-soft/5 px-4 py-3 text-[0.82rem]"
                style={{ transform: `translateX(${i * 4}px)` }}
              >
                <span className="text-mint/75">{k}</span>
                <span className="font-semibold text-amber-soft">{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function Testimonials({
  items,
}: {
  items: { quote: string; name: string; role: string; company: string }[];
}) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % items.length), 6500);
    return () => clearInterval(t);
  }, [paused, items.length]);

  const active = items[i];

  return (
    <section
      className="mx-auto max-w-[1240px] px-5 py-20 sm:px-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <span className="eyebrow flex items-center gap-2">
            <span className="h-[2px] w-10 grad-line" /> Khách hàng nói gì
          </span>
          <blockquote className="mt-6 max-w-3xl">
            <Icon name="quote" size={34} className="text-brass/70" />
            <p
              key={active.name}
              className="font-display mt-3 text-[1.5rem] leading-[1.45] text-ink sm:text-[1.9rem]"
              style={{ animation: "mask-rise .7s cubic-bezier(.22,1,.36,1) both" }}
            >
              “{active.quote}”
            </p>
          </blockquote>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full grad-brand text-[1rem] font-bold text-paper-soft">
              {active.name.split(" ").slice(-2)[0]?.[0]}
              {active.name.split(" ").slice(-1)[0]?.[0]}
            </span>
            <div>
              <p className="font-semibold text-ink">{active.name}</p>
              <p className="text-[0.85rem] text-ink-soft">
                {active.role} · {active.company}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-3">
          {items.map((t, idx) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setI(idx)}
              className={`rounded-2xl border px-4 py-3 text-left transition-all ${
                idx === i
                  ? "border-forest bg-mint/40"
                  : "border-line bg-paper-soft hover:border-forest/40"
              }`}
            >
              <span className="block text-[0.85rem] font-semibold text-ink">{t.name}</span>
              <span className="mt-0.5 block line-clamp-1 text-[0.8rem] text-ink-soft">{t.company}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line rounded-3xl border border-line bg-paper-soft">
      {items.map((f, i) => (
        <div key={f.q}>
          <button
            type="button"
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
          >
            <span className="text-[1rem] font-semibold text-ink group-hover:text-forest">{f.q}</span>
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                open === i ? "rotate-180 border-forest grad-brand text-paper-soft" : "border-line text-ink-soft"
              }`}
            >
              <Icon name="chevron" size={16} />
            </span>
          </button>
          <div
            className={`grid overflow-hidden px-6 transition-all duration-500 ${
              open === i ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <p className="text-[0.92rem] leading-relaxed text-ink-soft">{f.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function CtaBand({
  services,
  source,
}: {
  services: { slug: string; title: string }[];
  source: string;
}) {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-6">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <SectionHeading
            eyebrow="Bắt đầu hợp tác"
            title={
              <>
                Kể cho chúng tôi nghe <span className="italic text-forest">nút thắt</span> nhân sự của bạn
              </>
            }
            lead="Buổi khảo sát 60 phút, miễn phí, có biên bản hiện trạng và đề xuất phạm vi. Bạn không cần chuẩn bị tài liệu trước."
          />
          <div className="mt-8 space-y-4">
            {[
              { icon: "phone" as IconKey, k: `Hotline ${PHONE}`, v: "Thứ Hai – Thứ Sáu · 8:00–17:30" },
              { icon: "mail" as IconKey, k: EMAIL, v: "Phản hồi trong 4 giờ làm việc" },
              { icon: "pin" as IconKey, k: "TP.HCM và toàn quốc", v: "Khảo sát trực tiếp hoặc từ xa" },
            ].map((row) => (
              <div key={row.k} className="flex items-start gap-4 rounded-2xl border border-line bg-paper-soft p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest/10 text-forest">
                  <Icon name={row.icon} size={20} />
                </span>
                <div>
                  <p className="font-semibold text-ink">{row.k}</p>
                  <p className="text-[0.85rem] text-ink-soft">{row.v}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <ConsultForm source={source} serviceOptions={services} />
      </div>
    </section>
  );
}
