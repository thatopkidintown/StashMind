import { NextResponse } from "next/server";
import { generateDummyBookModule } from "@/lib/ai-generator";
import { saveGeneratedBook } from "@/lib/repository";
import type { BookCategory } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      title?: string;
      author?: string;
      category?: BookCategory;
      rawText?: string;
    };

    const title = body.title?.trim() || "";
    const rawText = body.rawText?.trim() || "";

    if (!title && !rawText) {
      return NextResponse.json(
        { error: "Please provide a book title or paste chapter text." },
        { status: 400 }
      );
    }

    const effectiveTitle =
      title ||
      rawText
        .split(/\s+/)
        .slice(0, 6)
        .join(" ")
        .replace(/[^\w\s'-]/g, "") ||
      "Custom Chapter Notes";

    const book = generateDummyBookModule({
      title: effectiveTitle,
      author: body.author?.trim(),
      category: body.category || "Productivity",
      rawText,
    });

    const saved = await saveGeneratedBook(book);
    return NextResponse.json({ book: saved, provider: "dummy" }, { status: 201 });
  } catch (error) {
    console.error("Failed to generate book:", error);
    return NextResponse.json(
      { error: "Failed to generate book summary" },
      { status: 500 }
    );
  }
}
