import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/app/lib/auth/session";
import UserDirectoryClient from "./UserDirectoryClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  try {
    await requireAdmin();
  } catch (error) {
    if (error?.code === "UNAUTHENTICATED") {
      redirect("/?auth=login&callbackUrl=%2Fadmin%2Fusers");
    }

    if (error?.code === "FORBIDDEN") {
      notFound();
    }

    throw error;
  }

  return <UserDirectoryClient />;
}
