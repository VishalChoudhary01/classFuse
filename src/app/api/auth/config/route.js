import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
    return NextResponse.json(
        {
            providers: {
                github: Boolean(
                    process.env.AUTH_GITHUB_ID &&
                    process.env.AUTH_GITHUB_SECRET
                ),
                google: Boolean(
                    process.env.AUTH_GOOGLE_ID &&
                    process.env.AUTH_GOOGLE_SECRET
                ),
            },
        },
        {
            headers: {
                "Cache-Control": "no-store, max-age=0",
            },
        }
    );
}
