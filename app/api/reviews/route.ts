import { NextResponse } from "next/server";
import {
  getDueReviewQueue,
  recordSpacedReview,
  type RecallRating,
} from "@/lib/mechanics/spaced-repetition";
import { logAnalyticsEvent } from "@/lib/mechanics/analytics";

export const dynamic = "force-dynamic";

export async function GET() {
  const queue = await getDueReviewQueue();
  return NextResponse.json({ queue, count: queue.length });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      cardId: string;
      rating: RecallRating;
      confidence?: number;
      userExplanation?: string;
      retrievalPrompt?: string;
      applicationPrompt?: string;
    };

    if (!body.cardId || !body.rating) {
      return NextResponse.json(
        { error: "cardId and rating are required" },
        { status: 400 }
      );
    }

    const review = await recordSpacedReview(body);
    await logAnalyticsEvent({
      eventType: "spaced_review_completed",
      entityId: body.cardId,
      metadata: { rating: body.rating, intervalDays: review.intervalDays },
    });

    return NextResponse.json({ review });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to record review" },
      { status: 500 }
    );
  }
}
