import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/current-user";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const currentUserId = await getCurrentUserId();
    const currentUsername = currentUserId.replace(/^user:/, "").toLowerCase();
    const target = (searchParams.get("username") || currentUsername)
      .trim()
      .toLowerCase();

    const [account, state, followersCount, followingCount, followRow] =
      await Promise.all([
        prisma.userAccount.findUnique({ where: { username: target } }),
        prisma.userState.findUnique({ where: { id: `user:${target}` } }),
        prisma.userFollow.count({ where: { followingUsername: target } }),
        prisma.userFollow.count({ where: { followerUsername: target } }),
        currentUsername && currentUsername !== target
          ? prisma.userFollow.findUnique({
              where: {
                followerUsername_followingUsername: {
                  followerUsername: currentUsername,
                  followingUsername: target,
                },
              },
            })
          : Promise.resolve(null),
      ]);

    return NextResponse.json({
      username: target,
      avatarUrl: account?.avatarUrl ?? null,
      coverUrl: account?.coverUrl ?? null,
      xp: state?.xp ?? 0,
      streak: state?.streak ?? 1,
      followersCount,
      followingCount,
      isFollowing: Boolean(followRow),
      roleBadge: target === "airy" ? "DEV" : "ALPHA",
    });
  } catch (error) {
    console.error("GET /api/profile failed:", error);
    return NextResponse.json(
      { error: "Failed to load profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const currentUserId = await getCurrentUserId();
    const username = currentUserId.replace(/^user:/, "").toLowerCase();
    const body = await request.json();

    const data: { avatarUrl?: string | null; coverUrl?: string | null } = {};
    if (typeof body.avatarUrl === "string") data.avatarUrl = body.avatarUrl;
    if (typeof body.coverUrl === "string") data.coverUrl = body.coverUrl;

    await prisma.userAccount.update({
      where: { username },
      data,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("PATCH /api/profile failed:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const currentUserId = await getCurrentUserId();
    const followerUsername = currentUserId.replace(/^user:/, "").toLowerCase();
    const body = await request.json();
    const targetUsername = String(body.targetUsername || "")
      .trim()
      .toLowerCase();

    if (!followerUsername || !targetUsername || followerUsername === targetUsername) {
      return NextResponse.json({ error: "Invalid follow target" }, { status: 400 });
    }

    const existing = await prisma.userFollow.findUnique({
      where: {
        followerUsername_followingUsername: {
          followerUsername,
          followingUsername: targetUsername,
        },
      },
    });

    let isFollowing = false;
    if (existing) {
      await prisma.userFollow.delete({ where: { id: existing.id } });
      isFollowing = false;
    } else {
      await prisma.userFollow.create({
        data: { followerUsername, followingUsername: targetUsername },
      });
      isFollowing = true;
    }

    const followersCount = await prisma.userFollow.count({
      where: { followingUsername: targetUsername },
    });

    return NextResponse.json({ isFollowing, followersCount });
  } catch (error) {
    console.error("POST /api/profile failed:", error);
    return NextResponse.json(
      { error: "Failed to toggle follow" },
      { status: 500 }
    );
  }
}
