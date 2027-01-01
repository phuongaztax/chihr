import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { HideOnAdmin, ScrollTop } from "@/components/ui/Chrome";
import { getPosts, getServices } from "@/lib/repo";
import { postSeed } from "@/data/posts";
import { serviceSeed } from "@/data/services";
import { SITE_URL } from "@/lib/site";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Chị HR — Dịch vụ nhân sự & tin tức nhân sự mới nhất",
    template: "%s | Chị HR",
  },
  description:
    "Dịch vụ nhân sự trọn gói cho doanh nghiệp Việt: tiền lương – bảo hiểm, hồ sơ quyết toán thuế TNCN, tư vấn tuân thủ luật lao động. Cập nhật tin nhân sự, chính sách mới mỗi ngày.",
  openGraph: {
    title: "Chị HR — Dịch vụ nhân sự trọn gói",
    description:
      "Payroll, bảo hiểm, hồ sơ thuế TNCN, tuân thủ luật lao động cho 358 doanh nghiệp. Blog nhân sự cập nhật chính sách mới nhất.",
    type: "website",
    locale: "vi_VN",
    siteName: "Chị HR",
    images: [{ url: "/brand/chi-hr-og.png", width: 1200, height: 630, alt: "Chị HR — Dịch vụ nhân sự & bảng tin nhân sự" }],
  },
  twitter: { card: "summary_large_image", title: "Chị HR", description: "Dịch vụ nhân sự trọn gói & bảng tin nhân sự mới nhất" },
  robots: { index: true, follow: true },
  keywords: [
    "dịch vụ nhân sự",
    "dịch vụ payroll",
    "quyết toán thuế TNCN",
    "bảo hiểm xã hội",
    "tin tức nhân sự",
    "luật lao động 2026",
  ],
};

async function headerData() {
  const fallbackServices = serviceSeed.slice(0, 8).map((s) => ({
    slug: s.slug,
    title: s.title,
    tagline: s.tagline,
    icon: s.icon,
  }));
  const fallbackTicker = postSeed.slice(0, 5).map((p) => ({ title: p.title, slug: p.slug }));

  try {
    const rows = await getPosts({ limit: 5 });
    const svc = await getServices();
    return {
      services: svc.length
        ? svc.slice(0, 8).map((s) => ({
            slug: s.slug,
            title: s.title,
            tagline: s.tagline,
            icon: s.icon as any,
          }))
        : fallbackServices,
      ticker: rows.length ? rows.map((p) => ({ title: p.title, slug: p.slug })) : fallbackTicker,
    };
  } catch {
    return { services: fallbackServices, ticker: fallbackTicker };
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { services, ticker } = await headerData();
  return (
    <html lang="vi" className={beVietnam.variable}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <HideOnAdmin>
          <Header services={services} ticker={ticker} />
        </HideOnAdmin>
        <main className="relative pb-14 sm:pb-0">{children}</main>
        <HideOnAdmin>
          <Footer />
          <ScrollTop />
        </HideOnAdmin>
      </body>
    </html>
  );
}
