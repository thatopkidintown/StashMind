import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { REEL_BADGE_TIERS, TOKENS_PER_REEL } from "@/lib/shop-catalog";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const DEFAULT_USER_ID = "default-reader";

async function ensureUserState() {
  return prisma.userState.upsert({
    where: { id: DEFAULT_USER_ID },
    update: {},
    create: { id: DEFAULT_USER_ID },
  });
}

export async function GET() {
  try {
    const [reels, badges, userState] = await Promise.all([
      prisma.videoReel.findMany({
        orderBy: { createdAt: "desc" },
      }),
      prisma.userBadge.findMany({
        where: { userId: DEFAULT_USER_ID },
        orderBy: { earnedAt: "desc" },
      }),
      ensureUserState(),
    ]);

    return NextResponse.json({
      reels,
      badges,
      tokens: userState.tokens,
    });
  } catch (error) {
    console.error("GET /api/reels failed:", error);
    return NextResponse.json({ error: "Failed to load reels" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let bookId = "";
    let bookTitle = "";
    let title = "";
    let caption = "";
    let authorName = "Reader";
    let videoUrl = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("video") as File | null;
      bookId = String(formData.get("bookId") || "").trim();
      bookTitle = String(formData.get("bookTitle") || "").trim();
      title = String(formData.get("title") || "").trim();
      caption = String(formData.get("caption") || "").trim();
      authorName = String(formData.get("authorName") || "Reader").trim() || "Reader";

      if (!file || file.size === 0) {
        return NextResponse.json({ error: "A video file is required" }, { status: 400 });
      }

      const ext = path.extname(file.name) || ".mp4";
      const fileName = `reel-${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`;
      const uploadDir = path.join(process.cwd(), "public", "uploads", "reels");
      await mkdir(uploadDir, { recursive: true });
      const buffer = Buffer.from(await file.arrayBuffer());
      await writeFile(path.join(uploadDir, fileName), buffer);
      videoUrl = `/uploads/reels/${fileName}`;
    } else {
      const body = await request.json();
      bookId = String(body.bookId || "").trim();
      bookTitle = String(body.bookTitle || "").trim();
      title = String(body.title || "").trim();
      caption = String(body.caption || "").trim();
      authorName = String(body.authorName || "Reader").trim() || "Reader";
      videoUrl = String(body.videoUrl || "").trim();
    }

    if (!bookId || !bookTitle || !title || !videoUrl) {
      return NextResponse.json(
        { error: "bookId, bookTitle, title, and video are required" },
        { status: 400 }
      );
    }

    await ensureUserState();

    const reelId = `reel-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const reel = await prisma.videoReel.create({
      data: {
        id: reelId,
        userId: DEFAULT_USER_ID,
        authorName,
        bookId,
        bookTitle,
        title,
        caption,
        videoUrl,
      },
    });

    const updatedUser = await prisma.userState.update({
      where: { id: DEFAULT_USER_ID },
      data: {
        tokens: { increment: TOKENS_PER_REEL },
      },
    });

    const bookReelCount = await prisma.videoReel.count({
      where: { userId: DEFAULT_USER_ID, bookId },
    });

    const newBadges = [];
    for (const tierDef of REEL_BADGE_TIERS) {
      if (bookReelCount >= tierDef.threshold) {
        const existing = await prisma.userBadge.findUnique({
          where: {
            userId_bookId_badgeTier: {
              userId: DEFAULT_USER_ID,
              bookId,
              badgeTier: tierDef.tier,
            },
          },
        });
        if (!existing) {
          const created = await prisma.userBadge.create({
            data: {
              id: `badge-${bookId}-${tierDef.tier}-${Date.now()}`,
              userId: DEFAULT_USER_ID,
              bookId,
              bookTitle,
              badgeTier: tierDef.tier,
              title: `${tierDef.title}: ${bookTitle}`,
              description: tierDef.description,
            },
          });
          newBadges.push(created);
        }
      }
    }

    return NextResponse.json({
      reel,
      tokensAwarded: TOKENS_PER_REEL,
      totalTokens: updatedUser.tokens,
      bookReelCount,
      newBadges,
    });
  } catch (error) {
    console.error("POST /api/reels failed:", error);
    return NextResponse.json({ error: "Failed to upload reel" }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, action } = body as { id?: string; action?: "like" | "view" };
    if (!id || (action !== "like" && action !== "view")) {
      return NextResponse.json({ error: "Invalid reel action" }, { status: 400 });
    }

    const reel = await prisma.videoReel.update({
      where: { id },
      data: action === "like" ? { likes: { increment: 1 } } : { views: { increment: 1 } },
    });

    return NextResponse.json({ reel });
  } catch (error) {
    console.error("PATCH /api/reels failed:", error);
    return NextResponse.json({ error: "Failed to update reel" }, { status: 500 });
  }
}
