import { NextResponse } from "next/server";
import {
  deleteAdminUser,
  getAdminUserDetail,
  updateAdminUserStatus,
} from "@/app/lib/admin/user-repository";
import { requireAdmin } from "@/app/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REQUEST_BYTES = 2048;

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

async function readUserId(params) {
  const { id } = await params;

  if (typeof id !== "string" || !/^[a-f\d]{24}$/i.test(id)) {
    return null;
  }

  return id;
}

export async function GET(_request, { params }) {
  try {
    await requireAdmin();

    const userId = await readUserId(params);

    if (!userId) {
      return NextResponse.json({ error: "Invalid user ID." }, { status: 400 });
    }

    const user = await getAdminUserDetail(userId);

    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    return NextResponse.json(
      { user },
      {
        headers: { "Cache-Control": "private, no-store, max-age=0" },
      },
    );
  } catch (error) {
    const authResponse = authErrorResponse(error);
    if (authResponse) return authResponse;

    console.error(
      "[ClassFuse] Admin user detail failed:",
      error?.name || "UnknownError",
    );
    return NextResponse.json(
      { error: "The user details could not be loaded." },
      { status: 503 },
    );
  }
}

export async function PATCH(request, { params }) {
  try {
    const admin = await requireAdmin();
    const userId = await readUserId(params);

    if (!userId) {
      return NextResponse.json({ error: "Invalid user ID." }, { status: 400 });
    }

    const rawBody = await request.text();

    if (Buffer.byteLength(rawBody, "utf8") > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        { error: "The account update request is too large." },
        { status: 413 },
      );
    }

    let body;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid account update request." },
        { status: 400 },
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body) ||
      !["active", "suspended"].includes(body.status)
    ) {
      return NextResponse.json(
        { error: "Choose active or suspended status." },
        { status: 400 },
      );
    }

    const result = await updateAdminUserStatus({
      actor: admin,
      userId,
      status: body.status,
    });

    if (!result.ok) {
      const statusCode =
        result.reason === "INVALID_STATUS"
          ? 400
          : result.reason === "CANNOT_CHANGE_SELF"
            ? 409
            : result.reason === "CONFLICT"
              ? 409
              : 404;
      const message =
        result.reason === "CANNOT_CHANGE_SELF"
          ? "You cannot change your own administrator account."
          : result.reason === "CONFLICT"
            ? "The account changed during this request. Refresh and try again."
            : "User not found or account status cannot be changed.";

      return NextResponse.json({ error: message }, { status: statusCode });
    }

    return NextResponse.json({
      success: true,
      status: result.status,
      unchanged: result.unchanged === true,
      message: result.unchanged
        ? "The account already has this status."
        : result.status === "suspended"
          ? "User suspended. Their existing sessions have been invalidated."
          : "User reactivated. They must sign in again to start a new session.",
    });
  } catch (error) {
    const authResponse = authErrorResponse(error);
    if (authResponse) return authResponse;

    console.error(
      "[ClassFuse] Admin user status update failed:",
      error?.name || "UnknownError",
    );
    return NextResponse.json(
      { error: "The account status could not be updated." },
      { status: 503 },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const admin = await requireAdmin();
    const userId = await readUserId(params);

    if (!userId) {
      return NextResponse.json({ error: "Invalid user ID." }, { status: 400 });
    }

    const rawBody = await request.text();

    if (Buffer.byteLength(rawBody, "utf8") > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        { error: "The deletion confirmation is too large." },
        { status: 413 },
      );
    }

    let body;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Explicit deletion confirmation is required." },
        { status: 400 },
      );
    }

    if (body?.confirm !== true) {
      return NextResponse.json(
        { error: "Explicit deletion confirmation is required." },
        { status: 400 },
      );
    }

    const result = await deleteAdminUser({ actor: admin, userId });

    if (!result.ok) {
      const isSelf = result.reason === "CANNOT_DELETE_SELF";
      return NextResponse.json(
        {
          error: isSelf
            ? "You cannot delete your own administrator account."
            : "User not found or account cannot be deleted.",
        },
        { status: isSelf ? 409 : 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "User account and associated data were permanently deleted.",
    });
  } catch (error) {
    const authResponse = authErrorResponse(error);
    if (authResponse) return authResponse;

    console.error(
      "[ClassFuse] Admin user deletion failed:",
      error?.name || "UnknownError",
    );
    return NextResponse.json(
      { error: "The account could not be deleted right now." },
      { status: 503 },
    );
  }
}
