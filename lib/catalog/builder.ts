import type {
  BookCategory,
  BookData,
  CoverPalette,
  DiscussionData,
  FlashcardData,
} from "@/lib/types";

export interface CatalogQuizItem {
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface CatalogBookEntry {
  id: string;
  title: string;
  author: string;
  category: BookCategory;
  palette: CoverPalette;
  overview: string;
  mechanism: string;
  example: string;
  takeaway: string;
  quizzes: [
    CatalogQuizItem,
    CatalogQuizItem,
    CatalogQuizItem,
    CatalogQuizItem,
    CatalogQuizItem,
    CatalogQuizItem,
  ];
}

/** Every book gets this many discussions, each with this many cards and quiz questions. */
export const DISCUSSIONS_PER_BOOK = 7;
export const CARDS_PER_DISCUSSION = 4;
export const QUESTIONS_PER_DISCUSSION = 4;

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+(?=[A-Z"'“(])/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Short card headline taken from a sentence. */
function toHeadline(text: string, fallback: string): string {
  const clean = text.replace(/[.!?]+$/, "").trim();
  const words = clean.split(/\s+/);
  if (words.length < 3) return fallback;
  if (words.length <= 10) return clean;
  return `${words.slice(0, 9).join(" ").replace(/[,;:]$/, "")}…`;
}

function stripPeriod(text: string): string {
  return text.replace(/[.!?]+$/, "").trim();
}

type CardDraft = Omit<FlashcardData, "id" | "discussionId" | "order">;

/**
 * Turns a list of sentences into exactly `count` cards. Each sentence leads a card;
 * when a section has fewer sentences than cards, the fallback cards fill the gap.
 */
function cardsFromSentences(
  sentences: string[],
  takeaway: string,
  fallbackHeadline: string,
  supportTips: string[],
  fallbacks: CardDraft[],
  count = CARDS_PER_DISCUSSION
): CardDraft[] {
  const cards: CardDraft[] = sentences.slice(0, count).map((sentence, i) => {
    const next = sentences[i + 1];
    const bullets = [sentence];
    if (next) bullets.push(next);
    bullets.push(supportTips[i % supportTips.length]);
    return {
      headline: toHeadline(sentence, fallbackHeadline),
      quote: sentence,
      bullets,
      takeaway,
    };
  });
  for (const fb of fallbacks) {
    if (cards.length >= count) break;
    cards.push(fb);
  }
  return cards.slice(0, count);
}

/** Picks 4 of the book's 6 questions for a discussion, rotating so all 6 are used across the book. */
function questionsForDiscussion(entry: CatalogBookEntry, discussionIndex: number): CatalogQuizItem[] {
  const total = entry.quizzes.length;
  return Array.from(
    { length: QUESTIONS_PER_DISCUSSION },
    (_, j) => entry.quizzes[(discussionIndex + j) % total]
  );
}

export function buildBookFromEntry(entry: CatalogBookEntry): BookData {
  const O = splitSentences(entry.overview);
  const M = splitSentences(entry.mechanism);
  const E = splitSentences(entry.example);
  const T = entry.takeaway;
  const firstO = O[0] ?? entry.overview;
  const firstM = M[0] ?? entry.mechanism;
  const firstE = E[0] ?? entry.example;

  // Mechanism splits across "How It Works" and "Key Levers".
  const mHalf = Math.max(1, Math.ceil(M.length / 2));
  const mFirst = M.slice(0, mHalf);
  const mSecond = M.length > 1 ? M.slice(mHalf) : M;

  const correctAnswer = (q: CatalogQuizItem) => q.options[q.correctIndex];
  const wrongAnswers = (q: CatalogQuizItem) => q.options.filter((_, i) => i !== q.correctIndex);

  const templates: Array<{
    title: string;
    subtitle: string;
    cards: CardDraft[];
  }> = [
    {
      title: "The Big Idea",
      subtitle: `What ${entry.title} is really about`,
      cards: cardsFromSentences(
        O,
        T,
        "The Core Idea",
        [
          `${entry.author} builds the rest of the book on this idea.`,
          "Ask where this already shows up in your own life.",
          "Keep this frame in mind as the later discussions add detail.",
        ],
        [
          {
            headline: "Why This Matters",
            quote: T,
            bullets: [firstO, T, "Big ideas only help once they change one real decision."],
            takeaway: T,
          },
          {
            headline: "The Book in One Line",
            quote: T,
            bullets: [T, `Author: ${entry.author}.`, "Try saying the idea in your own words before moving on."],
            takeaway: T,
          },
        ]
      ),
    },
    {
      title: "How It Works",
      subtitle: `The mechanism behind ${entry.title}`,
      cards: cardsFromSentences(
        mFirst,
        T,
        "How It Works",
        [
          "Notice the cause-and-effect the author is pointing to.",
          "Look for the step you usually skip.",
          "Mechanisms are easier to use once you can name them.",
        ],
        [
          {
            headline: "The Mechanism in Short",
            quote: firstM,
            bullets: [firstM, firstO, "Understanding why it works makes it easier to repeat."],
            takeaway: T,
          },
          {
            headline: "Spot It in Your Week",
            quote: "You will understand the mechanism best by catching it happening.",
            bullets: [
              "Pick one recent situation where this applied.",
              firstM,
              "Write down what triggered it and what followed.",
            ],
            takeaway: T,
          },
          {
            headline: "Connecting the Pieces",
            quote: firstO,
            bullets: [firstO, firstM, T],
            takeaway: T,
          },
        ]
      ),
    },
    {
      title: "Key Levers",
      subtitle: "The parts you can actually control",
      cards: cardsFromSentences(
        mSecond,
        T,
        "Key Lever",
        [
          "Change one lever at a time so you can see its effect.",
          "Small adjustments here compound over weeks.",
          "Choose the lever that is easiest to pull today.",
        ],
        [
          {
            headline: "Focus on What You Control",
            quote: "Effort works best when it lands on a lever you control.",
            bullets: [firstM, "Separate what you can change from what you can't.", T],
            takeaway: T,
          },
          {
            headline: "Reduce Friction First",
            quote: "Make the right action easier before relying on willpower.",
            bullets: [
              "Remove one obstacle that slows you down.",
              "Prepare what you need in advance.",
              T,
            ],
            takeaway: T,
          },
          {
            headline: "Lever Check",
            quote: T,
            bullets: [
              "Which lever have you been ignoring?",
              "What small test would show if it helps?",
              T,
            ],
            takeaway: T,
          },
        ]
      ),
    },
    {
      title: "Real Example",
      subtitle: `Seeing ${entry.title} in action`,
      cards: cardsFromSentences(
        E,
        T,
        "Practical Example",
        [
          "Picture yourself in this situation.",
          "Notice which step makes the difference.",
          "Ask how you would adapt this to your own context.",
        ],
        [
          {
            headline: "Make the Example Yours",
            quote: "A principle sticks when you translate it into your own routine.",
            bullets: [firstE, "Swap in a situation from your own work or life.", T],
            takeaway: T,
          },
          {
            headline: "What Changed in the Example",
            quote: firstE,
            bullets: [firstE, "Identify the one decision that changed the outcome.", T],
            takeaway: T,
          },
        ]
      ),
    },
    {
      title: "Common Mistakes",
      subtitle: "Misreadings and traps to avoid",
      cards: entry.quizzes.slice(0, CARDS_PER_DISCUSSION).map((q) => {
        const wrong = wrongAnswers(q);
        return {
          headline: toHeadline(q.prompt.replace(/\?$/, ""), "Common Mistake"),
          quote: correctAnswer(q),
          bullets: [
            `Common misread: ${stripPeriod(wrong[0])}.`,
            `Also off track: ${stripPeriod(wrong[1])}.`,
            `What the book says: ${stripPeriod(correctAnswer(q))}.`,
            q.explanation,
          ],
          takeaway: T,
        };
      }),
    },
    {
      title: "Apply It Today",
      subtitle: "Turn the idea into one concrete action",
      cards: [
        {
          headline: "Your Action for Today",
          quote: T,
          bullets: [T, "Pick one time and place today to try it.", "Keep the first attempt small enough to finish."],
          takeaway: T,
        },
        {
          headline: "Borrow the Example",
          quote: firstE,
          bullets: [firstE, "Copy the structure of this example with your own details.", T],
          takeaway: T,
        },
        {
          headline: "Set a Clear Trigger",
          quote: "Ideas stick when they are tied to a specific moment.",
          bullets: [
            "Write down the exact cue that will remind you.",
            firstM,
            "Decide in advance what you will do when it appears.",
          ],
          takeaway: T,
        },
        {
          headline: "Consistency Over Intensity",
          quote: "Sustainable progress beats short-lived perfection.",
          bullets: [
            "If you miss a day, resume with a smaller version.",
            "Track what happens after each attempt.",
            T,
          ],
          takeaway: T,
        },
      ],
    },
    {
      title: "Review & Reflect",
      subtitle: `Locking in ${entry.title} for the long term`,
      cards: [
        {
          headline: "Recap: The Big Idea",
          quote: firstO,
          bullets: [firstO, "Can you explain this in one sentence without notes?"],
          takeaway: T,
        },
        {
          headline: "Recap: How It Works",
          quote: firstM,
          bullets: [firstM, "Which part of the mechanism surprised you most?"],
          takeaway: T,
        },
        {
          headline: "Recap: The Example",
          quote: firstE,
          bullets: [firstE, "Where could the same pattern appear in your life?"],
          takeaway: T,
        },
        {
          headline: "Key Takeaway",
          quote: T,
          bullets: [
            T,
            `Reflect on how ${entry.author}'s framework applies to your current week.`,
            "Note what worked and what you want to adjust next week.",
          ],
          takeaway: T,
        },
      ],
    },
  ];

  const discussions: DiscussionData[] = templates.map((tpl, dIdx) => {
    const discussionId = `${entry.id}-d${dIdx + 1}`;
    return {
      id: discussionId,
      bookId: entry.id,
      order: dIdx + 1,
      title: tpl.title,
      subtitle: tpl.subtitle,
      estimatedMinutes: 2,
      cards: tpl.cards.map((c, cIdx) => ({
        ...c,
        id: `${discussionId}-c${cIdx + 1}`,
        discussionId,
        order: cIdx + 1,
      })),
      quizQuestions: questionsForDiscussion(entry, dIdx).map((q, qIdx) => ({
        id: `${discussionId}-q${qIdx + 1}`,
        discussionId,
        order: qIdx + 1,
        type: "multiple-choice" as const,
        prompt: q.prompt,
        options: [...q.options],
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      })),
    };
  });

  return {
    id: entry.id,
    title: entry.title,
    author: entry.author,
    category: entry.category,
    description: entry.overview,
    coverPalette: entry.palette,
    readTimeMinutes: DISCUSSIONS_PER_BOOK * 2,
    isAiGenerated: false,
    discussions,
  };
}
