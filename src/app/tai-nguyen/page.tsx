import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { CtaBand } from "@/components/home/Sections";
import { loadContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Thư viện mẫu biểu & tài nguyên nhân sự",
  description:
    "Tải mẫu hợp đồng lao động, kế hoạch onboarding 30-60-90, checklist quyết toán thuế TNCN, bảng theo dõi phép năm và danh mục hồ sơ bắt buộc.",
};

const resources = [
  {
    name: "Mẫu hợp đồng lao động",
    type: "Văn bản (.md)",
    desc: "Soạn theo Điều 21 Bộ luật Lao động 2019, đủ 10 nội dung chủ yếu, dùng số định danh cá nhân theo Thông tư 37/2026/TT-BNV.",
    href: "/downloads/mau-hop-dong-lao-dong.md",
    tag: "Hồ sơ",
  },
  {
    name: "Kế hoạch onboarding 30–60–90 ngày",
    type: "Bảng tính (.csv)",
    desc: "Danh sách việc theo mốc, người phụ trách, hạn hoàn thành và trạng thái. Mở được bằng Excel.",
    href: "/downloads/ke-hoach-onboarding-30-60-90.csv",
    tag: "Onboarding",
  },
  {
    name: "Checklist quyết toán thuế TNCN kỳ 2026",
    type: "Văn bản (.md)",
    desc: "9 bước thực hiện, danh sách hồ sơ cần có, tiêu chí xác định người ủy quyền quyết toán và hạn nộp.",
    href: "/downloads/checklist-quyet-toan-thue-tncn-2026.md",
    tag: "Thuế – Lương",
  },
  {
    name: "Bảng theo dõi phép năm & thâm niên",
    type: "Bảng tính (.csv)",
    desc: "Bảng mẫu ghi phép cơ bản, phép thâm niên, ngày đã nghỉ và ngày còn lại của từng người.",
    href: "/downloads/bang-theo-doi-phep-nam.csv",
    tag: "Phúc lợi",
  },
  {
    name: "Danh mục hồ sơ lao động bắt buộc",
    type: "Văn bản (.md)",
    desc: "Bản rút gọn xếp theo nhóm: hợp đồng, thời giờ làm việc, tiền lương, kỷ luật, an toàn, kèm điều luật.",
    href: "/downloads/danh-muc-ho-so-lao-dong.md",
    tag: "Pháp lý",
  },
  {
    name: "Biên bản xử lý kỷ luật lao động",
    type: "Văn bản (.md)",
    desc: "Mẫu biên bản vi phạm, thông báo họp kỷ luật, quyết định xử lý và thành phần tham gia theo đúng trình tự.",
    href: "/downloads/mau-bien-ban-ky-luat.md",
    tag: "Kỷ luật",
  },
];

const guides = [
  { t: "Đọc hiểu Nghị định 399/2026 về lương tối thiểu vùng", href: "/blog/luong-toi-thieu-vung-2027-nghi-dinh-399" },
  { t: "Cách tạm tính thuế TNCN theo biểu 5 bậc", href: "/blog/quyet-toan-thue-tncn-2026-checklist" },
  { t: "Ngưỡng đóng BHXH bắt buộc và trần BHTN", href: "/blog/nguong-dong-bhxh-2027" },
  { t: "Quy trình đơn phương chấm dứt hợp đồng", href: "/blog/don-phuong-cham-dut-hop-dong-quy-trinh-5-buoc" },
];

export default async function ResourcesPage() {
  const { services } = await loadContent();

  return (
    <div>
      <section className="grain relative border-b border-line grad-deep text-paper-soft">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-16 sm:px-6">
          <p className="eyebrow text-amber-soft">Tài nguyên miễn phí</p>
          <h1 className="font-display mt-3 max-w-3xl text-[2.4rem] leading-tight sm:text-[3.1rem]">
            Mẫu biểu phòng nhân sự dùng hằng ngày
          </h1>
          <p className="mt-4 max-w-2xl text-[1rem] leading-relaxed text-mint/85">
            Được soạn và cập nhật bởi đội pháp chế của Chị HR theo văn bản hiện hành. Tải về, sửa
            tên doanh nghiệp và dùng ngay — không cần đăng ký.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {resources.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 80}>
              <a
                href={r.href}
                download
                className="card-tilt flex h-full flex-col rounded-3xl border border-line bg-paper-soft p-6 shadow-card"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest/10 text-forest">
                    <Icon name="doc" size={22} />
                  </span>
                  <span className="rounded-full bg-paper-deep px-3 py-1 text-[0.8rem] font-medium text-ink-soft">
                    {r.tag}
                  </span>
                </div>
                <h2 className="mt-4 font-semibold leading-snug text-ink">{r.name}</h2>
                <p className="mt-1.5 text-[0.8rem] text-ink-faint">{r.type}</p>
                <p className="mt-3 flex-1 text-[0.89rem] leading-relaxed text-ink-soft">{r.desc}</p>
                <span className="link-arrow mt-5 inline-flex items-center gap-2 text-[0.86rem] font-semibold text-forest">
                  Tải về <Icon name="arrow" size={16} className="rotate-90" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 pb-16 sm:px-6">
        <div className="grid gap-8 rounded-3xl border border-line bg-paper-deep/50 p-7 lg:grid-cols-[1fr_1.1fr] sm:p-9">
          <div>
            <SectionHeading eyebrow="Hướng dẫn nên đọc" title="Bốn bài viết đi kèm bộ mẫu biểu" />
            <Link
              href="/van-ban-luat"
              className="link-arrow mt-5 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-forest"
            >
              Xem văn bản luật và tải PDF <Icon name="arrow" size={16} />
            </Link>
          </div>
          <ul className="grid gap-3">
            {guides.map((g) => (
              <li key={g.href}>
                <Link
                  href={g.href}
                  className="group flex items-center justify-between gap-4 rounded-2xl bg-paper-soft px-5 py-3.5 transition-all hover:-translate-y-0.5 hover:shadow-card"
                >
                  <span className="text-[0.92rem] font-medium text-ink group-hover:text-forest">{g.t}</span>
                  <Icon name="arrow" size={17} className="shrink-0 text-ink-faint group-hover:text-forest" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand services={(services as any[]).map((s) => ({ slug: s.slug, title: s.title }))} source="tai-nguyen" />
    </div>
  );
}
