import { prisma } from "./prisma";
import { getCurrentUserId } from "./current-user";
import { SEED_BOOKS } from "./seed-data";
import {
  getTodayDateKey,
  getYesterdayDateKey,
  QUIZ_PASS_THRESHOLD,
  XP_REWARDS,
} from "./gamification";
import type {
  BookData,
  DiscussionData,
  FlashcardData,
  QuizQuestionData,
  UserProgressState,
} from "./types";

// In-memory fallback store if SQLite/Prisma is unavailable (e.g. read-only preview)
const memoryStore: {
  books: BookData[];
  user: UserProgressState;
} = {
  books: structuredClone(SEED_BOOKS),
  user: {
    xp: 0,
    streak: 1,
    dailyGoalXp: 100,
    dailyXpEarned: 0,
    lastActiveDate: getTodayDateKey(),
    readCardIds: [],
    completedDiscussionIds: [],
    completedBookIds: [],
    stashedCardIds: [],
  },
};

function safeParseArray(json: string): string[] {
  try {
    const parsed = JSON.parse(json);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function mapBookFromDb(dbBook: {
  id: string;
  title: string;
  author: string;
  category: string;
  description: string;
  coverPalette: string;
  readTimeMinutes: number;
  isAiGenerated: boolean;
  createdAt: Date;
  discussions: Array<{
    id: string;
    bookId: string;
    order: number;
    title: string;
    subtitle: string;
    estimatedMinutes: number;
    cards: Array<{
      id: string;
      discussionId: string;
      order: number;
      headline: string;
      quote: string;
      bulletsJson: string;
      takeaway: string;
    }>;
    quizQuestions: Array<{
      id: string;
      discussionId: string;
      order: number;
      type: string;
      prompt: string;
      optionsJson: string;
      correctIndex: number;
      explanation: string;
    }>;
  }>;
}): BookData {
  return {
    id: dbBook.id,
    title: dbBook.title,
    author: dbBook.author,
    category: dbBook.category,
    description: dbBook.description,
    coverPalette: dbBook.coverPalette,
    readTimeMinutes: dbBook.readTimeMinutes,
    isAiGenerated: dbBook.isAiGenerated,
    createdAt: dbBook.createdAt.toISOString(),
    discussions: dbBook.discussions
      .sort((a, b) => a.order - b.order)
      .map(
        (d): DiscussionData => ({
          id: d.id,
          bookId: d.bookId,
          order: d.order,
          title: d.title,
          subtitle: d.subtitle,
          estimatedMinutes: d.estimatedMinutes,
          cards: d.cards
            .sort((a, b) => a.order - b.order)
            .map(
              (c): FlashcardData => ({
                id: c.id,
                discussionId: c.discussionId,
                order: c.order,
                headline: c.headline,
                quote: c.quote,
                bullets: safeParseArray(c.bulletsJson),
                takeaway: c.takeaway,
              })
            ),
          quizQuestions: d.quizQuestions
            .sort((a, b) => a.order - b.order)
            .map(
              (q): QuizQuestionData => ({
                id: q.id,
                discussionId: q.discussionId,
                order: q.order,
                type:
                  q.type === "fill-concept" ? "fill-concept" : "multiple-choice",
                prompt: q.prompt,
                options: safeParseArray(q.optionsJson),
                correctIndex: q.correctIndex,
                explanation: q.explanation,
              })
            ),
        })
      ),
  };
}

export async function ensureSeeded(): Promise<boolean> {
  try {
    const existingBooks = await prisma.book.findMany({
      select: {
        id: true,
        discussions: {
          select: {
            id: true,
            title: true,
            _count: { select: { cards: true, quizQuestions: true } },
          },
        },
      },
    });
    const existingShape = new Map(
      existingBooks.map((b) => [
        b.id,
        b.discussions
          .map((d) => `${d.id}|${d.title}|${d._count.cards}|${d._count.quizQuestions}`)
          .sort()
          .join(";"),
      ])
    );
    for (const book of SEED_BOOKS) {
      const seedShape = book.discussions
        .map((d) => `${d.id}|${d.title}|${d.cards.length}|${d.quizQuestions.length}`)
        .sort()
        .join(";");
      const current = existingShape.get(book.id);
      if (current === undefined) {
        await insertBookIntoDb(book);
      } else if (current !== seedShape) {
        // The catalog template changed (e.g. 4 -> 7 discussions): replace the stored copy.
        // Discussions, cards and quiz questions cascade; reader progress is keyed by id and kept.
        await prisma.book.delete({ where: { id: book.id } });
        await insertBookIntoDb(book);
      }
    }
    const existingUser = await prisma.userState.findUnique({
      where: { id: (await getCurrentUserId()) },
    });
    if (!existingUser) {
      await prisma.userState.create({
        data: {
          id: (await getCurrentUserId()),
          xp: 0,
          streak: 1,
          dailyGoalXp: 100,
          dailyXpEarned: 0,
          lastActiveDate: getTodayDateKey(),
        },
      });
    }
    return true;
  } catch (err) {
    console.warn("SQLite/Prisma unavailable, using in-memory fallback:", err);
    return false;
  }
}

export async function insertBookIntoDb(book: BookData): Promise<void> {
  await prisma.book.create({
    data: {
      id: book.id,
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description,
      coverPalette: book.coverPalette,
      readTimeMinutes: book.readTimeMinutes,
      isAiGenerated: book.isAiGenerated,
      discussions: {
        create: book.discussions.map((d) => ({
          id: d.id,
          order: d.order,
          title: d.title,
          subtitle: d.subtitle,
          estimatedMinutes: d.estimatedMinutes,
          cards: {
            create: d.cards.map((c) => ({
              id: c.id,
              order: c.order,
              headline: c.headline,
              quote: c.quote,
              bulletsJson: JSON.stringify(c.bullets),
              takeaway: c.takeaway,
            })),
          },
          quizQuestions: {
            create: d.quizQuestions.map((q) => ({
              id: q.id,
              order: q.order,
              type: q.type,
              prompt: q.prompt,
              optionsJson: JSON.stringify(q.options),
              correctIndex: q.correctIndex,
              explanation: q.explanation,
            })),
          },
        })),
      },
    },
  });
}

export async function getAllBooks(): Promise<BookData[]> {
  const dbReady = await ensureSeeded();
  if (!dbReady) {
    return memoryStore.books;
  }

  try {
    const books = await prisma.book.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        discussions: {
          include: {
            cards: true,
            quizQuestions: true,
          },
        },
      },
    });
    return books.map(mapBookFromDb);
  } catch {
    return memoryStore.books;
  }
}

export async function getBookById(bookId: string): Promise<BookData | null> {
  const books = await getAllBooks();
  return books.find((b) => b.id === bookId) ?? null;
}

export async function saveGeneratedBook(book: BookData): Promise<BookData> {
  const dbReady = await ensureSeeded();
  if (!dbReady) {
    memoryStore.books.push(book);
    return book;
  }

  try {
    await insertBookIntoDb(book);
    const created = await prisma.book.findUnique({
      where: { id: book.id },
      include: {
        discussions: {
          include: {
            cards: true,
            quizQuestions: true,
          },
        },
      },
    });
    return created ? mapBookFromDb(created) : book;
  } catch {
    memoryStore.books.push(book);
    return book;
  }
}

function applyDailyRollover(state: UserProgressState): UserProgressState {
  const today = getTodayDateKey();
  const yesterday = getYesterdayDateKey();

  if (!state.lastActiveDate || state.lastActiveDate === today) {
    return {
      ...state,
      lastActiveDate: today,
    };
  }

  if (state.lastActiveDate === yesterday) {
    return {
      ...state,
      dailyXpEarned: 0,
      lastActiveDate: yesterday,
    };
  }

  return {
    ...state,
    dailyXpEarned: 0,
    streak: 1,
    lastActiveDate: today,
  };
}

function awardXpAndRollStreak(
  state: UserProgressState,
  deltaXp: number,
  rollStreak = true
): UserProgressState {
  const today = getTodayDateKey();
  const yesterday = getYesterdayDateKey();
  let nextStreak = state.streak;

  if (rollStreak) {
    if (state.lastActiveDate === yesterday && deltaXp > 0) {
      nextStreak = state.streak + 1;
    } else if (!state.lastActiveDate) {
      nextStreak = Math.max(1, state.streak);
    }
  }

  return {
    ...state,
    xp: state.xp + deltaXp,
    dailyXpEarned:
      state.lastActiveDate === today
        ? state.dailyXpEarned + deltaXp
        : deltaXp,
    streak: nextStreak,
    lastActiveDate: rollStreak ? today : state.lastActiveDate,
  };
}

export async function getUserProgress(): Promise<UserProgressState> {
  const dbReady = await ensureSeeded();
  if (!dbReady) {
    memoryStore.user = applyDailyRollover(memoryStore.user);
    return memoryStore.user;
  }

  try {
    const row = await prisma.userState.findUnique({
      where: { id: (await getCurrentUserId()) },
    });
    if (!row) {
      return memoryStore.user;
    }

    const mapped: UserProgressState = applyDailyRollover({
      xp: row.xp,
      streak: row.streak,
      dailyGoalXp: row.dailyGoalXp,
      dailyXpEarned: row.dailyXpEarned,
      lastActiveDate: row.lastActiveDate,
      readCardIds: safeParseArray(row.readCardIdsJson),
      completedDiscussionIds: safeParseArray(row.completedDiscussionIdsJson),
      completedBookIds: safeParseArray(row.completedBookIdsJson),
      stashedCardIds: safeParseArray(row.stashedCardIdsJson),
    });

    return mapped;
  } catch {
    return memoryStore.user;
  }
}

async function persistUserProgress(
  state: UserProgressState
): Promise<UserProgressState> {
  const dbReady = await ensureSeeded();
  if (!dbReady) {
    memoryStore.user = state;
    return state;
  }

  try {
    await prisma.userState.upsert({
      where: { id: (await getCurrentUserId()) },
      update: {
        xp: state.xp,
        streak: state.streak,
        dailyGoalXp: state.dailyGoalXp,
        dailyXpEarned: state.dailyXpEarned,
        lastActiveDate: state.lastActiveDate,
        readCardIdsJson: JSON.stringify(state.readCardIds),
        completedDiscussionIdsJson: JSON.stringify(state.completedDiscussionIds),
        completedBookIdsJson: JSON.stringify(state.completedBookIds),
        stashedCardIdsJson: JSON.stringify(state.stashedCardIds),
      },
      create: {
        id: (await getCurrentUserId()),
        xp: state.xp,
        streak: state.streak,
        dailyGoalXp: state.dailyGoalXp,
        dailyXpEarned: state.dailyXpEarned,
        lastActiveDate: state.lastActiveDate,
        readCardIdsJson: JSON.stringify(state.readCardIds),
        completedDiscussionIdsJson: JSON.stringify(state.completedDiscussionIds),
        completedBookIdsJson: JSON.stringify(state.completedBookIds),
        stashedCardIdsJson: JSON.stringify(state.stashedCardIds),
      },
    });
    return state;
  } catch {
    memoryStore.user = state;
    return state;
  }
}

export async function recordCardRead(cardId: string): Promise<{
  progress: UserProgressState;
  xpAwarded: number;
}> {
  const current = await getUserProgress();
  if (current.readCardIds.includes(cardId)) {
    return { progress: current, xpAwarded: 0 };
  }

  const withXp = awardXpAndRollStreak(current, XP_REWARDS.CARD_READ, false);
  const next: UserProgressState = {
    ...withXp,
    readCardIds: [...withXp.readCardIds, cardId],
  };

  await persistUserProgress(next);
  return { progress: next, xpAwarded: XP_REWARDS.CARD_READ };
}

export async function toggleStashCard(cardId: string): Promise<{
  progress: UserProgressState;
  isStashed: boolean;
}> {
  const current = await getUserProgress();
  const exists = current.stashedCardIds.includes(cardId);
  const nextIds = exists
    ? current.stashedCardIds.filter((id) => id !== cardId)
    : [...current.stashedCardIds, cardId];

  const next: UserProgressState = {
    ...current,
    stashedCardIds: nextIds,
  };

  await persistUserProgress(next);
  return { progress: next, isStashed: !exists };
}

export async function recordQuizCompletion(params: {
  bookId: string;
  discussionId: string;
  correctCount: number;
  totalCount: number;
}): Promise<{
  progress: UserProgressState;
  passed: boolean;
  scoreRatio: number;
  xpAwarded: number;
  bookCompletedBonus: number;
}> {
  const { bookId, discussionId, correctCount, totalCount } = params;
  const scoreRatio = totalCount > 0 ? correctCount / totalCount : 0;
  const passed = scoreRatio >= QUIZ_PASS_THRESHOLD;

  const current = await getUserProgress();
  if (!passed) {
    return {
      progress: current,
      passed: false,
      scoreRatio,
      xpAwarded: 0,
      bookCompletedBonus: 0,
    };
  }

  let totalAward = 0;
  let bookCompletedBonus = 0;
  const completedDiscussions = new Set(current.completedDiscussionIds);
  const completedBooks = new Set(current.completedBookIds);

  if (!completedDiscussions.has(discussionId)) {
    completedDiscussions.add(discussionId);
    totalAward += XP_REWARDS.QUIZ_PASS;
  }

  const book = await getBookById(bookId);
  if (book) {
    const allDiscussionsDone = book.discussions.every((d) =>
      completedDiscussions.has(d.id)
    );
    if (allDiscussionsDone && !completedBooks.has(bookId)) {
      completedBooks.add(bookId);
      bookCompletedBonus = XP_REWARDS.BOOK_COMPLETE;
      totalAward += bookCompletedBonus;
    }
  }

  const withXp =
    totalAward > 0 ? awardXpAndRollStreak(current, totalAward) : current;
  const next: UserProgressState = {
    ...withXp,
    completedDiscussionIds: Array.from(completedDiscussions),
    completedBookIds: Array.from(completedBooks),
  };

  await persistUserProgress(next);

  return {
    progress: next,
    passed: true,
    scoreRatio,
    xpAwarded: totalAward,
    bookCompletedBonus,
  };
}
