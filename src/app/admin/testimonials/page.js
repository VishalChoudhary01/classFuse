import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/app/lib/auth/session";
import TestimonialQueueClient from "./TestimonialQueueClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  try {
    await requireAdmin();
  } catch (error) {
    if (error?.code === "UNAUTHENTICATED") {
      redirect("/?auth=login&callbackUrl=%2Fadmin%2Ftestimonials");
    }

    if (error?.code === "FORBIDDEN") {
      notFound();
    }

    throw error;
  }

  return <TestimonialQueueClient />;
}
