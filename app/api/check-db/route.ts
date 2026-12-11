import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/require-admin";

export async function GET() {
  try {
    const { supabase } = await requireAdmin();

    // Fetch a single record to inspect keys
    const { data: record } = await supabase
      .from("admissions")
      .select("id")
      .limit(1)
      .maybeSingle();

    return NextResponse.json({
      ok: true,
      hasRecord: !!record,
    });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Unauthorized";
    const status = msg === "Forbidden" ? 403 : 401;
    return NextResponse.json({ error: msg }, { status });
  }
}
