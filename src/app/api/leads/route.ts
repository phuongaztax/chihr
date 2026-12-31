import { NextResponse } from "next/server";
import { countLeads, insertLead } from "@/lib/repo";
import { PHONE } from "@/lib/site";

export const dynamic = "force-dynamic";

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phoneOk = (v: string) => /^[0-9+().\s-]{8,17}$/.test(v);

export async function POST(request: Request) {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu gửi lên không hợp lệ" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim().toLowerCase();
  const message = (body.message ?? "").trim();

  if (name.length < 2) {
    return NextResponse.json({ error: "Vui lòng nhập họ và tên đầy đủ" }, { status: 422 });
  }
  if (!phoneOk(phone)) {
    return NextResponse.json({ error: "Số điện thoại không hợp lệ (8–15 chữ số)" }, { status: 422 });
  }
  if (!emailOk(email)) {
    return NextResponse.json({ error: "Email không hợp lệ" }, { status: 422 });
  }

  try {
    const lead = await insertLead({
      name,
      phone,
      email,
      company: (body.company ?? "").trim() || null,
      serviceSlug: body.serviceSlug || null,
      headcount: body.headcount || null,
      message: message || null,
      source: body.source || "website",
    });
    return NextResponse.json({
      ok: true,
      id: lead.id,
      reference: `CHR-${String(lead.id).padStart(5, "0")}`,
      message: "Cảm ơn bạn! Chuyên viên Chị HR sẽ liên hệ trong vòng 2 giờ làm việc.",
    });
  } catch (error) {
    console.error("API leads:", error);
    return NextResponse.json(
      { error: `Chưa ghi được yêu cầu, vui lòng thử lại sau hoặc gọi ${PHONE}.` },
      { status: 500 },
    );
  }
}

export async function GET() {
  try {
    return NextResponse.json({ leads: await countLeads() });
  } catch {
    return NextResponse.json({ leads: 0 });
  }
}
