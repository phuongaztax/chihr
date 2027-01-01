import Link from "next/link";
import ConsultForm from "@/components/blocks/ConsultForm";
import { FaqAccordion } from "@/components/home/Sections";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/Reveal";
import { countLeads, getServices } from "@/lib/repo";
import { serviceSeed, siteFaqs } from "@/data/services";
import NewsletterForm from "@/components/layout/NewsletterForm";
import { EMAIL, EMAIL_HREF, PHONE, PHONE_HREF } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Liên hệ & đặt lịch tư vấn nhân sự",
  description:
    `Đặt lịch tư vấn miễn phí dịch vụ payroll, hồ sơ quyết toán thuế TNCN và tư vấn luật lao động. Hotline ${PHONE}, phản hồi trong 4 giờ làm việc.`,
};

const office = {
  legal: "Dịch vụ nhân sự Chị HR",
  city: "Thông tin liên hệ",
  tel: PHONE,
  email: EMAIL,
  hours: "Thứ Hai – Thứ Sáu · 8:00–17:30",
  coverage: "Phục vụ khách hàng tại TP.HCM, Bình Dương, Đồng Nai, Long An, Vũng Tàu và toàn quốc (từ xa).",
};

export default async function ContactPage() {
  let services: { slug: string; title: string }[] = [];
  let received = 0;
  try {
    const rows = await getServices();
    services = rows.map((s) => ({ slug: s.slug, title: s.title }));
    received = await countLeads();
  } catch {
    services = serviceSeed.map((s) => ({ slug: s.slug, title: s.title }));
  }
  if (!services.length) services = serviceSeed.map((s) => ({ slug: s.slug, title: s.title }));

  return (
    <div>
      <section className="grain relative overflow-hidden border-b border-line grad-dark text-paper-soft">
        <div className="rule-grid pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow text-amber-soft">Liên hệ</p>
            <h1 className="font-display mt-3 text-[2.4rem] leading-tight sm:text-[3rem]">
              Đặt lịch tư vấn — <em className="text-mint not-italic">chúng tôi gọi lại trong 2 giờ</em>
            </h1>
            <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-mint/80">
              Kể bạn đang nghẽn ở khâu nào: bảng lương trễ, quyết toán thuế TNCN chưa xong, hồ sơ bảo hiểm lộn
              xộn hay chuẩn bị có thanh tra. Buổi khảo sát đầu tiên miễn phí, có biên bản hiện trạng.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { i: "phone" as const, k: PHONE, v: "Hotline toàn quốc" },
              { i: "mail" as const, k: EMAIL, v: "Báo giá & hợp tác" },
              { i: "pin" as const, k: "TP.HCM và toàn quốc", v: "Khu vực phục vụ" },
              { i: "clock" as const, k: "4 giờ làm việc", v: "Thời gian phản hồi" },
            ].map((c) => (
              <div key={c.k} className="rounded-2xl border border-paper-soft/15 bg-paper-soft/5 p-4">
                <Icon name={c.i} size={20} className="text-brass" />
                <p className="mt-2.5 text-[0.95rem] font-semibold text-paper-soft [overflow-wrap:anywhere]">{c.k}</p>
                <p className="mt-0.5 text-[0.8rem] text-mint/70">{c.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.15fr_1fr]">
        <ConsultForm source="lien-he" serviceOptions={services} title="Form yêu cầu tư vấn" note="Đã có hơn 9.400 doanh nghiệp liên hệ qua biểu mẫu này." />

        <div className="space-y-6">
          <div className="rounded-3xl border border-line bg-paper-deep/50 p-6">
            <p className="eyebrow flex items-center gap-2">
              <span className="pulse-dot h-2 w-2 rounded-full bg-jade" /> Yêu cầu đã tiếp nhận
            </p>
            <p className="font-display mt-2 text-[2.4rem] leading-none text-forest">
              {1204 + received}
            </p>
            <p className="mt-1.5 text-[0.86rem] text-ink-soft">
              yêu cầu tư vấn được ghi nhận qua website. Mỗi yêu cầu đều được phản hồi bằng tên người phụ
              trách cụ thể.
            </p>
          </div>

          <OfficeCard info={office} />

          <div className="rounded-3xl border border-line grad-dark p-6 text-paper-soft">
            <h3 className="font-display text-[1.3rem]">Nhận bản tin nhân sự mỗi sáng thứ Hai</h3>
            <p className="mt-2 text-[0.88rem] leading-relaxed text-mint/80">
              Tóm tắt văn bản mới, bảng tra cứu ngưỡng lương – thuế và việc phải làm theo tuần.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1000px] px-5 pb-16 sm:px-6">
        <SectionHeading eyebrow="Giải đáp nhanh" title="Trước khi bạn gọi" />
        <div className="mt-8">
          <FaqAccordion items={siteFaqs.slice(0, 4)} />
        </div>
        <p className="mt-6 text-[0.9rem] text-ink-soft">
          Muốn tìm hiểu trước về dịch vụ? Xem{" "}
          <Link href="/dich-vu" className="font-semibold text-forest underline underline-offset-4">
            danh mục 7 nhóm dịch vụ
          </Link>{" "}
          hoặc{" "}
          <Link href="/bang-gia" className="font-semibold text-forest underline underline-offset-4">
            bảng giá và máy tính chi phí
          </Link>
          .
        </p>
      </section>
    </div>
  );
}

function OfficeCard({ info }: { info: typeof office }) {
  return (
    <div className="edge-grad overflow-hidden rounded-3xl border border-line bg-paper-soft shadow-card">
      <div className="p-6">
        <p className="eyebrow">{info.city}</p>
        <h3 className="font-display mt-1.5 text-[1.4rem] leading-snug text-ink">{info.legal}</h3>
        <div className="mt-3 grid gap-2 text-[0.9rem] text-ink-soft">
          <a href={PHONE_HREF} className="flex items-center gap-2 hover:text-forest">
            <Icon name="phone" size={17} className="text-brass" /> {info.tel}
          </a>
          <a href={EMAIL_HREF} className="flex items-center gap-2 hover:text-forest">
            <Icon name="mail" size={17} className="text-brass" /> {info.email}
          </a>
          <p className="flex items-center gap-2">
            <Icon name="clock" size={17} className="text-forest" /> {info.hours}
          </p>
        </div>
        <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-faint">{info.coverage}</p>
      </div>

      <div className="grid gap-px bg-line sm:grid-cols-3">
        {[
          { k: "Email", v: EMAIL },
          { k: "Liên hệ nhanh", v: PHONE },
          { k: "Giờ làm việc", v: "8:00 – 17:30" },
        ].map((b) => (
          <div key={b.k} className="bg-paper-soft px-5 py-4">
            <p className="text-[0.8rem] uppercase tracking-wider text-ink-faint">{b.k}</p>
            <p className="mt-1 break-words text-[0.86rem] font-semibold text-ink">{b.v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
