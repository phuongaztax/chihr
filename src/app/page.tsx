import Link from "next/link";
import Hero from "@/components/home/Hero";
import {
  CtaBand,
  FaqAccordion,
  InsightSection,
  ProcessTimeline,
  ServiceTabs,
  StatsBand,
  Testimonials,
  ToolTeaser,
  TrustStrip,
} from "@/components/home/Sections";
import { Icon } from "@/components/ui/Icon";
import JsonLd from "@/components/ui/JsonLd";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { loadContent } from "@/lib/content";
import { processSteps, siteFaqs, stats, testimonials } from "@/data/services";
import { EMAIL, PHONE, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const compare = [
  ["Chi phí mỗi năm", "1 chuyên viên lương: 380–480 triệu (lương, BHXH, phần mềm, thiết bị)", "Từ 42 triệu/năm cho 20 nhân sự, tăng theo bậc số lượng"],
  ["Rủi ro sai sót", "Một người xử lý toàn bộ, không có lớp kiểm tra độc lập", "Ba lớp soát xét, cam kết bồi thường lãi chậm nộp"],
  ["Khi nhân sự nghỉ việc", "Đứt kỳ lương, bàn giao tay đôi trong hoảng loạn", "Đội dự phòng vận hành liên tục, không gián đoạn kỳ"],
  ["Cập nhật chính sách", "Tự đọc văn bản, thường chậm 1–3 tháng", "Alert luật mới + checklist việc phải làm trong 48 giờ"],
  ["Báo cáo quản trị", "File Excel thủ công mỗi lần họp", "Dashboard quỹ lương, biến động, OT theo thời gian thực"],
];

const industries = [
  "Sản xuất & khu công nghiệp",
  "Bán lẻ & chuỗi cửa hàng",
  "Logistics & kho vận",
  "FDI & văn phòng đại diện",
  "Công nghệ & startup",
  "Xây dựng & cơ điện",
  "Dịch vụ lưu trú, F&B",
  "Dược phẩm & thiết bị y tế",
];

export default async function HomePage() {
  const { services, posts, categories, featured, recent, trending } = await loadContent();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              name: "Chị HR",
              legalName: "Dịch vụ nhân sự Chị HR",
              url: SITE_URL,
              telephone: PHONE,
              email: EMAIL,
              foundingDate: "2011",
              logo: `${SITE_URL}/brand/chi-hr-logo.svg`,
              description:
                "Dịch vụ nhân sự trọn gói: payroll, bảo hiểm, hồ sơ quyết toán thuế TNCN, tư vấn luật lao động, HRIS.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Thành phố Hồ Chí Minh",
                addressCountry: "VN",
              },
            },
            {
              "@type": "WebSite",
              name: "Chị HR — Bảng tin nhân sự",
              url: SITE_URL,
              inLanguage: "vi-VN",
              potentialAction: {
                "@type": "SearchAction",
                target: `${SITE_URL}/blog?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            },
          ],
        }}
      />
      <Hero latest={recent as any} />
      <TrustStrip tags={industries.slice(0, 6)} />

      <ServiceTabs items={services as any} />

      {/* ---------------- so sánh ---------------- */}
      <section className="mx-auto max-w-[1240px] px-5 pb-4 sm:px-6">
        <SectionHeading
          eyebrow="Vì sao thuê ngoài"
          title={
            <>
              Tự làm hay thuê ngoài? Đây là <span className="italic text-brass">bảng thật</span>, không phải khẩu hiệu.
            </>
          }
          lead="Số liệu tổng hợp từ 358 doanh nghiệp đã chuyển giao nghiệp vụ nhân sự cho Chị HR trong ba năm qua."
        />
        <Reveal className="mt-9 overflow-x-auto rounded-3xl border border-line bg-paper-soft shadow-card">
          <div className="grid min-w-[680px] grid-cols-[1fr_1.2fr_1.2fr] gap-px bg-line text-[0.86rem] sm:text-[0.88rem]">
            <div className="grad-dark px-5 py-4 text-[0.8rem] font-semibold uppercase tracking-wider text-mint/70">
              Hạng mục
            </div>
            <div className="grad-dark px-5 py-4 text-[0.8rem] font-semibold uppercase tracking-wider text-mint/70">
              Tự vận hành
            </div>
            <div className="grad-brand px-5 py-4 text-[0.8rem] font-semibold uppercase tracking-wider text-paper-soft">
              Dùng dịch vụ Chị HR
            </div>
            {compare.map(([k, a, b]) => (
              <div key={k} className="contents">
                <div className="bg-paper-soft px-5 py-4 font-semibold text-ink">{k}</div>
                <div className="bg-paper-soft px-5 py-4 leading-relaxed text-ink-soft">{a}</div>
                <div className="bg-mint/20 px-5 py-4 leading-relaxed text-ink">
                  <Icon name="check" size={15} className="mr-1.5 inline text-jade" />
                  {b}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <ProcessTimeline steps={processSteps} />
      <StatsBand stats={stats} />

      {/* ---------------- ngành nghề ---------------- */}
      <section className="mx-auto max-w-[1240px] px-5 py-10 sm:px-6">
        <div className="grid gap-8 rounded-3xl border border-line bg-paper-soft p-7 sm:p-9 lg:grid-cols-[1fr_1.15fr]">
          <div>
            <span className="eyebrow flex items-center gap-2">
              <span className="h-[2px] w-10 grad-line" /> Chúng tôi hiểu đặc thù ngành
            </span>
            <h2 className="font-display mt-3 text-[1.9rem] leading-tight text-ink">
              Mỗi ngành có một “nỗi đau” nhân sự rất khác nhau
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
              Nhà máy cần ca đêm và an toàn lao động. Chuỗi bán lẻ cần xoay ca và tính hoa hồng theo
              từng cửa hàng. Startup cần đóng bảo hiểm đúng hạn trong khi đội ngũ tăng 30% mỗi quý.
              Chúng tôi thiết kế quy trình theo đúng nhịp vận hành của bạn.
            </p>
            <Link
              href="/lien-he"
              className="link-arrow mt-6 inline-flex items-center gap-2 text-[0.9rem] font-semibold text-forest"
            >
              Nói chuyện về ngành của bạn <Icon name="arrow" size={17} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {industries.map((ind, i) => (
              <div
                key={ind}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-paper px-4 py-3.5 transition-all hover:-translate-y-0.5 hover:border-forest/40"
                style={{ transitionDelay: `${i * 15}ms` }}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brass/15 text-[0.8rem] font-bold text-brass">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[0.86rem] font-medium leading-snug text-ink">{ind}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InsightSection
        featured={featured}
        posts={recent as any}
        rows={trending as any}
        categories={categories as any}
      />

      <ToolTeaser />
      <Testimonials items={testimonials} />

      {/* ---------------- FAQ ---------------- */}
      <section className="mx-auto max-w-[1240px] px-5 py-8 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Câu hỏi thường gặp"
              title={<>Điều doanh nghiệp hỏi nhiều nhất</>}
            />
            <p className="mt-4 text-[0.92rem] leading-relaxed text-ink-soft">
              Không tìm thấy câu trả lời? Gửi câu hỏi cụ thể, chuyên viên của chúng tôi trả lời trong
              một ngày làm việc — miễn phí, kể cả khi bạn chưa hợp tác.
            </p>
            <Link
              href="/blog"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-forest/30 px-5 py-3 text-[0.88rem] font-semibold text-forest transition-colors hover:bg-ink hover:text-paper-soft"
            >
              Đọc blog nhân sự <Icon name="arrow" size={16} />
            </Link>
          </div>
          <FaqAccordion items={siteFaqs} />
        </div>
      </section>

      <CtaBand services={services as any} source="home" />
    </>
  );
}
