"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { jobs, posts, services } from "@/db/schema";
import { adminEnabled, endSession, passwordMatches, requireAdmin, startSession } from "@/lib/admin-auth";
import { isAdminType, parseAdminForm } from "@/lib/admin-fields";
import { getStats } from "@/lib/repo";
import { seedDatabase } from "@/lib/seed";

export type ActionState = { ok?: boolean; message: string; at?: number } | null;

const TABLES = { posts, services, jobs };
const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; until: number }>();

export async function login(_prev: ActionState, form: FormData): Promise<ActionState> {
  if (!adminEnabled()) return { message: "Trang quản trị chưa được bật." };

  const ip = (await headers()).get("x-forwarded-for") ?? "local";
  const now = Date.now();
  for (const [key, f] of failures) if (f.until < now) failures.delete(key);
  const failed = failures.get(ip);
  if (failed && failed.count >= MAX_FAILS) {
    return { message: "Nhập sai quá nhiều lần. Vui lòng thử lại sau 15 phút." };
  }
  if (!passwordMatches(String(form.get("password") ?? ""))) {
    failures.set(ip, { count: (failed?.count ?? 0) + 1, until: now + LOCK_MS });
    return { message: "Mật khẩu không đúng." };
  }
  failures.delete(ip);
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

export async function saveItem(type: string, id: number, _prev: ActionState, form: FormData): Promise<ActionState> {
  await requireAdmin();
  if (!isAdminType(type) || !Number.isInteger(id)) return { message: "Nội dung không hợp lệ." };

  try {
    const table = TABLES[type];
    const [current] = await db.select().from(table).where(eq(table.id, id)).limit(1);
    if (!current) return { message: "Nội dung này không còn tồn tại." };

    const parsed = parseAdminForm(type, current, form);
    if ("error" in parsed) return { message: parsed.error };

    await db.update(table).set(parsed.values).where(eq(table.id, id));
  } catch (error) {
    console.error("Quản trị, lưu nội dung:", error);
    return { message: "Chưa lưu được, vui lòng thử lại." };
  }
  revalidatePath("/", "layout");
  return { ok: true, message: "Đã lưu. Thay đổi đã hiện trên web.", at: Date.now() };
}

/** Chỉ chạy khi DB chưa có nội dung nào, để không ghi đè dữ liệu thật. */
export async function loadSampleContent() {
  await requireAdmin();
  const stats = await getStats();
  if (!stats.posts && !stats.services && !stats.jobs) await seedDatabase();
  revalidatePath("/", "layout");
  redirect("/admin");
}
