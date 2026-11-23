import { NextResponse } from "next/server";
import { listAdminUsers } from "@/app/lib/admin/user-repository";
import { requireAdmin } from "@/app/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function isMongoConnectionError(error) {
  const errorName = error?.name || error?.cause?.name || "";
  const errorCode = String(error?.code || error?.cause?.code || "");

  return (
    /MongoServerSelectionError|MongoNetworkError|MongoTopologyClosedError|MongoNetworkTimeoutError|MongoTimeoutError/.test(
      errorName,
    ) || /ECONNREFUSED|ETIMEDOUT|ENOTFOUND|ECONNRESET/.test(errorCode)
  );
}

export async function GET(request) {
  try {
    await requireAdmin();

    const { searchParams } = new URL(request.url);
    const result = await listAdminUsers({
      status: searchParams.get("status") || "all",
      role: searchParams.get("role") || "all",
      search: searchParams.get("search") || "",
      page: searchParams.get("page") || 1,
      limit: searchParams.get("limit") || 20,
    });

    return NextResponse.json(result, {
      headers: { "Cache-Control": "private, no-store, max-age=0" },
    });
  } catch (error) {
    if (error?.code === "UNAUTHENTICATED") {
      return NextResponse.json(
        {
          code: "UNAUTHENTICATED",
          error:
            "Your administrator session is no longer valid. Sign in again.",
        },
        { status: 401 },
      );
    }

    if (error?.code === "FORBIDDEN") {
      return NextResponse.json(
        {
          code: "FORBIDDEN",
          error: "Administrator access is required to view the user directory.",
        },
        { status: 403 },
      );
    }

    const databaseUnavailable = isMongoConnectionError(error);
    const message = databaseUnavailable
      ? "The database connection is temporarily unavailable. Check the MongoDB connection, network access list, and Preview environment configuration, then retry."
      : "The user directory request failed while reading account data. Check the server logs and database permissions, then retry.";

    console.error("[ClassFuse] Admin users list failed:", {
      name: error?.name || "UnknownError",
      code: error?.code || error?.cause?.code || null,
      databaseUnavailable,
    });

    return NextResponse.json(
      {
        code: databaseUnavailable
          ? "DATABASE_UNAVAILABLE"
          : "USER_DIRECTORY_QUERY_FAILED",
        error: message,
      },
      { status: 503 },
    );
  }
}
