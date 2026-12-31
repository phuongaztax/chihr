import Link from "next/link";
import PriceEstimator from "@/components/blocks/PriceEstimator";
import { CtaBand } from "@/components/home/Sections";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { loadContent } from "@/lib/content";
import { VND } from "@/lib/format";
import { comparisonRows, pricingPlans } from "@/data/services";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Bảng giá dịch vụ nhân sự 2027",
  description:
    "Giá dịch vụ payroll, bảo hiểm, tuyển dụng, tư vấn luật lao động, HRIS và HR-as-a-Service. Có máy tính chi phí theo quy mô lao động.",
};

const addons = [
  { name: "Xây dựng nội quy lao động + đăng ký", price: "9.500.000đ / bộ", time: "20 ngày làm việc" },
  { name: "Soạn thang lương, bảng lương", price: "12.000.000đ / dự án", time: "3 tuần" },
  { name: "Quyết toán thuế TNCN thuê ngoài", price: "85.000đ / nhân sự", time: "5–7 ngày" },
  { name: "Số hoá hồ sơ nhân sự", price: "1.500.000đ / 1.000 trang", time: "theo lô" },
  { name: "Phỏng vấn thuê (1 ứng viên)", price: "1.200.000đ / buổi", time: "trong 48 giờ" },
  { name: "Coaching HR Manager 1-1", price: "2.500.000đ / buổi 90 phút", time: "đặt lịch linh hoạt" },
  { name: "Đại diện làm việc với thanh tra", price: "Theo vụ việc", time: "phản hồi 4 giờ" },
  { name: "Dịch vụ khẩn ngoài giờ", price: "+30% đơn giá", time: "24/7" },
];

export default async function PricingPage() {
  const { services } = await loadContent();

  return (
    <div>
      <section className="grain relative border-b border-line bg-paper-soft">
        <div className="rule-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:px-6">
          <p className="eyebrow">Bảng giá minh bạch</p>
          <h1 className="font-display mt-3 max-w-3xl text-[2.5rem] leading-[1.06] text-ink sm:text-[3.2rem]">
            Giá theo <span className="text-grad">bậc số lao động</span>, không phụ phí ẩn
          </h1>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft">
            Ba gói vận hành chính, cộng với đơn giá lẻ cho từng nghiệp vụ. Mọi gói đều bao gồm phản hồi
            luật mới và đường dây nóng hỏi đáp; chỉ khác nhau ở phạm vi và số giờ chuyên gia.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-7 transition-all hover:-translate-y-1.5 ${
                  p.highlight
                    ? "border-forest grad-dark text-paper-soft shadow-lift"
                    : "border-line bg-paper-soft shadow-card"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className={`font-display text-[1.6rem] ${p.highlight ? "text-paper-soft" : "text-ink"}`}>
                    {p.name}
                  </h2>
                  {p.highlight ? (
                    <span className="rounded-full bg-brass px-3 py-1 text-[0.8rem] font-bold uppercase tracking-wider text-paper-soft">
                      Phổ biến nhất
                    </span>
                  ) : null}
                </div>
                <p className={`mt-1.5 text-[0.84rem] ${p.highlight ? "text-mint/70" : "text-ink-faint"}`}>
                  {p.for}
                </p>
                <p className="font-display mt-5 text-[2.4rem] leading-none">
                  {p.price ? VND(p.price) : "Báo giá"}
                  <span className={`ml-1.5 text-[0.9rem] font-normal ${p.highlight ? "text-mint/70" : "text-ink-faint"}`}>
                    {p.period}
                  </span>
                </p>
                <p className={`mt-4 text-[0.9rem] leading-relaxed ${p.highlight ? "text-mint/85" : "text-ink-soft"}`}>
                  {p.summary}
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {p.features.map((f) => (
                    <li key={f} className={`flex gap-2.5 text-[0.88rem] leading-snug ${p.highlight ? "text-mint/85" : "text-ink-soft"}`}>
                      <Icon name="check" size={16} className={`mt-0.5 shrink-0 ${p.highlight ? "text-brass" : "text-jade"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className={`mt-6 text-[0.8rem] ${p.highlight ? "text-amber-soft" : "text-ink-faint"}`}>
                  {p.extras}
                </p>
                <Link
                  href="/lien-he"
                  className={`mt-5 flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.9rem] font-semibold transition-transform hover:-translate-y-0.5 ${
                    p.highlight ? "bg-brass text-paper-soft" : "border border-forest/30 text-forest hover:bg-ink hover:text-paper-soft"
                  }`}
                >
                  Chọn gói {p.name} <Icon name="arrow" size={16} />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* so sánh chi tiết */}
      <section className="mx-auto max-w-[1240px] px-5 pb-6 sm:px-6">
        <SectionHeading eyebrow="So sánh hạng mục" title="Chi tiết ba gói vận hành" />
        <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-paper-soft">
          <table className="w-full min-w-[640px] text-left text-[0.88rem]">
            <thead>
              <tr className="border-b border-line bg-paper-deep/60">
                <th className="px-5 py-4 font-semibold text-ink">Hạng mục</th>
                <th className="px-5 py-4 font-semibold text-ink">Starter</th>
                <th className="px-5 py-4 font-semibold text-forest">Growth</th>
                <th className="px-5 py-4 font-semibold text-ink">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-b border-line/70 last:border-0 hover:bg-mint/20">
                  <td className="px-5 py-3.5 font-medium text-ink">{row.label}</td>
                  {(["starter", "growth", "enterprise"] as const).map((k) => {
                    const v = (row as any)[k];
                    return (
                      <td key={k} className="px-5 py-3.5 text-ink-soft">
                        {v === true ? (
                          <Icon name="check" size={18} className="text-jade" />
                        ) : v === false ? (
                          <span className="text-ink-faint">—</span>
                        ) : (
                          <span className="text-[0.82rem] font-medium text-brass">{v}</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* estimator */}
      <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
        <SectionHeading
          eyebrow="Máy tính chi phí"
          title="Ước tính ngân sách nhân sự của bạn trong 20 giây"
          lead="Kéo thanh số lao động và chọn hạng mục cần thuê ngoài. Dự toán cập nhật ngay theo bậc số lượng."
        />
        <div className="mt-8">
          <PriceEstimator />
        </div>
      </section>

      {/* đơn giá lẻ */}
      <section className="mx-auto max-w-[1240px] px-5 pb-10 sm:px-6">
        <SectionHeading
          eyebrow="Dịch vụ theo vụ việc"
          title="Đơn giá bổ sung"
          lead="Dành cho doanh nghiệp đã có phòng nhân sự nhưng cần thêm chuyên môn ở một số thời điểm."
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {addons.map((a, i) => (
            <Reveal key={a.name} delay={(i % 2) * 70}>
              <div className="flex items-start justify-between gap-5 rounded-2xl border border-line bg-paper-soft p-5 transition-colors hover:border-forest/40">
                <div>
                  <h3 className="font-semibold text-ink">{a.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[0.8rem] text-ink-faint">
                    <Icon name="clock" size={14} /> {a.time}
                  </p>
                </div>
                <p className="shrink-0 text-right font-display text-[1.05rem] text-forest">{a.price}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* giá theo dịch vụ */}
      <section className="mx-auto max-w-[1240px] px-5 pb-6 sm:px-6">
        <div className="rounded-3xl border border-line bg-paper-deep/50 p-7">
          <h2 className="font-display text-[1.5rem] text-ink">Đơn giá khởi điểm theo từng dịch vụ</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(services as any[]).map((s) => (
              <Link
                key={s.slug}
                href={`/dich-vu/${s.slug}`}
                className="group rounded-2xl bg-paper-soft p-4 transition-all hover:-translate-y-1 hover:shadow-card"
              >
                <Icon name={(s.icon as any) ?? "spark"} size={20} className="text-forest" />
                <p className="mt-2.5 text-[0.86rem] font-semibold leading-snug text-ink group-hover:text-forest">
                  {s.title}
                </p>
                <p className="mt-1.5 font-display text-[1.1rem] text-brass">
                  từ {VND(s.priceFrom)}
                  <span className="ml-1 text-[0.8rem] font-normal text-ink-faint">{s.priceUnit}</span>
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand services={(services as any[]).map((s) => ({ slug: s.slug, title: s.title }))} source="bang-gia" />
    </div>
  );
}
