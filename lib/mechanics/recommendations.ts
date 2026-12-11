import { prisma } from "@/lib/prisma";
import type { BookData, FlashcardData } from "@/lib/types";

export interface RecommendedIdea {
  card: FlashcardData;
  bookId: string;
  bookTitle: string;
  category: string;
  qualityScore: number;
  reason: string;
}

export async function getSmartRecommendations(params: {
  books: BookData[];
  userId?: string;
  preferredCategories?: string[];
  limit?: number;
}): Promise<RecommendedIdea[]> {
  const { books, userId = "default-reader", preferredCategories, limit = 6 } = params;

  const [qualities, reviews] = await Promise.all([
    prisma.ideaQuality.findMany(),
    prisma.spacedReview.findMany({ where: { userId } }),
  ]);

  const qualityMap = new Map(qualities.map((q) => [q.cardId, q]));
  const reviewMap = new Map(reviews.map((r) => [r.cardId, r]));

  const seenClusters = new Set<string>();
  const candidates: Array<RecommendedIdea & { rankWeight: number }> = [];

  for (const book of books) {
    for (const disc of book.discussions) {
      for (const card of disc.cards) {
        const q = qualityMap.get(card.id);
        const r = reviewMap.get(card.id);

        // Exclude flagged/removed or low-quality content
        if (q && (q.moderationStatus === "removed" || q.moderationStatus === "flagged")) {
          continue;
        }
        const qualityScore = q?.compositeScore ?? 75;
        if (qualityScore < 45) continue;

        // Exclude already mastered ideas (3+ successful spaced reviews)
        if (r && r.repetitions >= 3 && r.recallSuccess) continue;

        // Avoid recommending near-duplicates from the same concept cluster
        if (q?.clusterId) {
          if (seenClusters.has(q.clusterId)) continue;
          seenClusters.add(q.clusterId);
        }

        let rankWeight = qualityScore;
        let reason = "High-value insight";

        if (r && !r.recallSuccess) {
          rankWeight += 25;
          reason = "Reinforce weak recall";
        } else if (preferredCategories?.includes(book.category)) {
          rankWeight += 12;
          reason = `Matches ${book.category} goal`;
        }

        candidates.push({
          card,
          bookId: book.id,
          bookTitle: book.title,
          category: book.category,
          qualityScore,
          reason,
          rankWeight,
        });
      }
    }
  }

  return candidates
    .sort((a, b) => b.rankWeight - a.rankWeight)
    .slice(0, limit)
    .map(({ rankWeight: _rw, ...rest }) => rest);
}
