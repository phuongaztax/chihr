import Link from "next/link";
import { SalaryCalculator } from "@/components/tools/Calculators";
import { PostCard } from "@/components/blocks/PostCard";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Reveal";
import { loadContent } from "@/lib/content";
import { MIN_WAGE, PIT_BRACKETS, VND } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Máy tính lương & thuế TNCN 2027 (biểu 5 bậc)",
  description:
    "Tính thu nhập thực nhận, khấu trừ BHXH – BHYT – BHTN và thuế thu nhập cá nhân theo biểu 5 bậc, giảm trừ gia cảnh 15,5 triệu áp dụng từ kỳ tính thuế 2026.",
};

export default async function SalaryToolPage() {
  const { posts } = await loadContent();
  const related = (posts as any[]).filter((p) => p.category?.slug === "tien-luong-bao-hiem").slice(0, 3);

  return (
    <div>
      <section className="grain relative overflow-hidden border-b border-line grad-deep text-paper-soft">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto grid max-w-[1240px] gap-8 px-5 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <nav className="flex items-center gap-2 text-[0.82rem] text-mint">
              <Link href="/" className="hover:text-paper-soft">Trang chủ</Link> <span>/</span>
              <Link href="/cong-cu" className="hover:text-paper-soft">Công cụ</Link> <span>/</span>
              <span className="text-amber-soft">Tính lương</span>
            </nav>
            <h1 className="font-display mt-4 text-[2.3rem] leading-tight sm:text-[3rem]">
              Máy tính lương & thuế TNCN kỳ 2026 – 2027
            </h1>
            <p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-mint/85">
              Áp dụng biểu thuế lũy tiến 5 bậc, giảm trừ gia cảnh theo Nghị quyết 110/2025/UBTVQH15 và
              ngưỡng lương tối thiểu vùng mới nhất. Kết quả cập nhật ngay khi bạn thay đổi đầu vào.
            </p>
          </div>
          <ul className="grid gap-2 text-[0.86rem]">
            {[
              ["Giảm trừ bản thân", "15.500.000 đ/tháng"],
              ["Người phụ thuộc", "6.200.000 đ/người"],
              ["Khấu trừ NLĐ", "10,5% (BHXH 8 · BHYT 1,5 · BHTN 1)"],
              ["Chi phí doanh nghiệp", "21,3% từ 01/02/2027 + kinh phí công đoàn 2%"],
            ].map(([k, v]) => (
              <li key={k} className="flex items-center justify-between gap-4 rounded-xl border border-paper-soft/20 bg-ink/20 px-4 py-2.5">
                <span className="text-mint">{k}</span>
                <span className="font-semibold text-amber-soft">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-12 sm:px-6">
        <SalaryCalculator />
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="overflow-x-auto rounded-3xl border border-line bg-paper-soft">
            <table className="w-full text-left text-[0.88rem]">
              <caption className="border-b border-line bg-paper-deep/60 px-5 py-4 text-left font-display text-[1.15rem] text-ink">
                Biểu thuế lũy tiến từng phần — thu nhập từ tiền lương, tiền công
              </caption>
              <thead>
                <tr className="text-ink-faint">
                  <th className="px-5 py-3 text-left font-semibold">Bậc</th>
                  <th className="px-5 py-3 text-left font-semibold">Thu nhập tính thuế/tháng</th>
                  <th className="px-5 py-3 text-left font-semibold">Thuế suất</th>
                  <th className="hidden px-5 py-3 text-left font-semibold sm:table-cell">Tính nhanh</th>
                </tr>
              </thead>
              <tbody>
                {PIT_BRACKETS.map((b, i) => (
                  <tr key={i} className="border-t border-line/70 hover:bg-mint/25">
                    <td className="px-5 py-3 font-semibold text-ink">{i + 1}</td>
                    <td className="px-5 py-3 text-ink-soft">
                      {i === 0
                        ? `Đến ${VND(b.limit)}`
                        : b.limit === Infinity
                          ? `Trên ${VND(PIT_BRACKETS[i - 1].limit)}`
                          : `Trên ${VND(PIT_BRACKETS[i - 1].limit)} – ${VND(b.limit)}`}
                    </td>
                    <td className="px-5 py-3 font-semibold text-forest">{Math.round(b.rate * 100)}%</td>
                    <td className="hidden px-5 py-3 text-ink-soft sm:table-cell">
                      {i === 0
                        ? "5% × TNTT"
                        : `${Math.round(b.rate * 100)}% × TNTT − ${VND(b.deduct)}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-3xl border border-line bg-paper-deep/50 p-6">
            <h2 className="font-display text-[1.35rem] text-ink">Lương tối thiểu vùng</h2>
            <table className="mt-4 w-full text-left text-[0.86rem]">
              <thead>
                <tr className="text-ink-faint">
                  <th className="py-2 font-semibold">Vùng</th>
                  <th className="py-2 text-right font-semibold">Kỳ 2026</th>
                  <th className="py-2 text-right font-semibold">Từ 01/01/2027</th>
                </tr>
              </thead>
              <tbody>
                {MIN_WAGE[2027].map((v, i) => (
                  <tr key={i} className="border-t border-line">
                    <td className="py-2.5 font-medium text-ink">Vùng {["I", "II", "III", "IV"][i]}</td>
                    <td className="py-2.5 text-right text-ink-soft">{VND(MIN_WAGE[2026][i])}</td>
                    <td className="py-2.5 text-right font-semibold text-forest">{VND(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link
              href="/blog/luong-toi-thieu-vung-2027-nghi-dinh-399"
              className="link-arrow mt-5 inline-flex items-center gap-2 text-[0.88rem] font-semibold text-forest"
            >
              Đọc hướng dẫn điều chỉnh <Icon name="arrow" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-6">
        <SectionHeading
          eyebrow="Đọc thêm"
          title="Kiến thức tiền lương & bảo hiểm"
          action={
            <Link href="/blog/chu-de/tien-luong-bao-hiem" className="link-arrow text-[0.9rem] font-semibold text-forest">
              Chuyên đề đầy đủ <Icon name="arrow" size={16} />
            </Link>
          }
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {related.map((p: any) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
