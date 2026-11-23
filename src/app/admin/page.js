import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/app/lib/auth/session";
import AdminDashboardClient from "./AdminDashboardClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  try {
    await requireAdmin();
  } catch (error) {
    if (error?.code === "UNAUTHENTICATED") {
      redirect("/?auth=login&callbackUrl=%2Fadmin");
    }

    if (error?.code === "FORBIDDEN") {
      notFound();
    }

    throw error;
  }

  return <AdminDashboardClient />;
}
