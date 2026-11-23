import { NextResponse } from "next/server";
import { listAdminTestimonials } from "@/app/lib/admin/testimonial-repository";
import { requireAdmin } from "@/app/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);

    const result = await listAdminTestimonials({
      status: searchParams.get("status") || "pending",
      search: searchParams.get("search") || "",
      page: searchParams.get("page") || 1,
      limit: searchParams.get("limit") || 20,
    });

    return NextResponse.json(result, {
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
      "[ClassFuse] Admin testimonial list failed:",
      error?.name || "UnknownError",
    );

    return NextResponse.json(
      { error: "The moderation queue could not be loaded." },
      { status: 503 },
    );
  }
}
