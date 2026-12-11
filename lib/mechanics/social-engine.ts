import { prisma } from "@/lib/prisma";

export type LearningReactionType =
  | "useful"
  | "changed_view"
  | "need_context"
  | "disagree"
  | "applied_this";

// Simple in-memory anti-spam rate limiter (max 5 threads/min per user)
const postTimestamps = new Map<string, number[]>();

export function checkAntiSpam(userId: string, body: string): {
  allowed: boolean;
  reason?: string;
} {
  const trimmed = body.trim();
  if (trimmed.length < 12) {
    return { allowed: false, reason: "Post is too short for meaningful discussion." };
  }
  if (/https?:\/\/\S+.*https?:\/\/\S+/i.test(trimmed)) {
    return { allowed: false, reason: "Promotional multi-link spam is blocked." };
  }

  const now = Date.now();
  const recent = (postTimestamps.get(userId) ?? []).filter(
    (ts) => now - ts < 60_000
  );
  if (recent.length >= 5) {
    return { allowed: false, reason: "Rate limit exceeded. Please wait a moment." };
  }
  recent.push(now);
  postTimestamps.set(userId, recent);
  return { allowed: true };
}

export function scoreDiscussionQuality(body: string, isAppStory: boolean): number {
  let score = 0.5;
  if (body.length > 80) score += 0.2;
  if (isAppStory) score += 0.2;
  if (/\?/.test(body) || /because|example|tried|learned/i.test(body)) {
    score += 0.1;
  }
  return Number(Math.min(1.0, score).toFixed(2));
}

export async function getOrCreateReadingRoom(bookId: string, bookTitle: string) {
  const id = `room-${bookId}`;
  return prisma.readingRoom.upsert({
    where: { id },
    update: {},
    create: {
      id,
      bookId,
      title: `${bookTitle} Reading Club`,
      description: `Chapter-by-chapter takeaways and application stories for ${bookTitle}.`,
      privacy: "public",
    },
  });
}

export async function createDiscussionThread(params: {
  userId?: string;
  bookId: string;
  bookTitle: string;
  cardId?: string;
  title: string;
  body: string;
  isAppStory?: boolean;
  privacy?: "public" | "followers" | "private";
}) {
  const userId = params.userId ?? "default-reader";
  const spamCheck = checkAntiSpam(userId, params.body);
  if (!spamCheck.allowed) {
    throw new Error(spamCheck.reason);
  }

  const room = await getOrCreateReadingRoom(params.bookId, params.bookTitle);
  const qualityScore = scoreDiscussionQuality(
    params.body,
    Boolean(params.isAppStory)
  );

  return prisma.discussionThread.create({
    data: {
      id: `thr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      roomId: room.id,
      bookId: params.bookId,
      cardId: params.cardId ?? null,
      userId,
      title: params.title.trim(),
      body: params.body.trim(),
      isAppStory: Boolean(params.isAppStory),
      privacy: params.privacy ?? "public",
      qualityScore,
    },
  });
}
