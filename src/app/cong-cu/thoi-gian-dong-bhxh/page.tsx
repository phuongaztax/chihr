import Link from "next/link";
import { InsuranceCalculator } from "@/components/tools/Calculators";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Reveal";

export const metadata = {
  title: "Tính trợ cấp thôi việc, thất nghiệp & BHXH một lần",
  description:
    "Ước tính trợ cấp bảo hiểm xã hội một lần, trợ cấp thôi việc và mức hưởng trợ cấp thất nghiệp theo quy định áp dụng từ 2026–2027.",
};

export default function InsuranceToolPage() {
  return (
    <div>
      <section className="grain relative overflow-hidden border-b border-line grad-dark text-paper-soft">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
          <nav className="flex items-center gap-2 text-[0.82rem] text-mint/70">
            <Link href="/" className="hover:text-paper-soft">Trang chủ</Link> <span>/</span>
            <Link href="/cong-cu" className="hover:text-paper-soft">Công cụ</Link> <span>/</span>
            <span className="text-amber-soft">Trợ cấp khi nghỉ việc</span>
          </nav>
          <h1 className="font-display mt-4 text-[2.2rem] leading-tight sm:text-[2.9rem]">
            Tính trợ cấp thôi việc, thất nghiệp & BHXH một lần
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-mint/80">
            Nhập quá trình tham gia bảo hiểm và mức lương bình quân để ước tính ba khoản tiền người lao
            động nhận khi nghỉ việc — kèm mốc thời gian doanh nghiệp phải chốt sổ.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-6">
        <InsuranceCalculator />
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-6">
        <SectionHeading eyebrow="Căn cứ áp dụng" title="Những quy định đang dùng trong công cụ" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            {
              t: "Bảo hiểm xã hội 2024",
              d: "Mức hưởng BHXH một lần: 1,5 tháng bình quân cho thời gian đóng trước 2014 và 2 tháng bình quân cho thời gian đóng từ 2014. Trần đóng bằng 20 lần mức tham chiếu.",
              i: "shield" as const,
            },
            {
              t: "Bộ luật Lao động 2019",
              d: "Trợ cấp thôi việc bằng 1/2 tháng lương theo hợp đồng cho mỗi năm làm việc, tính từ thời điểm doanh nghiệp chưa tham gia bảo hiểm thất nghiệp (trước 01/01/2009).",
              i: "scale" as const,
            },
            {
              t: "Luật Việc làm 2025",
              d: "Mức hưởng trợ cấp thất nghiệp 60% bình quân 6 tháng đóng gần nhất, tối đa 5 lần lương tối thiểu vùng, thời gian hưởng theo số tháng đóng.",
              i: "users" as const,
            },
          ].map((c) => (
            <div key={c.t} className="rounded-2xl border border-line bg-paper-soft p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest">
                <Icon name={c.i} size={22} />
              </span>
              <h3 className="mt-4 font-semibold text-ink">{c.t}</h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">{c.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-forest/20 bg-mint/30 p-6">
          <p className="max-w-2xl text-[0.92rem] leading-relaxed text-ink-soft">
            Doanh nghiệp đang chuẩn bị cho nhân sự nghỉ việc theo diện tinh giản? Ngoài tính đúng khoản
            trợ cấp, bạn cần bộ hồ sơ kỷ luật/chấm dứt hợp đồng chặt chẽ để tránh tranh chấp.
          </p>
          <Link
            href="/dich-vu/tu-van-luat-lao-dong"
            className="inline-flex items-center gap-2 rounded-full grad-brand px-5 py-3 text-[0.88rem] font-semibold text-paper-soft transition-transform hover:-translate-y-0.5"
          >
            Xem dịch vụ pháp lý lao động <Icon name="arrow" size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
