import { NextResponse } from "next/server";
import { getCurrentActiveUser } from "@/app/lib/auth/session";
import { getOwnTestimonialRecord } from "@/app/lib/testimonials/testimonial-repository";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getCurrentActiveUser();

    if (!user) {
      return NextResponse.json(
        { error: "Sign in to view your testimonial." },
        { status: 401 },
      );
    }

    const item = await getOwnTestimonialRecord(user.id);

    return NextResponse.json(
      { item },
      {
        headers: {
          "Cache-Control": "private, no-store, max-age=0",
        },
      },
    );
  } catch (error) {
    console.error(
      "[ClassFuse] Own testimonial lookup failed:",
      error?.name || "UnknownError",
    );

    return NextResponse.json(
      { error: "Your testimonial could not be loaded right now." },
      { status: 503 },
    );
  }
}
