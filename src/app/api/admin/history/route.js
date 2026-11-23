import { NextResponse } from "next/server";
import { listAdminHistoryRecords } from "@/app/lib/admin/history-repository";
import { requireAdmin } from "@/app/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const result = await listAdminHistoryRecords({
      search: searchParams.get("search") || "",
      userId: searchParams.get("userId") || "",
      page: searchParams.get("page") || 1,
      limit: searchParams.get("limit") || 20,
    });

    return NextResponse.json(result, {
      headers: { "Cache-Control": "private, no-store, max-age=0" },
    });
  } catch (error) {
    if (error?.code === "UNAUTHENTICATED") {
      return NextResponse.json(
        { error: "Sign in to access the admin workspace." },
        { status: 401 },
      );
    }

    if (error?.code === "FORBIDDEN") {
      return NextResponse.json(
        { error: "Administrator access required." },
        { status: 403 },
      );
    }

    console.error(
      "[ClassFuse] Admin history list failed:",
      error?.name || "UnknownError",
    );
    return NextResponse.json(
      { error: "Global history could not be loaded." },
      { status: 503 },
    );
  }
}
