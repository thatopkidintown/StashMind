"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { playCardSwipe } from "@/lib/sounds";
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Quote,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { CheckpointQuiz } from "./CheckpointQuiz";
import type { BookData, DiscussionData } from "@/lib/types";

interface FlashcardReaderProps {
  book: BookData;
  discussion: DiscussionData;
  stashedCardIds: string[];
  readCardIds: string[];
  onClose: () => void;
  onCardRead: (cardId: string) => void;
  onToggleStash: (cardId: string) => void;
  onQuizSubmit: (
    bookId: string,
    discussionId: string,
    correctCount: number,
    totalCount: number
  ) => Promise<{
    passed: boolean;
    xpAwarded: number;
    bookCompletedBonus: number;
  }>;
  onSwitchDiscussion: (discussion: DiscussionData) => void;
}

export function FlashcardReader({
  book,
  discussion,
  stashedCardIds,
  readCardIds,
  onClose,
  onCardRead,
  onToggleStash,
  onQuizSubmit,
  onSwitchDiscussion,
}: FlashcardReaderProps) {
  const [cardIndex, setCardIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [mode, setMode] = useState<"cards" | "quiz">("cards");
  const [isFlipped, setIsFlipped] = useState(false);
  const reportedRef = useRef<Set<string>>(new Set());

  const baseCards = discussion.cards;
  const flashcardExtras = baseCards.slice(0, Math.max(2, Math.min(3, baseCards.length))).map((c, idx) => ({
    ...c,
    id: `${c.id}-flash-${idx}`,
    isFlashcard: true,
  }));
  const cards = useMemo(() => {
    const mixed: Array<(typeof baseCards)[number] & { isFlashcard?: boolean }> = [];
    const maxLen = Math.max(baseCards.length, flashcardExtras.length);
    for (let i = 0; i < maxLen; i++) {
      if (baseCards[i]) mixed.push(baseCards[i]);
      if (flashcardExtras[i]) mixed.push(flashcardExtras[i]);
    }
    return mixed;
  }, [baseCards, flashcardExtras]);
  const currentCard = cards[cardIndex];
  const isLastCard = cardIndex === cards.length - 1;
  const isStashed = currentCard
    ? stashedCardIds.includes(currentCard.id)
    : false;
  const isAlreadyAwarded = currentCard
    ? readCardIds.includes(currentCard.id)
    : false;

  const discussionIdx = book.discussions.findIndex(
    (d) => d.id === discussion.id
  );
  const nextDiscussion =
    discussionIdx >= 0 && discussionIdx + 1 < book.discussions.length
      ? book.discussions[discussionIdx + 1]
      : null;

  useEffect(() => {
    setCardIndex(0);
    setDirection(1);
    setMode("cards");
  }, [discussion.id]);

  useEffect(() => {
    if (mode !== "cards" || !currentCard) return;
    if (!reportedRef.current.has(currentCard.id)) {
      reportedRef.current.add(currentCard.id);
      onCardRead(currentCard.id);
    }
  }, [currentCard, mode, onCardRead]);

  const goNext = useCallback(() => {
    if (mode !== "cards") return;
    playCardSwipe();
    if (cardIndex + 1 < cards.length) {
      setDirection(1);
      setCardIndex((i) => i + 1);
    } else {
      setMode("quiz");
    }
  }, [cardIndex, cards.length, mode]);

  const goPrev = useCallback(() => {
    if (mode === "quiz") {
      playCardSwipe();
      setMode("cards");
      setDirection(-1);
      setCardIndex(cards.length - 1);
      return;
    }
    if (cardIndex > 0) {
      playCardSwipe();
      setDirection(-1);
      setCardIndex((i) => i - 1);
    }
  }, [cardIndex, cards.length, mode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (mode === "cards") {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          goNext();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          goPrev();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev, mode, onClose]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -65 || info.velocity.x < -420) {
      goNext();
    } else if (info.offset.x > 65 || info.velocity.x > 420) {
      goPrev();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0E0B14] text-white">
      {/* Top Story Segmented Progress Bar */}
      <div className="mx-auto w-full max-w-2xl px-4 pt-4 pb-2 sm:px-6">
        <div className="flex items-center gap-1.5">
          {cards.map((c, idx) => {
            const isActive = mode === "cards" && idx === cardIndex;
            const isPast = mode === "quiz" || idx < cardIndex;
            return (
              <button
                key={c.id}
                type="button"
                aria-label={`Jump to card ${idx + 1}`}
                onClick={() => {
                  setMode("cards");
                  setDirection(idx >= cardIndex ? 1 : -1);
                  setCardIndex(idx);
                }}
                className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isPast
                      ? "w-full bg-white"
                      : isActive
                        ? "w-full bg-violet-400"
                        : "w-0 bg-transparent"
                  }`}
                />
              </button>
            );
          })}
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                mode === "quiz" ? "w-full bg-emerald-400" : "w-0"
              }`}
            />
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold uppercase tracking-wider text-[#A49FB2]">
              {book.title} · Discussion {discussion.order}
            </p>
            <h1 className="truncate text-sm font-bold text-white">
              {discussion.title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-bold text-white">
              {mode === "quiz"
                ? "Checkpoint Quiz"
                : `${cardIndex + 1} / ${cards.length}`}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Exit reader"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Centered Reader Area */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-3 sm:px-6">
        {mode === "quiz" ? (
          <div className="w-full max-w-xl overflow-y-auto py-2">
            <CheckpointQuiz
              bookTitle={book.title}
              discussion={discussion}
              hasNextDiscussion={Boolean(nextDiscussion)}
              onReviewCards={() => {
                setMode("cards");
                setDirection(-1);
                setCardIndex(0);
              }}
              onSubmitQuiz={(correct, total) =>
                onQuizSubmit(book.id, discussion.id, correct, total)
              }
              onAdvanceNext={() => {
                if (nextDiscussion) {
                  onSwitchDiscussion(nextDiscussion);
                }
              }}
              onFinishBook={onClose}
            />
          </div>
        ) : (
          <div className="relative flex w-full max-w-xl flex-col items-center">
            <button
              type="button"
              aria-label="Previous card"
              onClick={goPrev}
              disabled={cardIndex === 0}
              className="fixed inset-y-24 left-0 z-10 w-10 cursor-pointer disabled:cursor-default sm:w-16 md:w-28"
            />
            <button
              type="button"
              aria-label={isLastCard ? "Start checkpoint quiz" : "Next card"}
              onClick={goNext}
              className="fixed inset-y-24 right-0 z-10 w-10 cursor-pointer sm:w-16 md:w-28"
            />

            {currentCard && currentCard.isFlashcard ? (
              <div className="w-full">
                <div className="-mb-4 flex justify-center relative z-10 pointer-events-none">
                  <img
                    src="/mascot/worm-happy.png"
                    alt="Happy Worm"
                    className="h-16 w-16 object-contain drop-shadow-md"
                  />
                </div>
                <div
                  className="w-full"
                  style={{ perspective: "1000px" }}
                  onPointerDown={() => setIsFlipped(true)}
                  onPointerUp={() => setIsFlipped(false)}
                  onPointerLeave={() => setIsFlipped(false)}
                  onPointerCancel={() => setIsFlipped(false)}
                >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 24 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative min-h-[280px] w-full cursor-pointer select-none"
                >
                  {/* Front Face */}
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="glass-surface-elevated absolute inset-0 flex flex-col items-center justify-center rounded-[28px] p-6 text-center sm:p-8"
                  >
                    <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A49FB2]">
                      Flashcard {cardIndex + 1} of {cards.length} · Hold to Flip
                    </span>
                    <p className="font-editorial mt-5 text-2xl font-bold leading-snug text-white sm:text-3xl">
                      {currentCard.headline}
                    </p>
                  </div>

                  {/* Back Face */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="glass-surface-elevated absolute inset-0 flex flex-col items-center justify-center rounded-[28px] border border-amber-400/50 bg-amber-400/10 p-6 text-center sm:p-8"
                  >
                    <span className="rounded-full bg-amber-400/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      One-Line Response
                    </span>
                    <p className="font-editorial mt-5 text-xl font-bold leading-snug text-amber-100 sm:text-2xl">
                      {currentCard.takeaway}
                    </p>
                  </div>
                </motion.div>
                </div>
              </div>
            ) : (
            <div className="relative w-full">
              <AnimatePresence mode="wait" custom={direction}>
                {currentCard && (
                  <motion.div
                    key={currentCard.id}
                    custom={direction}
                    initial={{
                      opacity: 0,
                      x: direction > 0 ? 56 : -56,
                      scale: 0.97,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      x: direction > 0 ? -56 : 56,
                      scale: 0.97,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 340,
                      damping: 30,
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.35}
                    onDragEnd={handleDragEnd}
                    whileDrag={{ scale: 0.99, rotate: direction * 0.6 }}
                    className="glass-surface-elevated relative z-20 flex min-h-[450px] cursor-grab flex-col justify-between rounded-[28px] p-6 active:cursor-grabbing sm:min-h-[480px] sm:p-8"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#D0CBE0]">
                            Idea {currentCard.order} of {cards.length}
                          </span>
                          {!isAlreadyAwarded && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                              <Sparkles className="h-2.5 w-2.5" /> +10 XP
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onPointerDown={(e) => e.stopPropagation()}
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleStash(currentCard.id);
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                            isStashed
                              ? "border-violet-400 bg-violet-400/20 text-violet-200"
                              : "border-white/15 bg-white/5 text-[#D0CBE0] hover:bg-white/15 hover:text-white"
                          }`}
                        >
                          <Bookmark
                            className={`h-3.5 w-3.5 ${
                              isStashed ? "fill-violet-300 text-violet-300" : ""
                            }`}
                          />
                          {isStashed ? "Saved" : "Save Idea"}
                        </button>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <img
                          src={
                            [
                              "/mascot/worm-reading.png",
                              "/mascot/worm-happy.png",
                              "/mascot/worm-idea.png",
                            ][cardIndex % 3]
                          }
                          alt="StashMind Worm"
                          className="h-16 w-16 shrink-0 object-contain"
                        />
                        <div className="flex-1 rounded-2xl border border-white/15 bg-[#191423] px-4 py-3 shadow-md">
                          <h2 className="font-editorial text-xl font-bold leading-[1.2] tracking-tight text-white sm:text-2xl">
                            {currentCard.headline}
                          </h2>
                        </div>
                      </div>

                      <div className="mt-4 rounded-2xl border border-violet-400/25 bg-violet-500/10 p-4">
                        <div className="flex items-start gap-2.5">
                          <Quote className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
                          <p className="text-sm font-semibold italic leading-relaxed text-violet-100 sm:text-base">
                            “{currentCard.quote}”
                          </p>
                        </div>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {currentCard.bullets.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#E3DFF0]"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-3.5">
                      <div className="flex items-start gap-2.5">
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                        <p className="text-xs leading-relaxed text-emerald-100 sm:text-sm">
                          <span className="font-bold text-emerald-300">
                            Try this today:{" "}
                          </span>
                          {currentCard.takeaway}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            )}

            <div className="relative z-20 mt-4 flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={cardIndex === 0}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>

              <p className="hidden text-[11px] font-medium text-[#A49FB2] sm:block">
                Swipe card, tap sides, or use ← / →
              </p>

              <button
                type="button"
                onClick={goNext}
                className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold shadow-sm transition active:scale-[0.98] ${
                  isLastCard
                    ? "bg-emerald-400 text-[#061E19] hover:bg-emerald-300"
                    : "bg-white text-[#0E0B14] hover:bg-white/90"
                }`}
              >
                {isLastCard ? (
                  <>
                    <GraduationCap className="h-4 w-4" />
                    Take Checkpoint Quiz
                  </>
                ) : (
                  <>
                    Next Card
                    <ChevronRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
