import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import {
  deleteAdminTestimonial,
  updateAdminTestimonialStatus,
} from "@/app/lib/admin/testimonial-repository";

import { requireAdmin } from "@/app/lib/auth/session";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_STATUSES = new Set(["approved", "rejected", "hidden"]);
const MAX_REQUEST_BYTES = 8 * 1024;

export async function PATCH(request, { params }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;

    if (typeof id !== "string" || !/^[a-f\d]{24}$/i.test(id)) {
      return NextResponse.json(
        { error: "Invalid testimonial ID." },
        { status: 400 },
      );
    }

    const rawBody = await request.text();

    if (Buffer.byteLength(rawBody, "utf8") > MAX_REQUEST_BYTES) {
      return NextResponse.json(
        { error: "The moderation request is too large." },
        { status: 413 },
      );
    }

    let body;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid moderation request." },
        { status: 400 },
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body) ||
      !ALLOWED_STATUSES.has(body.status)
    ) {
      return NextResponse.json(
        { error: "Choose approve, reject, or hide." },
        { status: 400 },
      );
    }

    if (
      body.moderationNote !== undefined &&
      typeof body.moderationNote !== "string"
    ) {
      return NextResponse.json(
        { error: "The moderation note must be text." },
        { status: 400 },
      );
    }

    const item = await updateAdminTestimonialStatus({
      actor: admin,
      testimonialId: id,
      status: body.status,
      moderationNote: body.moderationNote,
    });

    if (!item) {
      return NextResponse.json(
        { error: "Testimonial not found or no longer reviewable." },
        { status: 404 },
      );
    }

    revalidatePath("/", "page");
    revalidatePath("/api/testimonials");

    return NextResponse.json({
      item,
      message: `Testimonial ${body.status}.`,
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
      "[ClassFuse] Admin testimonial moderation failed:",
      error?.name || "UnknownError",
    );

    return NextResponse.json(
      { error: "The testimonial could not be moderated right now." },
      { status: 503 },
    );
  }
}

export async function DELETE(_request, { params }) {
  try {
    const admin = await requireAdmin();
    const { id } = await params;

    if (typeof id !== "string" || !/^[a-f\d]{24}$/i.test(id)) {
      return NextResponse.json(
        { error: "Invalid testimonial ID." },
        { status: 400 },
      );
    }

    const deleted = await deleteAdminTestimonial({
      actor: admin,
      testimonialId: id,
    });

    if (!deleted) {
      return NextResponse.json(
        { error: "Testimonial not found." },
        { status: 404 },
      );
    }

    revalidatePath("/", "page");
    revalidatePath("/api/testimonials");

    return NextResponse.json({
      success: true,
      message: "Testimonial permanently deleted.",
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
      "[ClassFuse] Admin testimonial deletion failed:",
      error?.name || "UnknownError",
    );

    return NextResponse.json(
      { error: "The testimonial could not be deleted right now." },
      { status: 503 },
    );
  }
}
