import { NextResponse } from "next/server";
import {
  getCategoryLeaderboard,
  recomputeUserLearningScores,
  setLeaderboardOptOut,
  consumeStreakFreeze,
  type LeaderboardCategory,
  type LeaderboardWindow,
} from "@/lib/mechanics/gamification-engine";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = (searchParams.get("category") ??
    "understanding") as LeaderboardCategory;
  const window = (searchParams.get("window") ?? "weekly") as LeaderboardWindow;

  const [leaderboard, scores] = await Promise.all([
    getCategoryLeaderboard({ category, window }),
    recomputeUserLearningScores(),
  ]);

  return NextResponse.json({ leaderboard, scores });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as
      | { action: "opt_out"; optOut: boolean }
      | { action: "use_streak_freeze" };

    if (body.action === "opt_out") {
      const updated = await setLeaderboardOptOut("default-reader", body.optOut);
      return NextResponse.json({ scores: updated });
    }

    if (body.action === "use_streak_freeze") {
      const result = await consumeStreakFreeze("default-reader");
      return NextResponse.json(result);
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed" },
      { status: 500 }
    );
  }
}
