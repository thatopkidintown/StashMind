import { prisma } from "@/lib/prisma";

export type LeaderboardCategory =
  | "understanding"
  | "application"
  | "consistency"
  | "discussion_quality"
  | "contribution";

export type LeaderboardWindow = "weekly" | "monthly" | "all_time";

export async function recomputeUserLearningScores(userId = "default-reader") {
  const [reviews, actions, threads, reactions, userState] = await Promise.all([
    prisma.spacedReview.findMany({ where: { userId } }),
    prisma.actionItem.findMany({ where: { userId } }),
    prisma.discussionThread.findMany({ where: { userId } }),
    prisma.learningReaction.findMany({ where: { userId } }),
    prisma.userState.findUnique({ where: { id: userId } }),
  ]);

  const successfulReviews = reviews.filter((r) => r.recallSuccess).length;
  const understandingScore =
    reviews.length > 0
      ? Math.round((successfulReviews / reviews.length) * 100) +
        successfulReviews * 5
      : 0;

  const completedActions = actions.filter((a) => a.completed).length;
  const reflectedActions = actions.filter((a) => Boolean(a.reflection)).length;
  const applicationScore =
    actions.length * 10 + completedActions * 25 + reflectedActions * 15;

  const streak = userState?.streak ?? 1;
  const consistencyScore = streak * 15 + (reviews.length > 0 ? 20 : 0);

  const depthScore =
    reviews.filter((r) => Boolean(r.userExplanation)).length * 20 +
    reflectedActions * 15;

  const contributionScore =
    threads.reduce((sum, t) => sum + Math.round(t.qualityScore * 20), 0) +
    reactions.length * 5;

  return prisma.userLearningScores.upsert({
    where: { userId },
    update: {
      understandingScore,
      applicationScore,
      consistencyScore,
      depthScore,
      contributionScore,
    },
    create: {
      userId,
      understandingScore,
      applicationScore,
      consistencyScore,
      depthScore,
      contributionScore,
      streakFreezes: 1,
      leaderboardOptOut: false,
    },
  });
}

export async function consumeStreakFreeze(userId = "default-reader") {
  const scores = await prisma.userLearningScores.findUnique({
    where: { userId },
  });
  if (!scores || scores.streakFreezes <= 0) {
    return { success: false, remainingFreezes: scores?.streakFreezes ?? 0 };
  }
  const updated = await prisma.userLearningScores.update({
    where: { userId },
    data: { streakFreezes: scores.streakFreezes - 1 },
  });
  return { success: true, remainingFreezes: updated.streakFreezes };
}

export async function setLeaderboardOptOut(
  userId = "default-reader",
  optOut: boolean
) {
  return prisma.userLearningScores.upsert({
    where: { userId },
    update: { leaderboardOptOut: optOut },
    create: { userId, leaderboardOptOut: optOut },
  });
}

export async function getCategoryLeaderboard(params: {
  category: LeaderboardCategory;
  window: LeaderboardWindow;
  userId?: string;
}) {
  const { category, window, userId = "default-reader" } = params;
  const userScores = await recomputeUserLearningScores(userId);

  const multiplier = window === "weekly" ? 1 : window === "monthly" ? 3.5 : 8;
  const yourBase =
    category === "understanding"
      ? userScores.understandingScore
      : category === "application"
        ? userScores.applicationScore
        : category === "consistency"
          ? userScores.consistencyScore
          : userScores.contributionScore;

  const peers = [
    { id: "peer-1", name: "Elena Vance", score: Math.round(180 * multiplier) },
    { id: "peer-2", name: "Marcus Chen", score: Math.round(145 * multiplier) },
    { id: "peer-3", name: "Aria Patel", score: Math.round(110 * multiplier) },
    { id: "peer-4", name: "Liam Brooks", score: Math.round(75 * multiplier) },
  ];

  const entries = userScores.leaderboardOptOut
    ? peers
    : [
        ...peers,
        { id: userId, name: "You", score: Math.round(yourBase), isYou: true },
      ];

  return {
    category,
    window,
    optedOut: userScores.leaderboardOptOut,
    entries: entries.sort((a, b) => b.score - a.score),
  };
}
