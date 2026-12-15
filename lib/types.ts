export type BookCategory =
  | "Productivity"
  | "Psychology"
  | "Business"
  | "Philosophy";

export type CoverPalette = "amber" | "emerald" | "slate" | "terracotta" | "indigo";

export interface FlashcardData {
  id: string;
  discussionId: string;
  order: number;
  headline: string;
  quote: string;
  bullets: string[];
  takeaway: string;
}

export interface QuizQuestionData {
  id: string;
  discussionId: string;
  order: number;
  type: "multiple-choice" | "fill-concept" | "fill-in-the-blank" | "match" | "fact-or-fiction";
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DiscussionData {
  id: string;
  bookId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  cards: FlashcardData[];
  quizQuestions: QuizQuestionData[];
}

export interface BookData {
  id: string;
  title: string;
  author: string;
  category: BookCategory | string;
  description: string;
  coverPalette: CoverPalette | string;
  readTimeMinutes: number;
  isAiGenerated: boolean;
  createdAt?: string;
  discussions: DiscussionData[];
}

export interface UserProgressState {
  xp: number;
  streak: number;
  dailyGoalXp: number;
  dailyXpEarned: number;
  lastActiveDate: string;
  readCardIds: string[];
  completedDiscussionIds: string[];
  completedBookIds: string[];
  stashedCardIds: string[];
}

export interface XpEvent {
  amount: number;
  label: string;
  id: string;
}
