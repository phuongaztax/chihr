"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export default function NewsletterForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  const dark = tone === "dark";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setState("error");
      setMsg("Email chưa hợp lệ, bạn kiểm tra lại nhé.");
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "footer" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Lỗi");
      setState("done");
      setMsg(data?.subscribed ? "Đã gửi đăng ký thành công." : "Bạn đã đăng ký trước đó.");
      setEmail("");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Có lỗi xảy ra, thử lại sau.");
    }
  }

  return (
    <form onSubmit={submit} className="mt-4">
      <div
        className={`flex items-center gap-2 rounded-full border p-1.5 pl-4 ${
          dark ? "border-paper-soft/25 bg-paper-soft/10" : "border-line bg-paper-soft"
        }`}
      >
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          placeholder="email@congty.vn"
          aria-label="Email nhận bản tin nhân sự"
          className={`w-full bg-transparent text-[0.9rem] outline-none ${
            dark ? "placeholder:text-mint/60" : "placeholder:text-ink-faint"
          }`}
        />
        <button
          type="submit"
          disabled={state === "sending"}
          className={`shrink-0 rounded-full px-4 py-2.5 text-[0.82rem] font-semibold transition-transform hover:-translate-y-0.5 disabled:opacity-60 ${
            dark ? "bg-brass text-paper-soft" : "grad-brand text-paper-soft"
          }`}
        >
          {state === "sending" ? "Đang gửi…" : "Nhận tin"}
        </button>
      </div>
      {msg ? (
        <p
          className={`mt-2 text-[0.8rem] ${
            state === "error" ? "text-clay" : dark ? "text-mint" : "text-forest"
          }`}
        >
          {state === "done" ? <Icon name="check" size={13} className="mr-1 inline" /> : null}
          {msg}
        </p>
      ) : (
        <p className={`mt-2 text-[0.8rem] ${dark ? "text-mint/60" : "text-ink-faint"}`}>
          Bản tin thứ Hai hằng tuần: chính sách mới, mẫu biểu, việc làm.
        </p>
      )}
    </form>
  );
}
