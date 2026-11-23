import { NextResponse } from "next/server";
import { checkAuthRateLimit } from "@/app/lib/auth/rate-limit";
import { getCurrentActiveUser } from "@/app/lib/auth/session";
import {
  MAX_TESTIMONIAL_LENGTH,
  MIN_TESTIMONIAL_LENGTH,
  updateOwnTestimonialRecord,
  withdrawOwnTestimonialRecord,
} from "@/app/lib/testimonials/testimonial-repository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_REQUEST_BYTES = 12 * 1024;

function parseTestimonialBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Invalid testimonial request." };
  }

  if (typeof body.attributionConsent !== "boolean") {
    return { error: "Please confirm your attribution preference." };
  }

  const content = typeof body.content === "string" ? body.content.trim() : "";

  if (content.length < MIN_TESTIMONIAL_LENGTH) {
    return {
      error: `Your testimonial must contain at least ${MIN_TESTIMONIAL_LENGTH} characters.`,
    };
  }

  if (content.length > MAX_TESTIMONIAL_LENGTH) {
    return {
      error: `Your testimonial must contain no more than ${MAX_TESTIMONIAL_LENGTH} characters.`,
    };
  }

  const attribution =
    body.attribution &&
    typeof body.attribution === "object" &&
    !Array.isArray(body.attribution)
      ? body.attribution
      : {};

  return {
    data: {
      content,
      attributionConsent: body.attributionConsent,
      attribution,
    },
  };
}

async function getOwner(request) {
  const user = await getCurrentActiveUser();

  if (!user) {
    return {
      response: NextResponse.json(
        { error: "Sign in to manage your testimonial." },
        { status: 401 },
      ),
    };
  }

  const limit = await checkAuthRateLimit({
    request,
    scope: "testimonial-manage",
    identifier: user.id,
    maxAttempts: 6,
    windowMs: 60 * 60 * 1000,
  });

  if (!limit.allowed) {
    return {
      response: NextResponse.json(
        { error: "Too many requests. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfter) },
        },
      ),
    };
  }

  return { user };
}

export async function PATCH(request, { params }) {
  try {
    const { user, response } = await getOwner(request);

    if (response) {
      return response;
    }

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
        { error: "The testimonial request is too large." },
        { status: 413 },
      );
    }

    let body;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid testimonial request." },
        { status: 400 },
      );
    }

    const parsed = parseTestimonialBody(body);

    if (parsed.error) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const item = await updateOwnTestimonialRecord({
      userId: user.id,
      testimonialId: id,
      ...parsed.data,
    });

    if (!item) {
      return NextResponse.json(
        { error: "Testimonial not found or no longer editable." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      item,
      message: "Your updated testimonial has been submitted for review.",
    });
  } catch (error) {
    console.error(
      "[ClassFuse] Testimonial update failed:",
      error?.name || "UnknownError",
    );

    return NextResponse.json(
      { error: "Your testimonial could not be updated right now." },
      { status: 503 },
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { user, response } = await getOwner(request);

    if (response) {
      return response;
    }

    const { id } = await params;

    if (typeof id !== "string" || !/^[a-f\d]{24}$/i.test(id)) {
      return NextResponse.json(
        { error: "Invalid testimonial ID." },
        { status: 400 },
      );
    }

    const withdrawn = await withdrawOwnTestimonialRecord({
      userId: user.id,
      testimonialId: id,
    });

    if (!withdrawn) {
      return NextResponse.json(
        { error: "Testimonial not found or already withdrawn." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your testimonial has been withdrawn.",
    });
  } catch (error) {
    console.error(
      "[ClassFuse] Testimonial withdrawal failed:",
      error?.name || "UnknownError",
    );

    return NextResponse.json(
      { error: "Your testimonial could not be withdrawn right now." },
      { status: 503 },
    );
  }
}
