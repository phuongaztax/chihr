import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/Forms";
import { adminEnabled, isAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="font-display text-[1.9rem]">Đăng nhập quản trị</h1>
      {adminEnabled() ? (
        <LoginForm />
      ) : (
        <p className="mt-4 text-ink-soft">
          Trang quản trị chưa bật. Đặt <code>ADMIN_PASSWORD</code> từ 12 ký tự trong file <code>.env</code> rồi
          khởi động lại web.
        </p>
      )}
    </div>
  );
}
