import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { CtaBand, FaqAccordion } from "@/components/home/Sections";
import { loadContent } from "@/lib/content";
import { VND } from "@/lib/format";
import { siteFaqs } from "@/data/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dịch vụ nhân sự trọn gói cho doanh nghiệp Việt",
  description:
    "Payroll & bảo hiểm, hồ sơ quyết toán thuế TNCN, tư vấn luật lao động, số hoá hồ sơ, thiết kế C&B, đào tạo và HR-as-a-Service.",
};

const groups = [
  { name: "Vận hành hằng tháng", items: ["dich-vu-payroll", "so-hoa-nhan-su", "hr-as-a-service"], note: "Nghiệp vụ lặp lại theo kỳ, cần độ chính xác tuyệt đối." },
  { name: "Thuế & tuân thủ", items: ["quyet-toan-thue-tncn", "tu-van-luat-lao-dong"], note: "Đủ hồ sơ, đúng hạn, giảm rủi ro khi thanh tra." },
  { name: "Phát triển đội ngũ", items: ["thiet-ke-cb-kpi", "dao-tao-nhan-su"], note: "Thang lương tạo động lực và quản lý vững tay nghề." },
];

export default async function ServicesPage() {
  const { services, posts } = await loadContent();
  const list = services as any[];

  return (
    <div>
      <section className="grain relative overflow-hidden border-b border-line bg-paper-soft">
        <div className="rule-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:py-20">
          <div>
            <p className="eyebrow">Danh mục dịch vụ</p>
            <h1 className="font-display mt-3 text-[2.5rem] leading-[1.06] text-ink sm:text-[3.3rem]">
              Dịch vụ nhân sự <em className="text-forest not-italic">gói theo nhu cầu</em>,
              <br className="hidden sm:block" /> không bán theo khuôn mẫu
            </h1>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">
              Bạn có thể thuê riêng nghiệp vụ lương, riêng hồ sơ thuế TNCN, hoặc giao toàn bộ phòng nhân sự.
              Mỗi gói đều có tài khoản phụ trách, cam kết thời hạn và bảng đo chất lượng dịch vụ
              (SLA) gửi kèm hợp đồng.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              {[
                { icon: "clock" as const, k: "4 giờ", v: "thời gian phản hồi trung bình" },
                { icon: "shield" as const, k: "ISO 27001", v: "quy trình bảo mật dữ liệu" },
                { icon: "check" as const, k: "99,98%", v: "độ chính xác bảng lương" },
              ].map((s) => (
                <div key={s.k} className="flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3">
                  <Icon name={s.icon} size={20} className="text-brass" />
                  <div>
                    <p className="font-display text-[1.15rem] leading-none text-ink">{s.k}</p>
                    <p className="mt-1 text-[0.8rem] text-ink-faint">{s.v}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ul className="space-y-3 self-center">
            {groups.map((g, i) => (
              <Reveal as="li" key={g.name} delay={i * 110}>
                <div className="rounded-2xl border border-line bg-paper p-5 shadow-card">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-[1.2rem] text-ink">{g.name}</h2>
                    <span className="rounded-full bg-forest/10 px-3 py-1 text-[0.8rem] font-semibold text-forest">
                      {g.items.length} dịch vụ
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.86rem] text-ink-soft">{g.note}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {g.items.map((slug) => {
                      const s = list.find((x) => x.slug === slug);
                      if (!s) return null;
                      return (
                        <Link
                          key={slug}
                          href={`/dich-vu/${slug}`}
                          className="rounded-full border border-line bg-paper-soft px-3 py-1.5 text-[0.8rem] text-ink transition-colors hover:border-forest hover:text-forest"
                        >
                          {s.title}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Tất cả dịch vụ"
          title="Bảy nhóm dịch vụ, chi tiết từng hạng mục bàn giao"
          lead="Giá khởi điểm công khai để bạn ước tính ngân sách. Gói chính thức chốt sau buổi khảo sát hiện trạng."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {list.map((s, i) => (
            <Reveal as="article" key={s.slug} delay={(i % 3) * 90}>
              <div className="card-tilt flex h-full flex-col rounded-3xl border border-line bg-paper-soft p-6 shadow-card">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                    <Icon name={(s.icon as any) ?? "spark"} size={23} />
                  </span>
                  <span className="font-display text-[0.95rem] text-ink-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display mt-4 text-[1.3rem] leading-snug text-ink">
                  <Link href={`/dich-vu/${s.slug}`} className="hover:text-forest">
                    {s.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-[0.84rem] font-medium text-brass">{s.tagline}</p>
                <p className="mt-3 line-clamp-3 text-[0.9rem] leading-relaxed text-ink-soft">{s.excerpt}</p>

                <ul className="mt-4 space-y-2">
                  {(s.highlights ?? []).slice(0, 3).map((h: string) => (
                    <li key={h} className="flex gap-2 text-[0.84rem] leading-snug text-ink-soft">
                      <Icon name="check" size={15} className="mt-0.5 shrink-0 text-jade" /> {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
                  <div>
                    <p className="text-[0.8rem] uppercase tracking-wider text-ink-faint">Chi phí từ</p>
                    <p className="font-display text-[1.25rem] leading-none text-forest">
                      {VND(s.priceFrom)}
                      <span className="ml-1 text-[0.8rem] font-normal text-ink-soft">{s.priceUnit}</span>
                    </p>
                  </div>
                  <Link
                    href={`/dich-vu/${s.slug}`}
                    className="link-arrow inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-ink hover:text-forest"
                  >
                    Chi tiết <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* bảng so sánh nhanh */}
      <section className="mx-auto max-w-[1240px] px-5 pb-8 sm:px-6">
        <div className="overflow-hidden rounded-3xl border border-line bg-paper-soft">
          <table className="w-full text-left text-[0.88rem]">
            <thead>
              <tr className="grad-dark text-paper-soft">
                <th className="px-5 py-4 font-semibold">Dịch vụ</th>
                <th className="px-5 py-4 font-semibold">Thời gian triển khai</th>
                <th className="hidden px-5 py-4 font-semibold sm:table-cell">Phù hợp quy mô</th>
                <th className="px-5 py-4 font-semibold">Giá khởi điểm</th>
              </tr>
            </thead>
            <tbody>
              {list.map((s) => (
                <tr key={s.slug} className="border-b border-line transition-colors last:border-0 hover:bg-mint/25">
                  <td className="px-5 py-4">
                    <Link href={`/dich-vu/${s.slug}`} className="font-semibold text-ink hover:text-forest">
                      {s.title}
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-ink-soft">{s.sla.length > 46 ? `${s.sla.slice(0, 46)}…` : s.sla}</td>
                  <td className="hidden px-5 py-4 text-ink-soft sm:table-cell">
                    {s.priceUnit.includes("nhân sự") ? "20–500 lao động" : s.priceUnit.includes("vị trí") ? "Mọi quy mô" : "50+ lao động"}
                  </td>
                  <td className="px-5 py-4 font-semibold text-forest">
                    {VND(s.priceFrom)} <span className="font-normal text-ink-faint">{s.priceUnit}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[0.82rem] text-ink-faint">
          Giá chưa gồm VAT. Doanh nghiệp ký từ 12 tháng được giảm 10% và miễn phí thiết lập ban đầu.
        </p>
      </section>

      {/* bài viết liên quan */}
      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Kiến thức đi kèm"
          title="Đọc trước khi quyết định thuê ngoài"
          action={
            <Link href="/blog" className="link-arrow text-[0.9rem] font-semibold text-forest">
              Xem tất cả bài viết <Icon name="arrow" size={16} />
            </Link>
          }
        />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {(posts as any[]).slice(0, 3).map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="card-tilt group rounded-2xl border border-line bg-paper-soft p-5"
            >
              <span className="eyebrow text-clay">{p.category?.name}</span>
              <p className="mt-2 font-semibold leading-snug text-ink group-hover:text-forest">{p.title}</p>
              <p className="mt-2 line-clamp-2 text-[0.85rem] text-ink-soft">{p.dek}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-5 py-6 sm:px-6">
        <SectionHeading eyebrow="Giải đáp" title="Câu hỏi về dịch vụ nhân sự" />
        <div className="mt-8">
          <FaqAccordion items={siteFaqs.slice(0, 5)} />
        </div>
      </section>

      <CtaBand services={list.map((s) => ({ slug: s.slug, title: s.title }))} source="dich-vu" />
    </div>
  );
}
