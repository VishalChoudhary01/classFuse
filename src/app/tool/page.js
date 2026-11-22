import { redirect } from "next/navigation";
import { getCurrentActiveUser } from "@/app/lib/auth/session";
import FormatterClient from "./FormatterClient";

export const runtime = "nodejs";

export default async function FormatterPage() {
  const user = await getCurrentActiveUser();

  if (!user) {
    redirect("/?auth=login&callbackUrl=%2Ftool");
  }

  return <FormatterClient />;
}
