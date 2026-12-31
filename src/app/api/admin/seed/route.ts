import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { seedDatabase } from "@/lib/seed";

export const dynamic = "force-dynamic";

/** So sánh qua hash để thời gian xử lý không phụ thuộc nội dung mã. */
function tokenMatches(given: string, expected: string) {
  const digest = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(digest(given), digest(expected));
}

/** Xoá và nạp lại dữ liệu mẫu. Cần header "Authorization: Bearer <ADMIN_SEED_TOKEN>". */
export async function POST(request: Request) {
  const token = process.env.ADMIN_SEED_TOKEN;
  if (!token) return NextResponse.json({ error: "Not found" }, { status: 404 });
  if (!tokenMatches(request.headers.get("authorization") ?? "", `Bearer ${token}`)) {
    return NextResponse.json({ error: "Không có quyền thực hiện" }, { status: 401 });
  }

  try {
    return NextResponse.json({ ok: true, ...(await seedDatabase()) });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Seed thất bại" },
      { status: 500 },
    );
  }
}
