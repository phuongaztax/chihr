import Link from "next/link";
import { Icon, type IconKey } from "@/components/ui/Icon";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/Sections";
import { loadContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Công cụ nhân sự miễn phí cho doanh nghiệp Việt",
  description:
    "Máy tính lương và thuế TNCN, tính trợ cấp thôi việc – thất nghiệp, tra cứu ngưỡng đóng bảo hiểm và checklist tuân thủ.",
};

const tools: {
  href: string;
  icon: IconKey;
  title: string;
  desc: string;
  tag: string;
  points: string[];
}[] = [
  {
    href: "/cong-cu/tinh-luong",
    icon: "payroll",
    title: "Máy tính lương & thuế TNCN",
    desc: "Nhập lương gross, phụ cấp, người phụ thuộc và vùng lương tối thiểu — nhận thực nhận, khoản khấu trừ, chi phí doanh nghiệp và so sánh với biểu thuế cũ.",
    tag: "Nhiều dùng nhất",
    points: ["Biểu 5 bậc kỳ tính thuế 2026–2027", "Tự động áp trần BHXH, BHTN", "Có preset theo vị trí"],
  },
  {
    href: "/cong-cu/thoi-gian-dong-bhxh",
    icon: "shield",
    title: "Tính trợ cấp thôi việc & thất nghiệp",
    desc: "Ước tính BHXH một lần, trợ cấp thôi việc, số tháng hưởng BHTN kèm mốc thời gian nộp hồ sơ không được bỏ lỡ.",
    tag: "Dùng khi có người nghỉ việc",
    points: ["Tách giai đoạn trước/sau 2014", "Trần hưởng theo vùng", "Timeline nghĩa vụ 14 ngày"],
  },
  {
    href: "/bang-gia",
    icon: "cb",
    title: "Máy tính chi phí thuê ngoài",
    desc: "Kéo thanh số lao động, chọn hạng mục dịch vụ và xem dự toán hằng tháng theo bậc số lượng — kèm so sánh với chi phí nhân sự nội bộ.",
    tag: "Dành cho ban giám đốc",
    points: ["5 bậc số lượng", "Ưu đãi thanh toán năm", "Xuất dự toán khi liên hệ"],
  },
  {
    href: "/tai-nguyen",
    icon: "doc",
    title: "Thư viện mẫu biểu HR",
    desc: "Mẫu hợp đồng lao động, quyết định tuyển dụng, biên bản vi phạm, kế hoạch onboarding 30-60-90 và bảng theo dõi phép năm.",
    tag: "Tải miễn phí",
    points: ["Định dạng Word/Excel", "Cập nhật theo luật mới", "Kèm hướng dẫn điền"],
  },
];

export default async function ToolsIndex() {
  const { services } = await loadContent();

  return (
    <div>
      <section className="grain relative border-b border-line bg-paper-soft">
        <div className="rule-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:px-6">
          <p className="eyebrow">Miễn phí, không cần đăng ký</p>
          <h1 className="font-display mt-3 max-w-3xl text-[2.5rem] leading-[1.06] text-ink sm:text-[3.1rem]">
            Công cụ nhân sự <em className="text-forest not-italic">tính đúng</em> theo quy định hiện hành
          </h1>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft">
            Chúng tôi dùng chính bộ công thức đội payroll và pháp chế đang vận hành cho 412 doanh
            nghiệp. Số liệu đối chiếu theo nghị định mới nhất và được rà soát lại mỗi khi văn bản thay đổi.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {tools.map((t, i) => (
            <Reveal key={t.href} delay={i * 90}>
              <Link
                href={t.href}
                className="card-tilt flex h-full flex-col rounded-3xl border border-line bg-paper-soft p-7 shadow-card"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                    <Icon name={t.icon} size={24} />
                  </span>
                  <span className="rounded-full bg-brass/15 px-3 py-1 text-[0.8rem] font-semibold uppercase tracking-wider text-brass">
                    {t.tag}
                  </span>
                </div>
                <h2 className="font-display mt-4 text-[1.45rem] leading-snug text-ink">{t.title}</h2>
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-ink-soft">{t.desc}</p>
                <ul className="mt-5 flex-1 space-y-2">
                  {t.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-[0.85rem] text-ink-soft">
                      <Icon name="check" size={15} className="mt-0.5 shrink-0 text-jade" /> {p}
                    </li>
                  ))}
                </ul>
                <span className="link-arrow mt-6 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-forest">
                  Mở công cụ <Icon name="arrow" size={17} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-14 sm:px-6">
        <SectionHeading
          eyebrow="Cần người làm thay"
          title="Có công cụ rồi, nhưng bạn vẫn thiếu thời gian?"
          lead="Đội của chúng tôi nhận vận hành toàn bộ chu kỳ lương, bảo hiểm và hồ sơ — hoặc chỉ một phần việc bạn đang nghẽn."
        />
      </section>

      <CtaBand services={(services as any[]).map((s) => ({ slug: s.slug, title: s.title }))} source="cong-cu" />
    </div>
  );
}
