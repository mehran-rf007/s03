// ورود/ثبت‌نام سمت سرور — مرورگر هرگز مستقیم به Supabase وصل نمی‌شود
// (لازم برای کاربران ایران؛ سرور Render به Supabase دسترسی دارد)
import { NextRequest, NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabaseServer";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const { email, password, mode } = await req.json().catch(() => ({}) as any);
  if (!email || !password) {
    return NextResponse.json({ error: "ایمیل و رمز عبور لازم است" }, { status: 400 });
  }

  const supabase = createServerSupabase();

  if (mode === "signup") {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ ok: true, signedUp: true });
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ ok: true });
}
