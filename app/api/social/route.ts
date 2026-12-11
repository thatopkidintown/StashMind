import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  createDiscussionThread,
  type LearningReactionType,
} from "@/lib/mechanics/social-engine";
import { logAnalyticsEvent } from "@/lib/mechanics/analytics";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const bookId = searchParams.get("bookId");

  const [rooms, threads, blocked] = await Promise.all([
    prisma.readingRoom.findMany({
      where: bookId ? { bookId } : undefined,
    }),
    prisma.discussionThread.findMany({
      where: {
        ...(bookId ? { bookId } : {}),
        moderationFlag: false,
        privacy: "public",
      },
      orderBy: [{ qualityScore: "desc" }, { createdAt: "desc" }],
      take: 30,
    }),
    prisma.userModerationAction.findMany({
      where: { userId: "default-reader" },
    }),
  ]);

  const blockedSet = new Set(blocked.map((b) => b.targetUser));
  const filteredThreads = threads.filter((t) => !blockedSet.has(t.userId));

  return NextResponse.json({ rooms, threads: filteredThreads });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as
      | {
          action: "create_thread";
          bookId: string;
          bookTitle: string;
          cardId?: string;
          title: string;
          body: string;
          isAppStory?: boolean;
          privacy?: "public" | "followers" | "private";
        }
      | {
          action: "react";
          targetId: string;
          targetType?: "thread" | "post" | "card";
          reactionType: LearningReactionType;
        }
      | {
          action: "moderate_user";
          targetUser: string;
          actionType: "block" | "mute";
        };

    if (body.action === "create_thread") {
      const thread = await createDiscussionThread(body);
      await logAnalyticsEvent({
        eventType: "discussion_thread_created",
        entityId: thread.id,
        metadata: { isAppStory: thread.isAppStory },
      });
      return NextResponse.json({ thread }, { status: 201 });
    }

    if (body.action === "react") {
      const reaction = await prisma.learningReaction.upsert({
        where: {
          userId_targetId_reactionType: {
            userId: "default-reader",
            targetId: body.targetId,
            reactionType: body.reactionType,
          },
        },
        update: {},
        create: {
          id: `rx-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          userId: "default-reader",
          targetId: body.targetId,
          targetType: body.targetType ?? "thread",
          reactionType: body.reactionType,
        },
      });
      return NextResponse.json({ reaction }, { status: 201 });
    }

    if (body.action === "moderate_user") {
      const mod = await prisma.userModerationAction.upsert({
        where: {
          userId_targetUser_actionType: {
            userId: "default-reader",
            targetUser: body.targetUser,
            actionType: body.actionType,
          },
        },
        update: {},
        create: {
          id: `mod-${Date.now()}`,
          userId: "default-reader",
          targetUser: body.targetUser,
          actionType: body.actionType,
        },
      });
      return NextResponse.json({ moderation: mod }, { status: 201 });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed" },
      { status: 400 }
    );
  }
}
