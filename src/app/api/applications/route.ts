import { NextResponse } from "next/server";
import { insertApplication } from "@/lib/repo";
import { JOBS_OPEN } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!JOBS_OPEN) return NextResponse.json({ error: "Hiện không nhận hồ sơ ứng tuyển" }, { status: 404 });

  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const email = (body.email ?? "").trim().toLowerCase();

  if (name.length < 2) {
    return NextResponse.json({ error: "Vui lòng nhập họ tên" }, { status: 422 });
  }
  if (!/^[0-9+().\s-]{8,17}$/.test(phone)) {
    return NextResponse.json({ error: "Số điện thoại không hợp lệ" }, { status: 422 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json({ error: "Email không hợp lệ" }, { status: 422 });
  }
  if (!body.jobSlug) {
    return NextResponse.json({ error: "Thiếu vị trí ứng tuyển" }, { status: 422 });
  }

  try {
    const row = await insertApplication({
      jobSlug: body.jobSlug,
      name,
      phone,
      email,
      experience: (body.experience ?? "").trim() || "chưa cập nhật",
      expectedSalary: body.expectedSalary ? Number(body.expectedSalary) : null,
      note: (body.note ?? "").trim() || null,
    });
    return NextResponse.json({
      ok: true,
      id: row.id,
      reference: `UD-${String(row.id).padStart(5, "0")}`,
      message: "Đã nhận hồ sơ. Bộ phận tuyển dụng sẽ phản hồi trong 3 ngày làm việc.",
    });
  } catch (error) {
    console.error("API applications:", error);
    return NextResponse.json(
      { error: "Chưa gửi được hồ sơ, vui lòng thử lại sau." },
      { status: 500 },
    );
  }
}
