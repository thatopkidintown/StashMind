import { prisma } from "@/lib/prisma";
import type { FlashcardData } from "@/lib/types";

export interface QualityBreakdown {
  specificity: number;
  actionability: number;
  evidence: number;
  originality: number;
  contextScore: number;
  sourceQuality: number;
  feedbackScore: number;
  compositeScore: number;
}

const STOP_WORDS = new Set([
  "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for", "of",
  "with", "by", "is", "are", "was", "were", "be", "been", "being", "that",
  "this", "it", "you", "your", "they", "their", "as", "from", "not", "can",
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
}

export function jaccardSimilarity(tokensA: string[], tokensB: string[]): number {
  if (tokensA.length === 0 || tokensB.length === 0) return 0;
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  let intersection = 0;
  for (const t of setA) {
    if (setB.has(t)) intersection++;
  }
  const union = setA.size + setB.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

export function scoreFlashcardQuality(
  card: Pick<FlashcardData, "headline" | "quote" | "bullets" | "takeaway">,
  options?: {
    hasCredibleSource?: boolean;
    maxSimilarityToPeers?: number;
    feedbackScore?: number;
  }
): QualityBreakdown {
  const fullText = `${card.headline} ${card.quote} ${card.bullets.join(" ")} ${card.takeaway}`;
  const hasNumbersOrConcrete = /\d+|%|minute|hour|day|week|rule|step/i.test(fullText);
  const hasActionVerb = /^(pick|write|set|close|leave|adopt|track|design|schedule|audit|test|spend|build|choose|put)/i.test(
    card.takeaway.trim()
  );
  const hasEvidenceCue = /research|study|neuroscience|habit|loop|experiment|cited|shows|evidence/i.test(
    fullText
  );
  const hasContextCue = /when|unless|instead|before|after|during|without|if/i.test(
    fullText
  );

  const specificity = Math.min(
    1,
    0.55 + (hasNumbersOrConcrete ? 0.25 : 0) + (card.bullets.length >= 3 ? 0.2 : 0.1)
  );
  const actionability = Math.min(
    1,
    0.5 + (hasActionVerb ? 0.3 : 0.1) + (card.takeaway.length > 35 ? 0.2 : 0.05)
  );
  const evidence = Math.min(
    1,
    0.5 + (hasEvidenceCue ? 0.35 : 0.1) + (card.quote.length > 30 ? 0.15 : 0)
  );
  const maxSim = options?.maxSimilarityToPeers ?? 0;
  const originality = Math.max(0.1, Math.min(1, 1 - maxSim * 0.9));
  const contextScore = Math.min(1, 0.55 + (hasContextCue ? 0.35 : 0.1));
  const sourceQuality = options?.hasCredibleSource === false ? 0.5 : 0.9;
  const feedbackScore = options?.feedbackScore ?? 0.75;

  const compositeScore = Number(
    (
      (specificity * 0.2 +
        actionability * 0.22 +
        evidence * 0.16 +
        originality * 0.15 +
        contextScore * 0.1 +
        sourceQuality * 0.07 +
        feedbackScore * 0.1) *
      100
    ).toFixed(1)
  );

  return {
    specificity,
    actionability,
    evidence,
    originality,
    contextScore,
    sourceQuality,
    feedbackScore,
    compositeScore,
  };
}

export async function detectDuplicatesAndScoreAll(cards: FlashcardData[]) {
  const tokenMap = new Map<string, string[]>();
  for (const c of cards) {
    tokenMap.set(
      c.id,
      tokenize(`${c.headline} ${c.quote} ${c.bullets.join(" ")}`)
    );
  }

  const SIMILARITY_THRESHOLD = 0.42;
  const clusters: Array<{
    clusterId: string;
    label: string;
    memberIds: string[];
    canonicalCardId: string;
  }> = [];
  const assigned = new Set<string>();

  for (let i = 0; i < cards.length; i++) {
    const a = cards[i];
    if (assigned.has(a.id)) continue;
    const tokA = tokenMap.get(a.id) ?? [];
    const group = [a];
    assigned.add(a.id);

    for (let j = i + 1; j < cards.length; j++) {
      const b = cards[j];
      if (assigned.has(b.id)) continue;
      const tokB = tokenMap.get(b.id) ?? [];
      if (jaccardSimilarity(tokA, tokB) >= SIMILARITY_THRESHOLD) {
        group.push(b);
        assigned.add(b.id);
      }
    }

    if (group.length > 1) {
      const scoredGroup = group
        .map((c) => ({
          card: c,
          score: scoreFlashcardQuality(c).compositeScore,
        }))
        .sort((x, y) => y.score - x.score);

      const canonical = scoredGroup[0].card;
      const clusterId = `cluster-${canonical.id}`;
      clusters.push({
        clusterId,
        label: canonical.headline,
        memberIds: group.map((g) => g.id),
        canonicalCardId: canonical.id,
      });

      await prisma.conceptCluster.upsert({
        where: { id: clusterId },
        update: {
          label: canonical.headline,
          canonicalCardId: canonical.id,
          memberCount: group.length,
        },
        create: {
          id: clusterId,
          label: canonical.headline,
          canonicalCardId: canonical.id,
          memberCount: group.length,
        },
      });
    }
  }

  const clusterByCard = new Map<string, { clusterId: string; isCanonical: boolean }>();
  for (const cl of clusters) {
    for (const id of cl.memberIds) {
      clusterByCard.set(id, {
        clusterId: cl.clusterId,
        isCanonical: id === cl.canonicalCardId,
      });
    }
  }

  for (const card of cards) {
    const cl = clusterByCard.get(card.id);
    const breakdown = scoreFlashcardQuality(card, {
      maxSimilarityToPeers: cl && !cl.isCanonical ? 0.55 : 0.1,
    });

    await prisma.ideaQuality.upsert({
      where: { cardId: card.id },
      update: {
        ...breakdown,
        clusterId: cl?.clusterId ?? null,
        isCanonical: cl ? cl.isCanonical : true,
      },
      create: {
        cardId: card.id,
        ...breakdown,
        clusterId: cl?.clusterId ?? null,
        isCanonical: cl ? cl.isCanonical : true,
        moderationStatus: "approved",
      },
    });
  }

  return { clustersCount: clusters.length, scoredCount: cards.length };
}
