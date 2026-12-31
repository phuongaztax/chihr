import "server-only";
import { createHmac, createHash, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "chihr_admin";
const SESSION_SECONDS = 8 * 60 * 60;
const MIN_PASSWORD = 12;

/** Trang quản trị chỉ bật khi ADMIN_PASSWORD đủ dài. */
export const adminEnabled = () => (process.env.ADMIN_PASSWORD ?? "").length >= MIN_PASSWORD;

const same = (a: string, b: string) => {
  const digest = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(digest(a), digest(b));
};

let signingKey: { password: string; key: Buffer } | undefined;

/** Khóa ký phiên lấy từ mật khẩu, nên đổi mật khẩu là mọi phiên cũ hết hiệu lực. */
function sign(value: string) {
  const password = process.env.ADMIN_PASSWORD!;
  if (signingKey?.password !== password) {
    signingKey = { password, key: scryptSync(password, "chi-hr-admin-session", 32) };
  }
  return createHmac("sha256", signingKey.key).update(value).digest("base64url");
}

export const passwordMatches = (given: string) =>
  adminEnabled() && same(given, process.env.ADMIN_PASSWORD!);

export async function startSession() {
  const expires = String(Date.now() + SESSION_SECONDS * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: SESSION_SECONDS,
  });
}

export async function endSession() {
  (await cookies()).delete({ name: COOKIE, path: "/admin" });
}

export async function isAdmin() {
  if (!adminEnabled()) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  if (!expires || !signature || !same(signature, sign(expires))) return false;
  return Number(expires) > Date.now();
}

/** Gọi ở đầu mọi trang và mọi action quản trị. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
