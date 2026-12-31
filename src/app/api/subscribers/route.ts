import { NextResponse } from "next/server";
import { upsertSubscriber } from "@/lib/repo";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: Record<string, string>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Dữ liệu không hợp lệ" }, { status: 400 });
  }

  const email = (body.email ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json({ error: "Email không hợp lệ" }, { status: 422 });
  }

  try {
    const result = await upsertSubscriber(email, body.frequency || "weekly");
    return NextResponse.json({
      ok: true,
      subscribed: result.subscribed,
      message: result.subscribed
        ? "Đã đăng ký bản tin thành công."
        : "Email này đã ở trong danh sách nhận tin.",
    });
  } catch (error) {
    console.error("API subscribers:", error);
    return NextResponse.json(
      { error: "Chưa đăng ký được, vui lòng thử lại sau." },
      { status: 500 },
    );
  }
}
