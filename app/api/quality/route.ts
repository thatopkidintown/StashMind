import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAllBooks } from "@/lib/repository";
import { detectDuplicatesAndScoreAll } from "@/lib/mechanics/quality-scoring";
import { logAnalyticsEvent } from "@/lib/mechanics/analytics";

export const dynamic = "force-dynamic";

export async function GET() {
  let qualities = await prisma.ideaQuality.findMany({
    orderBy: { compositeScore: "desc" },
  });

  if (qualities.length === 0) {
    const books = await getAllBooks();
    const allCards = books.flatMap((b) => b.discussions.flatMap((d) => d.cards));
    await detectDuplicatesAndScoreAll(allCards);
    qualities = await prisma.ideaQuality.findMany({
      orderBy: { compositeScore: "desc" },
    });
  }

  const clusters = await prisma.conceptCluster.findMany();
  const openFeedback = await prisma.contentFeedback.findMany({
    where: { status: "open" },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ qualities, clusters, openFeedback });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as
      | {
          action: "feedback";
          contentId: string;
          contentType?: string;
          feedbackType: string;
          comment?: string;
        }
      | {
          action: "moderate";
          feedbackId?: string;
          cardId: string;
          moderationStatus: "approved" | "flagged" | "needs_revision" | "removed";
          resolution?: string;
        };

    if (body.action === "feedback") {
      const fb = await prisma.contentFeedback.create({
        data: {
          id: `fb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          contentId: body.contentId,
          contentType: body.contentType ?? "flashcard",
          feedbackType: body.feedbackType,
          comment: body.comment,
        },
      });

      if (
        ["inaccurate", "misleading", "unsafe", "low_quality"].includes(
          body.feedbackType
        )
      ) {
        await prisma.ideaQuality.updateMany({
          where: { cardId: body.contentId },
          data: { moderationStatus: "flagged" },
        });
      }

      await logAnalyticsEvent({
        eventType: "content_feedback_submitted",
        entityId: body.contentId,
        metadata: { feedbackType: body.feedbackType },
      });

      return NextResponse.json({ feedback: fb }, { status: 201 });
    }

    if (body.action === "moderate") {
      await prisma.ideaQuality.updateMany({
        where: { cardId: body.cardId },
        data: { moderationStatus: body.moderationStatus },
      });

      if (body.feedbackId) {
        await prisma.contentFeedback.update({
          where: { id: body.feedbackId },
          data: {
            status: "reviewed",
            resolution: body.resolution ?? body.moderationStatus,
            resolvedAt: new Date(),
          },
        });
      }

      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed" },
      { status: 500 }
    );
  }
}
