import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { StatsBand, Testimonials } from "@/components/home/Sections";
import { px, stats, testimonials } from "@/data/services";

export const metadata = {
  title: "Về Chị HR",
  description:
    "Dịch vụ nhân sự Chị HR — thành lập 2011 tại TP.HCM. Vận hành bảng lương cho 358 doanh nghiệp, tuyển dụng và tư vấn luật lao động.",
};

const milestones = [
  { year: "2011", title: "Thành lập tại TP.HCM", detail: "Chị HR ra đời với bốn người, nhận tính lương thuê cho các công ty thương mại khu vực Quận 1." },
  { year: "2014", title: "Mở mảng bảo hiểm – hồ sơ", detail: "Đội nghiệp vụ BHXH nhận quản lý hồ sơ cho doanh nghiệp FDI đầu tiên tại khu chế xuất." },
  { year: "2022", title: "Dịch vụ số hoá hồ sơ", detail: "Khởi công phòng scan tại TP.HCM, đã xử lý hơn 410.000 trang hồ sơ nhân sự." },
  { year: "2024", title: "Nền tảng báo cáo nhân sự", detail: "Ra mắt dashboard quỹ lương kết nối dữ liệu trực tiếp cho ban giám đốc khách hàng." },
  { year: "2027", title: "358 doanh nghiệp, 18 tỉnh thành", detail: "Phục vụ doanh nghiệp phía Nam và khách hàng toàn quốc." },
];


const values = [
  {
    icon: "shield" as const,
    title: "Đúng luật trước khi đúng ý sếp",
    detail: "Mỗi đề xuất chính sách đều kèm căn cứ văn bản. Nếu điều bạn muốn làm trái quy định, chúng tôi nói thẳng và đưa phương án thay thế.",
  },
  {
    icon: "clock" as const,
    title: "Đúng hẹn là danh dự",
    detail: "Kỳ lương không trễ. Hạn nộp BHXH, thuế không trễ. Chỉ tiêu SLA ghi trong hợp đồng và gắn với thưởng của đội phụ trách.",
  },
  {
    icon: "users" as const,
    title: "Hiểu người, không chỉ hiểu số",
    detail: "Nhân sự là công việc với con người. Chúng tôi hỏi về ca làm, về áp lực, về mong muốn thật của đội ngũ trước khi thiết kế chính sách.",
  },
  {
    icon: "spark" as const,
    title: "Kiến thức phải được chia sẻ",
    detail: "Bảng tin nhân sự, workshop và mẫu biểu tải miễn phí. Khách hàng của chúng tôi giỏi dần lên, không phụ thuộc vào nhà cung cấp.",
  },
];

const team = [
  { name: "Nguyễn Thị Kim Anh", role: "Giám đốc Pháp chế & Tuân thủ", bio: "9 năm trong cơ quan thuế, tư vấn quyết toán và thanh tra cho doanh nghiệp FDI.", tag: "Luật · Thuế" },
  { name: "Lê Hoàng Nam", role: "Giám đốc Dịch vụ Payroll", bio: "Thiết kế quy trình ba lớp kiểm soát cho trên 382 bảng lương mỗi tháng.", tag: "Payroll · BHXH" },
  { name: "Phạm Thu Trang", role: "Giám đốc Tuyển dụng", bio: "1.900 vị trí đã đóng, chuyên khối công nghệ và quản lý sản xuất.", tag: "RPO · Headhunt" },
  { name: "Vũ Đức Trung", role: "Chuyên gia C&B cấp cao", bio: "126 hệ thống thang lương – KPI đã triển khai tại Việt Nam và Campuchia.", tag: "C&B · Khung năng lực" },
  { name: "Đào Mai Linh", role: "Trưởng nhóm Chuyển đổi số", bio: "Phụ trách số hoá hồ sơ, HRIS và hợp đồng điện tử.", tag: "HRIS · Dữ liệu" },
];

export default function AboutPage() {
  return (
    <div>
      <section className="grain relative overflow-hidden border-b border-line bg-paper-soft">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow">Từ 2011 · TP.HCM</p>
            <h1 className="font-display mt-3 text-[2.5rem] leading-[1.06] text-ink sm:text-[3.2rem]">
              Chúng tôi làm nghề <em className="text-forest not-italic">giữ cho doanh nghiệp có đủ người giỏi</em>
            </h1>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">
              Chị HR bắt đầu từ một bảng Excel tính lương thuê cho bốn công ty thương mại ở Quận 1. Mười lăm năm sau,
              chúng tôi vận hành toàn bộ nghiệp vụ nhân sự cho 358 doanh nghiệp — và vẫn giữ cách làm
              ngày đầu: nói rõ căn cứ, làm đúng hạn, chịu trách nhiệm bằng con số.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/lien-he" className="inline-flex items-center gap-2 rounded-full grad-brand px-6 py-3.5 font-semibold text-paper-soft transition-transform hover:-translate-y-0.5">
                Nói chuyện với chúng tôi <Icon name="arrow" size={17} />
              </Link>
              <Link href="/dich-vu" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-semibold text-ink transition-colors hover:border-forest hover:text-forest">
                Xem dịch vụ
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border border-line shadow-lift">
              <img src={px(7653774, 1100, 820)} alt="Đội ngũ Chị HR trong buổi họp nghiệp vụ" className="kenburns h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-4 w-56 rounded-2xl border border-line bg-paper p-4 shadow-lift sm:-left-8">
              <p className="eyebrow">Cam kết 2027</p>
              <p className="font-display mt-1.5 text-[1.7rem] leading-none text-forest">0 kỳ lương trễ</p>
              <p className="mt-1.5 text-[0.8rem] text-ink-soft">liên tiếp 36 tháng gần nhất</p>
            </div>
          </div>
        </div>
      </section>

      <StatsBand stats={stats} />

      <section className="mx-auto max-w-[1240px] px-5 py-14 sm:px-6">
        <SectionHeading eyebrow="Hành trình" title="Mười một năm, sáu bước ngoặt" />
        <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {milestones.map((m, i) => (
            <Reveal as="li" key={m.year} delay={(i % 3) * 90}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-line bg-paper-soft p-6">
                <span className="absolute right-4 top-3 font-display text-[3.4rem] leading-none text-paper-deep">
                  {m.year.slice(2)}
                </span>
                <p className="eyebrow relative text-brass">{m.year}</p>
                <h3 className="font-display relative mt-2 text-[1.3rem] leading-snug text-ink">{m.title}</h3>
                <p className="relative mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">{m.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="grad-dark relative overflow-hidden py-16 text-paper-soft">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6">
          <span className="eyebrow flex items-center gap-2 text-amber-soft">
            <span className="h-[2px] w-10 grad-line" /> Nguyên tắc làm việc
          </span>
          <h2 className="font-display balanced mt-3 max-w-2xl text-[2.2rem] leading-tight sm:text-[2.7rem]">
            Bốn điều chúng tôi không thương lượng
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="group h-full rounded-3xl border border-paper-soft/15 bg-paper-soft/5 p-6 transition-colors hover:bg-paper-soft/10">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brass/20 text-amber-soft">
                    <Icon name={v.icon} size={22} />
                  </span>
                  <h3 className="font-display mt-4 text-[1.35rem]">{v.title}</h3>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-mint/80">{v.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Đội ngũ"
          title="Người trực tiếp làm việc với doanh nghiệp của bạn"
          lead="Mỗi khách hàng có một tài khoản phụ trách được giới thiệu bằng tên và số điện thoại ngay từ tuần đầu."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 80}>
              <div className="card-tilt h-full rounded-3xl border border-line bg-paper-soft p-6 shadow-card">
                <div className="flex items-center gap-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl grad-brand font-display text-[1.25rem] text-paper-soft">
                    {t.name.split(" ").slice(-2)[0]?.[0]}
                    {t.name.split(" ").slice(-1)[0]?.[0]}
                  </span>
                  <div>
                    <h3 className="font-semibold leading-tight text-ink">{t.name}</h3>
                    <p className="mt-0.5 text-[0.82rem] text-forest">{t.role}</p>
                  </div>
                </div>
                <p className="mt-4 text-[0.88rem] leading-relaxed text-ink-soft">{t.bio}</p>
                <span className="mt-4 inline-block rounded-full bg-paper-deep px-3 py-1 text-[0.8rem] text-ink-soft">
                  {t.tag}
                </span>
              </div>
            </Reveal>
          ))}
          <Reveal delay={160}>
            <Link
              href="/tuyen-dung"
              className="flex h-full min-h-[190px] flex-col justify-center rounded-3xl border border-dashed border-forest/40 bg-mint/25 p-6 text-center transition-colors hover:bg-mint/40"
            >
              <Icon name="users" size={26} className="mx-auto text-forest" />
              <p className="font-display mt-3 text-[1.25rem] text-ink">Chúng tôi đang tuyển 6 vị trí</p>
              <p className="mt-2 text-[0.86rem] text-ink-soft">Xem tin tuyển dụng và ứng tuyển trong 2 phút.</p>
            </Link>
          </Reveal>
        </div>
      </section>

      <Testimonials items={testimonials} />
    </div>
  );
}
