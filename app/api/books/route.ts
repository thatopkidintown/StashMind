import { NextResponse } from "next/server";
import { getAllBooks } from "@/lib/repository";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const books = await getAllBooks();
    return NextResponse.json({ books });
  } catch (error) {
    console.error("Failed to fetch books:", error);
    return NextResponse.json(
      { error: "Failed to load books" },
      { status: 500 }
    );
  }
}
