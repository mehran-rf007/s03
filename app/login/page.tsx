"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      // ورود/ثبت‌نام از طریق روت سرور انجام می‌شود؛ مرورگر مستقیم به Supabase وصل نمی‌شود
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, password, mode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا رخ داد");

      if (mode === "signup" && data.signedUp) {
        setMsg(
          "ثبت‌نام انجام شد. اگر تأیید ایمیل روشن است ایمیلت را چک کن؛ وگرنه همین حالا وارد شو.",
        );
        setMode("signin");
      } else {
        router.push("/studio");
        router.refresh();
      }
    } catch (err: any) {
      setMsg(err.message ?? "خطا رخ داد");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="mx-auto max-w-sm px-6 py-16">
      <h1 className="mb-6 text-2xl font-bold">
        {mode === "signin" ? "ورود" : "ثبت‌نام"}
      </h1>

      <form onSubmit={submit} className="space-y-4">
        <input
          type="email"
          required
          placeholder="ایمیل"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border px-3 py-2"
        />
        <input
          type="password"
          required
          minLength={6}
          placeholder="رمز عبور (حداقل ۶ کاراکتر)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border px-3 py-2"
        />
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-lg bg-neutral-900 px-4 py-2 text-white disabled:opacity-40"
        >
          {busy ? "لطفاً صبر کن…" : mode === "signin" ? "ورود" : "ثبت‌نام"}
        </button>
      </form>

      {msg && <p className="mt-4 text-sm text-neutral-700">{msg}</p>}

      <button
        onClick={() => {
          setMode(mode === "signin" ? "signup" : "signin");
          setMsg(null);
        }}
        className="mt-6 text-sm text-neutral-500 underline"
      >
        {mode === "signin" ? "حساب نداری؟ ثبت‌نام کن" : "حساب داری؟ وارد شو"}
      </button>

      <div className="mt-8">
        <Link href="/" className="text-sm text-neutral-400 underline">
          → بازگشت به صفحه‌ی اصلی
        </Link>
      </div>
    </main>
  );
}
