import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ConsultForm from "@/components/blocks/ConsultForm";
import { FaqAccordion } from "@/components/home/Sections";
import { PostCard } from "@/components/blocks/PostCard";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { loadContent } from "@/lib/content";
import { serviceSeed } from "@/data/services";
import { VND } from "@/lib/format";
import { PHONE, PHONE_HREF } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { services } = await loadContent();
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Dịch vụ không tồn tại" };
  return { title: service.title, description: service.excerpt };
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const { services, posts } = await loadContent();
  const service = (services as any[]).find((s) => s.slug === slug);
  const seed = serviceSeed.find((s) => s.slug === slug);

  if (!service || !seed) notFound();

  const related = (posts as any[])
    .filter((p) => (seed.relatedTags ?? []).includes(p.category?.name))
    .slice(0, 3);
  const fallbackPosts = (posts as any[]).slice(0, 3);
  const list = related.length ? related : fallbackPosts;

  return (
    <div>
      {/* ---------- hero ---------- */}
      <section className="grain relative overflow-hidden border-b border-line grad-dark text-paper-soft">
        <img
          src={seed.hero}
          alt=""
          className="kenburns absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/45" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:px-6">
          <nav className="flex flex-wrap items-center gap-2 text-[0.82rem] text-mint/70">
            <Link href="/" className="hover:text-paper-soft">Trang chủ</Link>
            <span>/</span>
            <Link href="/dich-vu" className="hover:text-paper-soft">Dịch vụ</Link>
            <span>/</span>
            <span className="text-amber-soft">{service.title}</span>
          </nav>

          <div className="mt-6 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-paper-soft/10 text-amber-soft">
                <Icon name={(service.icon as any) ?? "spark"} size={27} />
              </span>
              <h1 className="font-display mt-5 text-[2.4rem] leading-[1.08] sm:text-[3.1rem]">
                {service.title}
              </h1>
              <p className="mt-3 text-[1.05rem] font-medium text-amber-soft">{service.tagline}</p>
              <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-mint/85">{service.excerpt}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#dat-lich"
                  className="inline-flex items-center gap-2 rounded-full bg-brass px-6 py-3.5 text-[0.92rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
                >
                  Nhận báo giá chi tiết <Icon name="arrow" size={17} />
                </a>
                <Link
                  href="/dich-vu"
                  className="inline-flex items-center gap-2 rounded-full border border-paper-soft/30 px-6 py-3.5 text-[0.92rem] font-semibold text-paper-soft transition-colors hover:bg-paper-soft/10"
                >
                  Dịch vụ khác
                </Link>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {(service.metrics ?? []).map((m: any) => (
                <li key={m.label} className="rounded-2xl border border-paper-soft/15 bg-paper-soft/5 px-5 py-4">
                  <p className="font-display text-[1.7rem] leading-none text-amber-soft">{m.value}</p>
                  <p className="mt-1.5 text-[0.82rem] text-mint/70">{m.label}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* ---------- main ---------- */}
        <div className="min-w-0">
          <div className="space-y-5">
            {(service.intro ?? []).map((p: string, i: number) => (
              <Reveal key={i} delay={i * 80}>
                <p className="text-[1.02rem] leading-[1.8] text-ink-soft">{p}</p>
              </Reveal>
            ))}
          </div>

          {/* deliverables */}
          <section className="mt-14">
            <SectionHeading eyebrow="Bàn giao" title="Bạn nhận được gì mỗi kỳ" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {(service.deliverables ?? []).map((d: any, i: number) => (
                <Reveal key={d.title} delay={(i % 2) * 80}>
                  <div className="group h-full rounded-2xl border border-line bg-paper-soft p-5 transition-all hover:-translate-y-1 hover:border-forest/40 hover:shadow-card">
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brass/15 font-display text-[0.95rem] text-brass">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold text-ink">{d.title}</h3>
                        <p className="mt-1.5 text-[0.88rem] leading-relaxed text-ink-soft">{d.detail}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* process */}
          <section className="mt-14">
            <SectionHeading eyebrow="Cách triển khai" title="Quy trình các bước" />
            <ol className="mt-8 space-y-0">
              {(service.process ?? []).map((p: any, i: number, arr: any[]) => (
                <Reveal as="li" key={p.step} delay={i * 70}>
                  <div className="relative grid gap-4 pb-8 pl-16 sm:grid-cols-[1fr_1.4fr]">
                    {i < arr.length - 1 ? (
                      <span className="absolute left-[27px] top-14 h-[calc(100%-3rem)] w-px bg-line" />
                    ) : null}
                    <span className="absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-2xl border border-forest/25 bg-mint/40 font-display text-[1.35rem] text-forest">
                      {i + 1}
                    </span>
                    <h3 className="text-[1.08rem] font-semibold leading-snug text-ink">{p.step}</h3>
                    <p className="text-[0.92rem] leading-relaxed text-ink-soft">{p.detail}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </section>

          {/* included list */}
          <section className="mt-6 rounded-3xl border border-line bg-paper-deep/50 p-7">
            <h3 className="font-display text-[1.4rem] text-ink">Trong gói có sẵn</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {(service.highlights ?? []).map((h: string) => (
                <li key={h} className="flex gap-2.5 rounded-2xl bg-paper-soft px-4 py-3 text-[0.9rem] leading-snug text-ink-soft">
                  <Icon name="check" size={17} className="mt-0.5 shrink-0 text-jade" /> {h}
                </li>
              ))}
            </ul>
          </section>

          {/* faq */}
          <section className="mt-14">
            <SectionHeading eyebrow="Giải đáp" title={`Thắc mắc về ${service.title.charAt(0).toLowerCase() + service.title.slice(1)}`} />
            <div className="mt-8">
              <FaqAccordion items={service.faq ?? []} />
            </div>
          </section>
        </div>

        {/* ---------- sticky rail ---------- */}
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-forest/20 bg-paper-soft p-6 shadow-card">
            <p className="eyebrow">Chi phí dịch vụ</p>
            <p className="font-display mt-2 text-[2.1rem] leading-none text-forest">
              {VND(service.priceFrom)}
              <span className="ml-1.5 text-[0.85rem] font-normal text-ink-soft">{service.priceUnit}</span>
            </p>
            <dl className="mt-5 space-y-3 text-[0.86rem]">
              <div className="flex justify-between gap-4 border-b border-line pb-3">
                <dt className="text-ink-faint">Phí thiết lập</dt>
                <dd className="font-semibold text-ink">
                  {service.setupFee ? `${VND(service.setupFee)}đ` : "Miễn phí"}
                </dd>
              </div>
              <div className="border-b border-line pb-3">
                <dt className="text-ink-faint">Cam kết chất lượng</dt>
                <dd className="mt-1.5 leading-relaxed text-ink">{service.sla}</dd>
              </div>
              <div className="pt-1">
                <dt className="text-ink-faint">Hình thức</dt>
                <dd className="mt-1.5 text-ink">Online · tại hiện trường · hybrid</dd>
              </div>
            </dl>
            <a
              href="#dat-lich"
              className="mt-6 flex items-center justify-center gap-2 rounded-full grad-brand px-5 py-3.5 text-[0.9rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
            >
              Yêu cầu báo giá <Icon name="arrow" size={16} />
            </a>
            <a
              href={PHONE_HREF}
              className="mt-3 flex items-center justify-center gap-2 text-[0.86rem] font-semibold text-ink-soft hover:text-forest"
            >
              <Icon name="phone" size={16} /> Hotline {PHONE}
            </a>
          </div>

          <div className="rounded-3xl border border-line grad-dark p-6 text-paper-soft">
            <p className="eyebrow text-amber-soft">Việc cần làm tuần này</p>
            <ul className="mt-3 space-y-2.5 text-[0.88rem] leading-snug text-mint/85">
              {(service.deliverables ?? []).slice(0, 3).map((d: any) => (
                <li key={d.title} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brass" />
                  {d.title}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      {/* related posts */}
      <section className="mx-auto max-w-[1240px] px-5 pb-6 sm:px-6">
        <SectionHeading
          eyebrow="Kiến thức liên quan"
          title="Đọc thêm để hiểu cách chúng tôi làm"
          action={
            <Link href="/blog" className="link-arrow text-[0.9rem] font-semibold text-forest">
              Bảng tin nhân sự <Icon name="arrow" size={16} />
            </Link>
          }
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {list.map((p: any) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>

      <section id="dat-lich" className="mx-auto max-w-[1240px] scroll-mt-28 px-5 py-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Báo giá"
              title={<>Nhận đề xuất chi phí cho <span className="italic text-forest">{service.title}</span></>}
              lead="Cung cấp số lao động và phạm vi mong muốn, chúng tôi gửi bảng báo giá trong 24 giờ làm việc kèm phương án triển khai."
            />
            <div className="mt-7 rounded-2xl border border-line bg-paper-soft p-5">
              <p className="eyebrow">Tài liệu đi kèm</p>
              <ul className="mt-3 space-y-2 text-[0.88rem] text-ink-soft">
                {["Bảng phạm vi công việc (SOW) mẫu", "Cam kết bảo mật dữ liệu (NDA)", "Danh sách hồ sơ cần bàn giao"].map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <Icon name="doc" size={16} className="mt-0.5 shrink-0 text-forest" /> {d}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ConsultForm
            serviceSlug={service.slug}
            source={`dich-vu-${service.slug}`}
            title="Yêu cầu báo giá dịch vụ"
            note={`Chúng tôi sẽ chuẩn bị phương án riêng cho dịch vụ ${service.title}.`}
            serviceOptions={(services as any[]).map((s: any) => ({ slug: s.slug, title: s.title }))}
          />
        </div>
      </section>
    </div>
  );
}
