import { NextResponse } from "next/server";
import { checkAuthRateLimit } from "@/app/lib/auth/rate-limit";
import { getCurrentActiveUser } from "@/app/lib/auth/session";
import {
  createTestimonialRecord,
  listPublicTestimonialRecords,
  MAX_TESTIMONIAL_LENGTH,
  MIN_TESTIMONIAL_LENGTH,
} from "@/app/lib/testimonials/testimonial-repository";
import { PREVIEW_TESTIMONIAL_FIXTURES } from "@/app/lib/testimonials/testimonial-preview-fixtures";

export const runtime = "nodejs";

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

export async function GET() {
  try {
    // Temporary visual fixtures: Vercel Preview only. Production always uses
    // real, admin-approved records from the database.
    const isPreviewDeployment = process.env.VERCEL_ENV === "preview";
    const items = isPreviewDeployment
      ? PREVIEW_TESTIMONIAL_FIXTURES
      : await listPublicTestimonialRecords();

    return NextResponse.json(
      { items, previewFixtures: isPreviewDeployment },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      },
    );
  } catch (error) {
    console.error(
      "[ClassFuse] Public testimonials failed:",
      error?.name || "UnknownError",
    );

    return NextResponse.json(
      { error: "Testimonials could not be loaded right now." },
      { status: 503 },
    );
  }
}

export async function POST(request) {
  try {
    const user = await getCurrentActiveUser();

    if (!user) {
      return NextResponse.json(
        { error: "Sign in to submit a testimonial." },
        { status: 401 },
      );
    }

    const limit = await checkAuthRateLimit({
      request,
      scope: "testimonial-submit",
      identifier: user.id,
      maxAttempts: 3,
      windowMs: 60 * 60 * 1000,
    });

    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Too many testimonial requests. Please try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfter) },
        },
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

    const item = await createTestimonialRecord({
      userId: user.id,
      ...parsed.data,
    });

    return NextResponse.json(
      {
        item,
        message: "Your testimonial has been submitted for review.",
      },
      { status: 201 },
    );
  } catch (error) {
    if (error?.code === 11000) {
      return NextResponse.json(
        { error: "You already have an active testimonial submission." },
        { status: 409 },
      );
    }

    console.error(
      "[ClassFuse] Testimonial submission failed:",
      error?.name || "UnknownError",
    );

    return NextResponse.json(
      { error: "Your testimonial could not be submitted right now." },
      { status: 503 },
    );
  }
}
