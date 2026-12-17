import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const posts = await prisma.timelinePost.findMany({
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return NextResponse.json({ posts });
  } catch (error) {
    console.error("GET /api/posts failed:", error);
    return NextResponse.json({ error: "Failed to load posts" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const content = String(body.content || "").trim();
    const authorName = String(body.authorName || "Reader").trim() || "Reader";
    const authorAvatar = body.authorAvatar ? String(body.authorAvatar) : null;
    const bookId = body.bookId ? String(body.bookId) : null;
    const bookTitle = body.bookTitle ? String(body.bookTitle) : null;

    if (!content) {
      return NextResponse.json(
        { error: "Post content is required" },
        { status: 400 }
      );
    }

    const post = await prisma.timelinePost.create({
      data: {
        authorName,
        authorAvatar,
        bookId,
        bookTitle,
        content,
      },
    });

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    console.error("POST /api/posts failed:", error);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
