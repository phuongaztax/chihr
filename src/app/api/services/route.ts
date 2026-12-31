import { NextResponse } from "next/server";
import { getServices } from "@/lib/repo";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await getServices();
    return NextResponse.json({
      total: rows.length,
      services: rows.map((s) => ({
        slug: s.slug,
        title: s.title,
        tagline: s.tagline,
        excerpt: s.excerpt,
        icon: s.icon,
        priceFrom: s.priceFrom,
        priceUnit: s.priceUnit,
        sla: s.sla,
        highlights: s.highlights,
        metrics: s.metrics,
      })),
    });
  } catch (error) {
    console.error("API services:", error);
    return NextResponse.json(
      { error: "Lỗi dữ liệu dịch vụ" },
      { status: 500 },
    );
  }
}
