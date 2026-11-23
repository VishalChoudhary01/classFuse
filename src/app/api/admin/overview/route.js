import { NextResponse } from "next/server";
import { getAdminOverview } from "@/app/lib/admin/overview-repository";
import { requireAdmin } from "@/app/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await requireAdmin();

    const overview = await getAdminOverview();

    return NextResponse.json(overview, {
      headers: {
        "Cache-Control": "private, no-store, max-age=0",
      },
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
      "[ClassFuse] Admin overview failed:",
      error?.name || "UnknownError",
    );

    return NextResponse.json(
      { error: "The admin overview could not be loaded." },
      { status: 503 },
    );
  }
}
