import { NextResponse } from "next/server";
import {
  formatTailwindInput,
  getTailwindSorter,
} from "@/app/lib/formatter/tailwind-service";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const body = await request.json();
    const classes = typeof body.classes === "string" ? body.classes : "";
    const removeDuplicates = body.removeDuplicates === true;

    if (!classes.trim()) {
      return NextResponse.json({
        output: "",
        removedCount: 0,
      });
    }

    const sorter = await getTailwindSorter();
    const result = await formatTailwindInput(classes, {
      sorter,
      removeDuplicates,
    });

    return NextResponse.json({
      output: result.output,
      removedCount: result.removedCount,
    });
  } catch (error) {
    console.error("[ClassFuse] Tailwind formatting failed:", error);

    return NextResponse.json(
      {
        error: "Unable to format Tailwind classes.",
      },
      {
        status: 500,
      },
    );
  }
}
