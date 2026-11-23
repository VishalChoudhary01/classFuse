import { redirect } from "next/navigation";
import { getCurrentActiveUser } from "@/app/lib/auth/session";
import TestimonialClient from "./TestimonialClient";

export const runtime = "nodejs";

export default async function TestimonialPage() {
  const user = await getCurrentActiveUser();

  if (!user) {
    redirect("/?auth=login&callbackUrl=%2Fsettings%2Ftestimonial");
  }

  return <TestimonialClient />;
}
