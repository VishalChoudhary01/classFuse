import { redirect } from "next/navigation";

import { getCurrentActiveUser } from "@/app/lib/auth/session";
import HistoryClient from "./HistoryClient";

export const runtime = "nodejs";

export default async function HistoryPage() {
    const user = await getCurrentActiveUser();

    if (!user) {
        redirect("/?auth=login&callbackUrl=%2Fhistory");
    }

    return <HistoryClient />;
}
