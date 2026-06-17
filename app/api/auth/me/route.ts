// وضعیت کاربر فعلی (سمت سرور)
import { NextResponse } from "next/server";
import { createServerSupabase } from "@/lib/supabaseServer";

export const runtime = "nodejs";

export async function GET() {
  const supabase = createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return NextResponse.json({ email: user?.email ?? null });
}
