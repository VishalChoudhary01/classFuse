import { redirect } from "next/navigation";

import FormatterClient from "./FormatterClient";
import { getCurrentActiveUser } from "@/app/lib/auth/session";

export const runtime = "nodejs";

export default async function FormatterPage() {
    const user = await getCurrentActiveUser();

    if (!user) {
        redirect("/?auth=login&callbackUrl=%2Ftool");
    }

    return <FormatterClient />;
}
