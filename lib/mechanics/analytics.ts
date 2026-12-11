import { prisma } from "@/lib/prisma";

export async function logAnalyticsEvent(params: {
  userId?: string;
  eventType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
}) {
  try {
    await prisma.analyticsEvent.create({
      data: {
        id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        userId: params.userId ?? "default-reader",
        eventType: params.eventType,
        entityId: params.entityId ?? null,
        metadataJson: JSON.stringify(params.metadata ?? {}),
      },
    });
  } catch {
    // non-blocking analytics
  }
}

export async function getLearningQualityDashboard(userId = "default-reader") {
  const [reviews, actions, qualities, feedbacks, threads, userState] =
    await Promise.all([
      prisma.spacedReview.findMany({ where: { userId } }),
      prisma.actionItem.findMany({ where: { userId } }),
      prisma.ideaQuality.findMany(),
      prisma.contentFeedback.findMany(),
      prisma.discussionThread.findMany(),
      prisma.userState.findUnique({ where: { id: userId } }),
    ]);

  const recallSuccessRate =
    reviews.length > 0
      ? Number(
          (
            reviews.filter((r) => r.recallSuccess).length / reviews.length
          ).toFixed(2)
        )
      : 0;

  const actionCompletionRate =
    actions.length > 0
      ? Number(
          (actions.filter((a) => a.completed).length / actions.length).toFixed(
            2
          )
        )
      : 0;

  const reflectionRate =
    actions.length > 0
      ? Number(
          (
            actions.filter((a) => Boolean(a.reflection)).length / actions.length
          ).toFixed(2)
        )
      : 0;

  const avgQualityScore =
    qualities.length > 0
      ? Number(
          (
            qualities.reduce((sum, q) => sum + q.compositeScore, 0) /
            qualities.length
          ).toFixed(1)
        )
      : 0;

  const duplicateCount = qualities.filter((q) => !q.isCanonical).length;

  return {
    retention: {
      totalReviews: reviews.length,
      recallSuccessRate,
      streakDays: userState?.streak ?? 1,
    },
    application: {
      actionsCreated: actions.length,
      actionsCompleted: actions.filter((a) => a.completed).length,
      actionCompletionRate,
      reflectionRate,
    },
    contentQuality: {
      scoredIdeas: qualities.length,
      avgQualityScore,
      duplicateRate:
        qualities.length > 0
          ? Number((duplicateCount / qualities.length).toFixed(2))
          : 0,
      feedbackCount: feedbacks.length,
    },
    social: {
      threadsCount: threads.length,
    },
  };
}
