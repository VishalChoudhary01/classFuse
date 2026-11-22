import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/app/lib/auth/session";
import GlobalHistoryClient from "./GlobalHistoryClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminHistoryPage() {
  try {
    await requireAdmin();
  } catch (error) {
    if (error?.code === "UNAUTHENTICATED") {
      redirect("/?auth=login&callbackUrl=%2Fadmin%2Fhistory");
    }

    if (error?.code === "FORBIDDEN") {
      notFound();
    }

    throw error;
  }

  return <GlobalHistoryClient />;
}
