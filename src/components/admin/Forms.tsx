"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import { login, saveItem, type ActionState } from "@/app/admin/actions";
import type { AdminType, Field } from "@/lib/admin-fields";

const input =
  "w-full rounded-xl border border-line bg-paper-soft px-3.5 py-2.5 text-[0.95rem] outline-none focus:border-forest focus:ring-4 focus:ring-forest/10";
const label = "mb-1.5 block text-[0.88rem] font-semibold";
const button = "rounded-full bg-forest px-6 py-3 font-semibold text-paper-soft disabled:opacity-60";

export function LoginForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(login, null);
  return (
    <form action={action} className="mt-6">
      <label className={label} htmlFor="password">Mật khẩu</label>
      <input id="password" name="password" type="password" autoComplete="current-password" required className={input} />
      {state ? <p role="alert" className="mt-3 text-[0.9rem] text-clay">{state.message}</p> : null}
      <button type="submit" disabled={pending} className={`${button} mt-5`}>
        {pending ? "Đang kiểm tra…" : "Đăng nhập"}
      </button>
    </form>
  );
}

type Values = Record<string, unknown>;
type Category = { id: number; name: string };

function Control({ field: f, value, categories }: { field: Field; value: unknown; categories: Category[] }) {
  const common = { id: f.name, name: f.name, className: input, required: !f.optional };
  switch (f.kind) {
    case "area":
      return <textarea {...common} rows={3} defaultValue={String(value ?? "")} />;
    case "long":
      return <textarea {...common} rows={24} defaultValue={String(value ?? "")} />;
    case "lines": {
      const items = (value as string[]) ?? [];
      return <textarea {...common} rows={Math.max(3, items.length + 1)} defaultValue={items.join("\n")} />;
    }
    case "category":
      return (
        <select {...common} required={false} defaultValue={String(value ?? "")}>
          <option value="">Không có</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      );
    case "number":
      return <input {...common} type="number" min={0} step={1} defaultValue={String(value ?? "")} />;
    case "date":
    case "url":
      return <input {...common} type={f.kind} defaultValue={String(value ?? "")} />;
    default:
      return <input {...common} type="text" defaultValue={String(value ?? "")} />;
  }
}

export function EditForm({ type, id, fields, values, categories }: {
  type: AdminType;
  id: number;
  fields: Field[];
  values: Values;
  categories: Category[];
}) {
  const [state, dispatch, pending] = useActionState<ActionState, FormData>(saveItem.bind(null, type, id), null);

  // Không dùng <form action> vì React sẽ xoá phần đang sửa khi lưu bị lỗi.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => dispatch(data));
  };

  return (
    <form onSubmit={submit} className="mt-7 space-y-6">
      {fields.map((f) =>
        f.kind === "check" ? (
          <label key={f.name} className="flex items-center gap-3 font-semibold">
            <input type="checkbox" name={f.name} defaultChecked={Boolean(values[f.name])} className="h-5 w-5" />
            {f.label}
          </label>
        ) : f.kind === "pairs" ? (
          <fieldset key={f.name}>
            <legend className={label}>{f.label}</legend>
            <div className="space-y-3">
              {((values[f.name] as Record<string, string>[]) ?? []).map((item, i) => (
                <div key={i} className="grid gap-2 sm:grid-cols-[1fr_2fr]">
                  {f.keys!.map((k) => (
                    <textarea
                      key={k}
                      name={`${f.name}.${i}.${k}`}
                      aria-label={`${f.label} ${i + 1}`}
                      rows={3}
                      required
                      defaultValue={item[k]}
                      className={input}
                    />
                  ))}
                </div>
              ))}
            </div>
          </fieldset>
        ) : (
          <div key={f.name}>
            <label className={label} htmlFor={f.name}>{f.label}</label>
            <Control field={f} value={values[f.name]} categories={categories} />
            {f.hint ? <p className="mt-1 text-[0.82rem] text-ink-soft">{f.hint}</p> : null}
          </div>
        ),
      )}
      <div className="sticky bottom-0 flex flex-wrap items-center gap-4 border-t border-line bg-paper py-4">
        <button type="submit" disabled={pending} className={button}>{pending ? "Đang lưu…" : "Lưu thay đổi"}</button>
        {state && !pending ? (
          <p role="status" className={state.ok ? "text-forest" : "text-clay"}>{state.message}</p>
        ) : null}
      </div>
    </form>
  );
}
