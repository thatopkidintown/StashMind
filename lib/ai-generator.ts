import type {
  BookCategory,
  BookData,
  CoverPalette,
  DiscussionData,
  FlashcardData,
  QuizQuestionData,
} from "./types";

export interface GenerateBookInput {
  title: string;
  author?: string;
  category?: BookCategory;
  rawText?: string;
}

const PALETTES: CoverPalette[] = [
  "amber",
  "emerald",
  "slate",
  "terracotta",
  "indigo",
];

function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 36);
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base || "book"}-${suffix}`;
}

function clampHeadline(headline: string): string {
  const words = headline.trim().split(/\s+/);
  return words.slice(0, 10).join(" ");
}

function extractSentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 24 && s.length < 240);
}

export function generateDummyBookModule(input: GenerateBookInput): BookData {
  const title = input.title.trim() || "Custom Insight Deck";
  const author =
    input.author?.trim() ||
    (input.rawText ? "Extracted Notes" : "Curated Summary");
  const category: BookCategory = input.category || "Productivity";
  const bookId = slugify(title);
  const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];

  if (input.rawText && input.rawText.trim().length > 60) {
    const sentences = extractSentences(input.rawText);
    const chunkA = sentences.slice(0, 3);
    const chunkB = sentences.slice(3, 6);

    const makeCards = (
      chunk: string[],
      discussionId: string,
      prefix: string
    ): FlashcardData[] => {
      const safe =
        chunk.length > 0 ? chunk : [input.rawText!.trim().slice(0, 140)];
      return safe.map((sentence, idx) => {
        const words = sentence.replace(/[^a-zA-Z0-9\s'-]/g, "").split(/\s+/);
        const headline = clampHeadline(
          words.slice(0, 7).join(" ") || `${prefix} Insight ${idx + 1}`
        );
        return {
          id: `${discussionId}-c${idx + 1}`,
          discussionId,
          order: idx + 1,
          headline,
          quote: sentence,
          bullets: [
            `Core claim: ${sentence}`,
            "Distill this idea into a concrete trigger you encounter daily.",
            "Test whether applying this principle reduces friction or boosts clarity.",
          ],
          takeaway: `Apply "${headline}" to one task or decision on your plate today.`,
        };
      });
    };

    const d1Id = `${bookId}-d1`;
    const d2Id = `${bookId}-d2`;
    const cards1 = makeCards(chunkA, d1Id, "Foundation");
    const cards2 = makeCards(
      chunkB.length > 0 ? chunkB : chunkA.slice().reverse(),
      d2Id,
      "Application"
    );

    const discussions: DiscussionData[] = [
      {
        id: d1Id,
        bookId,
        order: 1,
        title: "Core Principles Extracted",
        subtitle: "Key claims and foundational takeaways from the first section",
        estimatedMinutes: Math.max(2, cards1.length),
        cards: cards1,
        quizQuestions: [
          {
            id: `${d1Id}-q1`,
            discussionId: d1Id,
            order: 1,
            type: "multiple-choice",
            prompt: `Which statement best reflects the opening insight from "${title}"?`,
            options: [
              cards1[0]?.quote?.slice(0, 90) ||
                "Focus on high-leverage fundamentals",
              "Rely purely on improvisation without structure",
              "Ignore feedback loops and focus only on volume",
              "Postpone action until conditions are completely ideal",
            ],
            correctIndex: 0,
            explanation:
              "The opening cards highlight this core claim directly from your source text.",
          },
          {
            id: `${d1Id}-q2`,
            discussionId: d1Id,
            order: 2,
            type: "fill-concept",
            prompt:
              "To turn a passive reading note into lasting knowledge, pair it with a ______ trigger.",
            options: [
              "concrete daily",
              "vague annual",
              "hidden random",
              "passive",
            ],
            correctIndex: 0,
            explanation:
              "Micro-learning sticks when attached to a concrete daily cue or experiment.",
          },
          {
            id: `${d1Id}-q3`,
            discussionId: d1Id,
            order: 3,
            type: "multiple-choice",
            prompt:
              "What is the best immediate next step after reading a takeaway card?",
            options: [
              "Run a small, focused experiment today",
              "Memorize the text word-for-word before acting",
              "Wait six months to evaluate",
              "Add more unrelated reading lists",
            ],
            correctIndex: 0,
            explanation:
              "Testing an insight in a real-world micro-experiment reinforces retention.",
          },
        ],
      },
      {
        id: d2Id,
        bookId,
        order: 2,
        title: "Putting Insights Into Practice",
        subtitle: "Turning distilled ideas into repeatable habits and decisions",
        estimatedMinutes: Math.max(2, cards2.length),
        cards: cards2,
        quizQuestions: [
          {
            id: `${d2Id}-q1`,
            discussionId: d2Id,
            order: 1,
            type: "multiple-choice",
            prompt: `How should you validate the ideas extracted from "${title}"?`,
            options: [
              "Measure real friction reduction and clarity after applying them",
              "Assume every principle works identically without testing",
              "Avoid reviewing saved takeaways",
              "Skip reflection checkpoints",
            ],
            correctIndex: 0,
            explanation:
              "Observing concrete feedback lets you adapt the concept to your context.",
          },
          {
            id: `${d2Id}-q2`,
            discussionId: d2Id,
            order: 2,
            type: "multiple-choice",
            prompt:
              "Why are bite-sized flashcards paired with checkpoint quizzes?",
            options: [
              "Active recall locks ideas into memory faster than passive highlighting",
              "Quizzes replace the need to read the cards",
              "Longer paragraphs are harder to scroll",
              "To slow down reading speed artificially",
            ],
            correctIndex: 0,
            explanation:
              "Testing comprehension immediately after reading forces active retrieval.",
          },
          {
            id: `${d2Id}-q3`,
            discussionId: d2Id,
            order: 3,
            type: "fill-concept",
            prompt:
              "High-impact execution begins by focusing on the highest-______ step first.",
            options: ["leverage", "volume", "noise", "delay"],
            correctIndex: 0,
            explanation:
              "Focusing on high-leverage principles delivers disproportionate clarity and results.",
          },
        ],
      },
    ];

    return {
      id: bookId,
      title,
      author,
      category,
      description: `Structured dummy summary for "${title}", broken into sequential discussions, idea flashcards, and checkpoint quizzes.`,
      coverPalette: palette,
      readTimeMinutes: discussions.reduce(
        (sum, d) => sum + d.estimatedMinutes,
        0
      ),
      isAiGenerated: false,
      discussions,
    };
  }

  const d1Id = `${bookId}-d1`;
  const d2Id = `${bookId}-d2`;

  const discussions: DiscussionData[] = [
    {
      id: d1Id,
      bookId,
      order: 1,
      title: `Core Mental Models of ${title}`,
      subtitle: "First-principles ideas that reframe how you think and decide",
      estimatedMinutes: 3,
      cards: [
        {
          id: `${d1Id}-c1`,
          discussionId: d1Id,
          order: 1,
          headline: "Shift Focus From Outcomes to Underlying Drivers",
          quote: `In ${title}, lasting results emerge from the invisible inputs you repeat daily.`,
          bullets: [
            "Surface-level symptoms distract from the root levers driving long-term performance.",
            "Identify the 20% of decisions in this domain that generate 80% of the payoff.",
            "Replace vague aspirations with observable leading indicators.",
            "Clarity improves immediately when you measure inputs you directly control.",
          ],
          takeaway: `Name one leading indicator from "${title}" you can track daily this week.`,
        },
        {
          id: `${d1Id}-c2`,
          discussionId: d1Id,
          order: 2,
          headline: "Audit Hidden Assumptions Before Taking Action",
          quote:
            "Most bottlenecks persist because we optimize old assumptions rather than questioning them.",
          bullets: [
            "Default habits often reflect outdated constraints rather than current reality.",
            "Pause to ask: 'What would this look like if it were effortless and deliberate?'",
            "Separate verified evidence from social consensus or urgency bias.",
            "One sharp reframing saves weeks of misplaced effort.",
          ],
          takeaway:
            "Write down one default assumption in your current project and test an alternative.",
        },
        {
          id: `${d1Id}-c3`,
          discussionId: d1Id,
          order: 3,
          headline: "Build Tight Feedback Loops for Rapid Mastery",
          quote: "Experience alone doesn't teach—evaluated experience does.",
          bullets: [
            "Shorten the cycle between trying an approach and observing honest results.",
            "Keep a brief decision journal to spot recurring blind spots.",
            "Treat misses as diagnostic data rather than personal setbacks.",
          ],
          takeaway:
            "Spend 3 minutes tonight reviewing one decision you made today and what it taught you.",
        },
      ],
      quizQuestions: [
        {
          id: `${d1Id}-q1`,
          discussionId: d1Id,
          order: 1,
          type: "multiple-choice",
          prompt: `In Discussion 1 of "${title}", why are leading indicators superior to chasing outcomes alone?`,
          options: [
            "They focus attention on repeatable inputs you directly control",
            "They guarantee instant results without feedback",
            "They eliminate the need for any strategy",
            "They are easier to ignore when busy",
          ],
          correctIndex: 0,
          explanation:
            "Leading indicators track controllable daily behaviors that compound into desired outcomes.",
        },
        {
          id: `${d1Id}-q2`,
          discussionId: d1Id,
          order: 2,
          type: "fill-concept",
          prompt:
            "Experience alone doesn't accelerate mastery—______ experience with fast feedback loops does.",
          options: ["evaluated", "unexamined", "rushed", "secret"],
          correctIndex: 0,
          explanation:
            "Reviewing outcomes against expectations turns raw reps into real learning.",
        },
        {
          id: `${d1Id}-q3`,
          discussionId: d1Id,
          order: 3,
          type: "multiple-choice",
          prompt:
            "What is the value of auditing hidden assumptions before optimizing?",
          options: [
            "It prevents polishing an outdated or flawed approach",
            "It adds extra steps to slow down progress",
            "It proves social consensus is always accurate",
            "It removes the need to gather evidence",
          ],
          correctIndex: 0,
          explanation:
            "Questioning assumptions ensures you solve the right problem before investing heavy effort.",
        },
      ],
    },
    {
      id: d2Id,
      bookId,
      order: 2,
      title: `Applying ${title} in Daily Life`,
      subtitle: "Turning big ideas into concrete friction-free execution",
      estimatedMinutes: 3,
      cards: [
        {
          id: `${d2Id}-c1`,
          discussionId: d2Id,
          order: 1,
          headline: "Design Default Choices Around Your Best Intentions",
          quote:
            "Willpower fades under fatigue; well-designed defaults hold steady.",
          bullets: [
            "Pre-commit to your priorities before distractions compete for attention.",
            "Remove unnecessary decisions from your morning or weekly workflow.",
            "Make the right action the path of least resistance.",
          ],
          takeaway:
            "Set up one default rule or calendar block tonight so tomorrow starts automatically.",
        },
        {
          id: `${d2Id}-c2`,
          discussionId: d2Id,
          order: 2,
          headline: "Start Smaller Than Your Ambition Demands",
          quote:
            "Consistency compounds only if the starting threshold survives your busiest day.",
          bullets: [
            "Oversized plans collapse the first week life gets unpredictable.",
            "Pick a minimum viable version you can execute even at 50% energy.",
            "Scale complexity only after the base rhythm runs on autopilot.",
          ],
          takeaway:
            "Cut your next big habit or workflow change in half until starting feels effortless.",
        },
        {
          id: `${d2Id}-c3`,
          discussionId: d2Id,
          order: 3,
          headline: "Protect Reflection Time to Compound Insights",
          quote:
            "Action without reflection repeats yesterday; reflection turns insight into edge.",
          bullets: [
            "Schedule a 10-minute weekly review of your saved ideas and real experiments.",
            "Keep only the tactics that produced measurable clarity or calm.",
            "Share one distilled takeaway with a teammate or friend to cement recall.",
          ],
          takeaway:
            "Bookmark your favorite card from this deck and revisit it during your weekly review.",
        },
      ],
      quizQuestions: [
        {
          id: `${d2Id}-q1`,
          discussionId: d2Id,
          order: 1,
          type: "multiple-choice",
          prompt: "Why do well-designed defaults outperform pure willpower?",
          options: [
            "Defaults hold steady even when energy and attention run low",
            "Defaults require twice as much daily decision-making",
            "Willpower grows unlimited late at night",
            "Defaults work only if nobody else knows about them",
          ],
          correctIndex: 0,
          explanation:
            "Pre-committed defaults remove friction and preserve consistency under fatigue.",
        },
        {
          id: `${d2Id}-q2`,
          discussionId: d2Id,
          order: 2,
          type: "fill-concept",
          prompt:
            "To keep consistency alive on busy days, design a minimum ______ version of your routine.",
          options: ["viable", "impossible", "complex", "expensive"],
          correctIndex: 0,
          explanation:
            "A minimum viable routine keeps the habit chain unbroken when time or energy is scarce.",
        },
        {
          id: `${d2Id}-q3`,
          discussionId: d2Id,
          order: 3,
          type: "multiple-choice",
          prompt:
            "How does sharing or reviewing saved insights improve retention?",
          options: [
            "Active synthesis strengthens recall and connects ideas to real decisions",
            "It replaces the need to take action",
            "It doubles reading fatigue",
            "It prevents forming new habits",
          ],
          correctIndex: 0,
          explanation:
            "Reviewing and teaching distilled takeaways locks concepts into long-term memory.",
        },
      ],
    },
  ];

  return {
    id: bookId,
    title,
    author,
    category,
    description: `Structured dummy summary for "${title}" (${category}), distilling mental models, behavioral shifts, and checkpoint quizzes.`,
    coverPalette: palette,
    readTimeMinutes: 6,
    isAiGenerated: false,
    discussions,
  };
}
