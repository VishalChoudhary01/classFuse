import { NextResponse } from "next/server";
import {
  deleteAdminHistoryRecord,
  getAdminHistoryRecord,
} from "@/app/lib/admin/history-repository";
import { requireAdmin } from "@/app/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authErrorResponse(error) {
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

  return null;
}

async function readHistoryId(params) {
  const { id } = await params;

  if (typeof id !== "string" || !/^[a-f\d]{24}$/i.test(id)) {
    return null;
  }

  return id;
}

export async function GET(_request, { params }) {
  try {
    await requireAdmin();
    const historyId = await readHistoryId(params);

    if (!historyId) {
      return NextResponse.json(
        { error: "Invalid history ID." },
        { status: 400 },
      );
    }

    const item = await getAdminHistoryRecord(historyId);

    if (!item) {
      return NextResponse.json(
        { error: "History record not found." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { item },
      {
        headers: { "Cache-Control": "private, no-store, max-age=0" },
      },
    );
  } catch (error) {
    const authResponse = authErrorResponse(error);
    if (authResponse) return authResponse;

    console.error(
      "[ClassFuse] Admin history detail failed:",
      error?.name || "UnknownError",
    );
    return NextResponse.json(
      { error: "History record could not be loaded." },
      { status: 503 },
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const admin = await requireAdmin();
    const historyId = await readHistoryId(params);

    if (!historyId) {
      return NextResponse.json(
        { error: "Invalid history ID." },
        { status: 400 },
      );
    }

    const result = await deleteAdminHistoryRecord({ actor: admin, historyId });

    if (!result.ok) {
      return NextResponse.json(
        {
          error:
            result.reason === "CONFLICT"
              ? "The history record changed during deletion. Refresh and try again."
              : "History record not found.",
        },
        { status: result.reason === "CONFLICT" ? 409 : 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "History record permanently deleted.",
    });
  } catch (error) {
    const authResponse = authErrorResponse(error);
    if (authResponse) return authResponse;

    console.error(
      "[ClassFuse] Admin history deletion failed:",
      error?.name || "UnknownError",
    );
    return NextResponse.json(
      { error: "History record could not be deleted." },
      { status: 503 },
    );
  }
}
