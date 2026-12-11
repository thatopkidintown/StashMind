import { prisma } from "@/lib/prisma";

export type RecallRating = "easy" | "good" | "hard" | "forgot";

const BASE_INTERVALS = [1, 3, 7, 14, 30];
export const DAILY_REVIEW_LIMIT = 15;

export function computeNextReviewSchedule(params: {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  rating: RecallRating;
}): {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  recallSuccess: boolean;
  nextReviewAt: Date;
} {
  const { repetitions, intervalDays, easeFactor, rating } = params;
  let nextReps = repetitions;
  let nextInterval = intervalDays;
  let nextEase = easeFactor;
  const recallSuccess = rating !== "forgot";

  if (rating === "forgot") {
    nextReps = 0;
    nextInterval = 1;
    nextEase = Math.max(1.3, easeFactor - 0.25);
  } else if (rating === "hard") {
    nextReps = repetitions + 1;
    nextInterval = Math.max(1, Math.round(intervalDays * 1.2));
    nextEase = Math.max(1.3, easeFactor - 0.15);
  } else if (rating === "good") {
    nextReps = repetitions + 1;
    nextInterval =
      nextReps <= BASE_INTERVALS.length
        ? BASE_INTERVALS[nextReps - 1]
        : Math.round(intervalDays * easeFactor);
  } else {
    // easy
    nextReps = repetitions + 1;
    nextEase = Math.min(3.0, easeFactor + 0.15);
    nextInterval =
      nextReps <= BASE_INTERVALS.length
        ? Math.round(BASE_INTERVALS[nextReps - 1] * 1.3)
        : Math.round(intervalDays * nextEase);
  }

  const nextReviewAt = new Date();
  nextReviewAt.setDate(nextReviewAt.getDate() + nextInterval);

  return {
    repetitions: nextReps,
    intervalDays: nextInterval,
    easeFactor: Number(nextEase.toFixed(2)),
    recallSuccess,
    nextReviewAt,
  };
}

export async function getDueReviewQueue(
  userId = "default-reader",
  limit = DAILY_REVIEW_LIMIT
) {
  const now = new Date();
  const due = await prisma.spacedReview.findMany({
    where: {
      userId,
      nextReviewAt: { lte: now },
    },
    orderBy: [{ nextReviewAt: "asc" }],
    take: limit,
  });

  if (due.length === 0) return [];

  const cardIds = due.map((d) => d.cardId);
  const qualities = await prisma.ideaQuality.findMany({
    where: { cardId: { in: cardIds } },
  });
  const qualityMap = new Map(qualities.map((q) => [q.cardId, q.compositeScore]));

  return due
    .map((item) => ({
      ...item,
      qualityScore: qualityMap.get(item.cardId) ?? 75,
    }))
    .sort((a, b) => b.qualityScore - a.qualityScore);
}

export async function recordSpacedReview(params: {
  userId?: string;
  cardId: string;
  rating: RecallRating;
  confidence?: number;
  userExplanation?: string;
  retrievalPrompt?: string;
  applicationPrompt?: string;
}) {
  const userId = params.userId ?? "default-reader";
  const existing = await prisma.spacedReview.findUnique({
    where: { userId_cardId: { userId, cardId: params.cardId } },
  });

  const schedule = computeNextReviewSchedule({
    repetitions: existing?.repetitions ?? 0,
    intervalDays: existing?.intervalDays ?? 1,
    easeFactor: existing?.easeFactor ?? 2.5,
    rating: params.rating,
  });

  return prisma.spacedReview.upsert({
    where: { userId_cardId: { userId, cardId: params.cardId } },
    update: {
      intervalDays: schedule.intervalDays,
      easeFactor: schedule.easeFactor,
      repetitions: schedule.repetitions,
      nextReviewAt: schedule.nextReviewAt,
      lastReviewedAt: new Date(),
      lastRating: params.rating,
      recallSuccess: schedule.recallSuccess,
      confidence: params.confidence ?? existing?.confidence ?? 3,
      userExplanation: params.userExplanation ?? existing?.userExplanation,
      retrievalPrompt: params.retrievalPrompt ?? existing?.retrievalPrompt,
      applicationPrompt:
        params.applicationPrompt ?? existing?.applicationPrompt,
    },
    create: {
      id: `sr-${userId}-${params.cardId}`,
      userId,
      cardId: params.cardId,
      intervalDays: schedule.intervalDays,
      easeFactor: schedule.easeFactor,
      repetitions: schedule.repetitions,
      nextReviewAt: schedule.nextReviewAt,
      lastReviewedAt: new Date(),
      lastRating: params.rating,
      recallSuccess: schedule.recallSuccess,
      confidence: params.confidence ?? 3,
      userExplanation: params.userExplanation,
      retrievalPrompt: params.retrievalPrompt,
      applicationPrompt: params.applicationPrompt,
    },
  });
}
