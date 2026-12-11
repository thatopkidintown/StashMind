import { prisma } from "@/lib/prisma";

export const DEFAULT_FLAGS: Record<
  string,
  { enabled: boolean; description: string }
> = {
  quality_scoring: {
    enabled: true,
    description: "Score flashcards by specificity, actionability, evidence, and feedback.",
  },
  deduplication: {
    enabled: true,
    description: "Detect near-duplicate ideas and group them into concept clusters.",
  },
  spaced_repetition: {
    enabled: true,
    description: "Schedule spaced reviews (1, 3, 7, 14, 30d+) for saved/engaged ideas.",
  },
  active_recall: {
    enabled: true,
    description: "Store retrieval prompts, user explanations, and confidence ratings.",
  },
  application_tracking: {
    enabled: true,
    description: "Track private action items, due dates, and post-attempt reflections.",
  },
  smart_recommendations: {
    enabled: true,
    description: "Rank and filter recommendations by quality, diversity, and mastery.",
  },
  multi_dim_gamification: {
    enabled: true,
    description: "Compute Understanding, Application, Consistency, Depth, and Contribution scores.",
  },
  social_learning_rooms: {
    enabled: true,
    description: "Enable reading rooms, learning reactions, and anti-spam moderation.",
  },
  learning_analytics: {
    enabled: true,
    description: "Track retention, recall success, action completion, and quality metrics.",
  },
};

export async function getAllFeatureFlags() {
  try {
    const rows = await prisma.featureFlag.findMany();
    const map = new Map(rows.map((r) => [r.key, r]));
    return Object.entries(DEFAULT_FLAGS).map(([key, def]) => {
      const existing = map.get(key);
      return {
        key,
        enabled: existing ? existing.enabled : def.enabled,
        description: existing ? existing.description : def.description,
      };
    });
  } catch {
    return Object.entries(DEFAULT_FLAGS).map(([key, def]) => ({
      key,
      enabled: def.enabled,
      description: def.description,
    }));
  }
}

export async function isFeatureEnabled(key: string): Promise<boolean> {
  try {
    const row = await prisma.featureFlag.findUnique({ where: { key } });
    if (row) return row.enabled;
  } catch {
    // fallback to default
  }
  return DEFAULT_FLAGS[key]?.enabled ?? true;
}

export async function setFeatureFlag(key: string, enabled: boolean) {
  const def = DEFAULT_FLAGS[key];
  if (!def) {
    throw new Error(`Unknown feature flag: ${key}`);
  }
  return prisma.featureFlag.upsert({
    where: { key },
    update: { enabled },
    create: { key, enabled, description: def.description },
  });
}
