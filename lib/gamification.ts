export interface ReaderLevel {
  level: number;
  title: string;
  minXp: number;
  nextXp: number | null;
}

export const READER_LEVELS: ReaderLevel[] = [
  { level: 1, title: "Curious Seeker", minXp: 0, nextXp: 100 },
  { level: 2, title: "Idea Collector", minXp: 100, nextXp: 250 },
  { level: 3, title: "Synthesizer", minXp: 250, nextXp: 500 },
  { level: 4, title: "Mental Architect", minXp: 500, nextXp: 900 },
  { level: 5, title: "Deep Polymath", minXp: 900, nextXp: null },
];

export const XP_REWARDS = {
  CARD_READ: 10,
  QUIZ_PASS: 50,
  BOOK_COMPLETE: 100,
} as const;

export const QUIZ_PASS_THRESHOLD = 0.66;

export function getReaderLevel(xp: number): ReaderLevel & { progressPercent: number } {
  let current = READER_LEVELS[0];
  for (const lvl of READER_LEVELS) {
    if (xp >= lvl.minXp) {
      current = lvl;
    }
  }

  if (current.nextXp === null) {
    return { ...current, progressPercent: 100 };
  }

  const span = current.nextXp - current.minXp;
  const gained = xp - current.minXp;
  const progressPercent = Math.min(100, Math.max(0, Math.round((gained / span) * 100)));
  return { ...current, progressPercent };
}

export function getTodayDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function getYesterdayDateKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
