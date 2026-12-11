import { NextResponse } from "next/server";
import {
  getUserProgress,
  recordCardRead,
  recordQuizCompletion,
  toggleStashCard,
} from "@/lib/repository";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const progress = await getUserProgress();
    return NextResponse.json({ progress });
  } catch (error) {
    console.error("Failed to load user progress:", error);
    return NextResponse.json(
      { error: "Failed to load progress" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as
      | { action: "card-read"; cardId: string }
      | { action: "toggle-stash"; cardId: string }
      | {
          action: "quiz-complete";
          bookId: string;
          discussionId: string;
          correctCount: number;
          totalCount: number;
        };

    if (body.action === "card-read") {
      if (!body.cardId) {
        return NextResponse.json({ error: "Missing cardId" }, { status: 400 });
      }
      const result = await recordCardRead(body.cardId);
      return NextResponse.json(result);
    }

    if (body.action === "toggle-stash") {
      if (!body.cardId) {
        return NextResponse.json({ error: "Missing cardId" }, { status: 400 });
      }
      const result = await toggleStashCard(body.cardId);
      return NextResponse.json(result);
    }

    if (body.action === "quiz-complete") {
      if (!body.bookId || !body.discussionId) {
        return NextResponse.json(
          { error: "Missing bookId or discussionId" },
          { status: 400 }
        );
      }
      const result = await recordQuizCompletion({
        bookId: body.bookId,
        discussionId: body.discussionId,
        correctCount: Number(body.correctCount) || 0,
        totalCount: Number(body.totalCount) || 0,
      });
      return NextResponse.json(result);
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (error) {
    console.error("Failed to update progress:", error);
    return NextResponse.json(
      { error: "Failed to update progress" },
      { status: 500 }
    );
  }
}
