"use client";

import React, { useEffect, useState } from "react";
import { playLessonPass, playQuizCorrect, playQuizWrong } from "@/lib/sounds";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import { QUIZ_PASS_THRESHOLD } from "@/lib/gamification";
import type { DiscussionData, QuizQuestionData } from "@/lib/types";

interface CheckpointQuizProps {
  bookTitle: string;
  discussion: DiscussionData;
  hasNextDiscussion: boolean;
  onReviewCards: () => void;
  onSubmitQuiz: (
    correctCount: number,
    totalCount: number
  ) => Promise<{
    passed: boolean;
    xpAwarded: number;
    bookCompletedBonus: number;
  }>;
  onAdvanceNext: () => void;
  onFinishBook: () => void;
}

export function CheckpointQuiz({
  bookTitle,
  discussion,
  hasNextDiscussion,
  onReviewCards,
  onSubmitQuiz,
  onAdvanceNext,
  onFinishBook,
}: CheckpointQuizProps) {
  const questions: QuizQuestionData[] = discussion.quizQuestions;
  const [questionIdx, setQuestionIdx] = useState(0);
  const [showQuizIntro, setShowQuizIntro] = useState(true);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [matchSelectedLeft, setMatchSelectedLeft] = useState<number | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [matchWrongPair, setMatchWrongPair] = useState<[number, number] | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    passed: boolean;
    xpAwarded: number;
    bookCompletedBonus: number;
  } | null>(null);

  useEffect(() => {
    const audio = new Audio("/sounds/quiz-time.mp3");
    audio.play().catch(() => {});
    const timer = window.setTimeout(() => {
      audio.pause();
      audio.currentTime = 0;
      setShowQuizIntro(false);
    }, 2000);
    return () => {
      window.clearTimeout(timer);
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  const currentQuestion = questions[questionIdx];
  const hasAnswered = selectedOption !== null;
  const isCorrect =
    hasAnswered && selectedOption === currentQuestion?.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setCorrectCount((c) => c + 1);
      playQuizCorrect();
    } else {
      playQuizWrong();
    }
  };

  const handleNextQuestion = async () => {
    if (!hasAnswered) return;

    if (questionIdx + 1 < questions.length) {
      setQuestionIdx((i) => i + 1);
      setSelectedOption(null);
      setMatchSelectedLeft(null);
      setMatchedPairs([]);
      setMatchWrongPair(null);
      return;
    }

    setSubmitting(true);
    try {
      const serverResult = await onSubmitQuiz(correctCount, questions.length);
      setResult(serverResult);
      setIsFinished(true);
      if (serverResult.passed) {
        playLessonPass();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetryQuiz = () => {
    setQuestionIdx(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setIsFinished(false);
    setResult(null);
  };

  if (isFinished && result) {
    const scorePercent = Math.round(
      (correctCount / Math.max(1, questions.length)) * 100
    );
    const passed = result.passed;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-surface-elevated mx-auto w-full max-w-lg rounded-[28px] p-6 text-center sm:p-8"
      >
        <div className="mx-auto flex h-28 w-28 items-center justify-center">
          <img
            src={passed ? "/mascot/worm-celebrate.png" : "/mascot/worm-sad.png"}
            alt={passed ? "Celebrating Worm" : "Sad Worm"}
            className="h-full w-full object-contain"
          />
        </div>

        <h2 className="font-editorial mt-4 text-2xl font-bold text-amber-300 sm:text-3xl">
          {passed
            ? result.bookCompletedBonus > 0
              ? "Lesson Complete!"
              : "Lesson Complete!"
            : "Almost There — Review & Retry"}
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border-2 border-amber-400/70 bg-amber-400/10 p-3">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
              Total XP
            </p>
            <p className="mt-1 flex items-center justify-center gap-1 text-xl font-extrabold text-amber-200">
              <Sparkles className="h-4 w-4 text-amber-400" />
              {passed ? result.xpAwarded + result.bookCompletedBonus : 0}
            </p>
          </div>
          <div className="rounded-2xl border-2 border-emerald-400/70 bg-emerald-400/10 p-3">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
              Score
            </p>
            <p className="mt-1 text-xl font-extrabold text-emerald-200">
              {scorePercent}%
            </p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#A49FB2]">
          {passed
            ? hasNextDiscussion
              ? `You unlocked the next Discussion in ${bookTitle}.`
              : `You've conquered every Discussion in ${bookTitle}!`
            : "Review the Idea Flashcards for this Discussion to sharpen recall, then retake the checkpoint quiz to unlock the next section."}
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          {passed ? (
            hasNextDiscussion ? (
              <button
                type="button"
                onClick={onAdvanceNext}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-400 px-5 py-3 text-sm font-bold text-[#061E19] shadow-sm transition hover:bg-emerald-300"
              >
                Unlock & Start Next Discussion
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onFinishBook}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-[#0E0B14] shadow-sm transition hover:bg-white/90"
              >
                Back to Library
                <ArrowRight className="h-4 w-4" />
              </button>
            )
          ) : (
            <>
              <button
                type="button"
                onClick={onReviewCards}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-[#0E0B14] transition hover:bg-white/90"
              >
                <RotateCcw className="h-4 w-4" />
                Review Cards & Retry
              </button>
              <button
                type="button"
                onClick={handleRetryQuiz}
                className="flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                Retake Now
              </button>
            </>
          )}
        </div>
      </motion.div>
    );
  }

  if (!currentQuestion) return null;

  if (showQuizIntro) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95, rotate: -3 }}
        animate={{ opacity: 1, scale: 1, rotate: [-3, 3, -3] }}
        exit={{ opacity: 0, scale: 1.04 }}
        transition={{
          duration: 0.3,
          rotate: {
            duration: 1,
            repeat: Infinity,
            ease: (t: number) => (t < 0.5 ? 0 : 1),
          },
        }}
        className="glass-surface-elevated mx-auto my-6 flex w-[calc(100%-2.5rem)] max-w-md flex-col items-center justify-center rounded-[28px] p-8 text-center sm:p-12"
      >
        <img
          src="/mascot/worm-quiz-time.png"
          alt="Quiz Time Worm"
          className="h-40 w-40 object-contain drop-shadow-lg"
        />
        <h2 className="font-editorial mt-4 text-4xl font-extrabold tracking-tight text-amber-300 sm:text-5xl">
          Quiz Time !
        </h2>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={currentQuestion.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-surface-elevated mx-auto w-full max-w-lg rounded-[28px] p-5 sm:p-7"
    >
      <div className="mb-4 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
          style={{
            width: `${Math.round(((questionIdx + 1) / questions.length) * 100)}%`,
          }}
        />
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
          Checkpoint Quiz ·{" "}
          {currentQuestion.type === "fill-concept" ||
          currentQuestion.type === "fill-in-the-blank"
            ? "Fill in the Blank"
            : currentQuestion.type === "match"
              ? "Match Pairs"
              : currentQuestion.type === "fact-or-fiction"
                ? "Fact or Fiction"
                : "Comprehension"}
        </span>
        <span className="text-xs font-bold text-[#A49FB2]">
          Question {questionIdx + 1} of {questions.length}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <img
          src={
            [
              "/mascot/worm-reading.png",
              "/mascot/worm-happy.png",
              "/mascot/worm-idea.png",
            ][questionIdx % 3]
          }
          alt="StashMind Worm"
          className="h-16 w-16 shrink-0 object-contain"
        />
        <div className="flex-1 rounded-2xl border border-white/15 bg-[#191423] px-4 py-3 shadow-md">
          <h2 className="font-editorial text-base font-bold leading-snug text-white sm:text-lg">
            {currentQuestion.prompt}
          </h2>
        </div>
      </div>

      {currentQuestion.type === "match" ? (
        (() => {
          const pairs = currentQuestion.options.map((opt, idx) => {
            const [left, right] = opt.split("|").map((s) => s.trim());
            return { idx, left: left || opt, right: right || opt };
          });
          const rightItems = [...pairs].sort((a, b) =>
            a.right.localeCompare(b.right)
          );
          const handleMatchRight = (rightIdx: number) => {
            if (hasAnswered || matchSelectedLeft === null) return;
            if (matchSelectedLeft === rightIdx) {
              const next = [...matchedPairs, rightIdx];
              setMatchedPairs(next);
              setMatchSelectedLeft(null);
              playQuizCorrect();
              if (next.length === pairs.length) {
                setSelectedOption(currentQuestion.correctIndex);
                setCorrectCount((c) => c + 1);
              }
            } else {
              playQuizWrong();
              setMatchWrongPair([matchSelectedLeft, rightIdx]);
              setTimeout(() => {
                setMatchWrongPair(null);
                setMatchSelectedLeft(null);
              }, 500);
            }
          };

          return (
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="space-y-2.5">
                {pairs.map((p) => {
                  const isMatched = matchedPairs.includes(p.idx);
                  const isSelected = matchSelectedLeft === p.idx;
                  const isWrong = matchWrongPair?.[0] === p.idx;
                  return (
                    <button
                      key={`l-${p.idx}`}
                      type="button"
                      disabled={isMatched || hasAnswered}
                      onClick={() => setMatchSelectedLeft(p.idx)}
                      className={`w-full rounded-2xl border px-3 py-3 text-left text-xs font-semibold transition-all ${
                        isMatched
                          ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-200 opacity-60"
                          : isWrong
                            ? "border-red-400 bg-red-400/20 text-red-100"
                            : isSelected
                              ? "border-sky-400 bg-sky-400/20 text-white ring-1 ring-sky-400/50"
                              : "border-white/10 bg-white/5 text-white hover:border-white/25 hover:bg-white/10"
                      }`}
                    >
                      {p.left}
                    </button>
                  );
                })}
              </div>
              <div className="space-y-2.5">
                {rightItems.map((p) => {
                  const isMatched = matchedPairs.includes(p.idx);
                  const isWrong = matchWrongPair?.[1] === p.idx;
                  return (
                    <button
                      key={`r-${p.idx}`}
                      type="button"
                      disabled={isMatched || hasAnswered || matchSelectedLeft === null}
                      onClick={() => handleMatchRight(p.idx)}
                      className={`w-full rounded-2xl border px-3 py-3 text-left text-xs font-semibold transition-all ${
                        isMatched
                          ? "border-emerald-400/50 bg-emerald-400/15 text-emerald-200 opacity-60"
                          : isWrong
                            ? "border-red-400 bg-red-400/20 text-red-100"
                            : "border-white/10 bg-white/5 text-white hover:border-white/25 hover:bg-white/10 disabled:opacity-60"
                      }`}
                    >
                      {p.right}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()
      ) : currentQuestion.type === "fill-in-the-blank" ? (
        <div className="mt-5 flex flex-wrap gap-2.5">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isRightAnswer = idx === currentQuestion.correctIndex;
            let chipStyle =
              "border-white/15 bg-white/5 text-white hover:border-white/30 hover:bg-white/10";
            if (hasAnswered) {
              if (isRightAnswer) {
                chipStyle =
                  "border-emerald-400 bg-emerald-400/20 text-emerald-100 ring-1 ring-emerald-400/40";
              } else if (isSelected && !isRightAnswer) {
                chipStyle =
                  "border-red-400 bg-red-400/20 text-red-100 ring-1 ring-red-400/40";
              } else {
                chipStyle = "border-white/10 bg-white/[0.02] text-white/40";
              }
            }
            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`rounded-2xl border px-4 py-2.5 text-sm font-semibold transition-all ${chipStyle}`}
              >
                {option}
              </button>
            );
          })}
        </div>
      ) : (
        <div
          className={`mt-5 ${
            currentQuestion.type === "fact-or-fiction"
              ? "grid grid-cols-2 gap-3"
              : "space-y-2.5"
          }`}
        >
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isRightAnswer = idx === currentQuestion.correctIndex;

            let cardStyle =
              "border-white/10 bg-white/5 text-white hover:border-white/25 hover:bg-white/10";
            if (hasAnswered) {
              if (isRightAnswer) {
                cardStyle =
                  "border-emerald-400 bg-emerald-400/15 text-emerald-100 ring-1 ring-emerald-400/40";
              } else if (isSelected && !isRightAnswer) {
                cardStyle =
                  "border-red-400 bg-red-400/15 text-red-100 ring-1 ring-red-400/40";
              } else {
                cardStyle = "border-white/10 bg-white/[0.02] text-white/40";
              }
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition-all ${cardStyle}`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      hasAnswered && isRightAnswer
                        ? "bg-emerald-400 text-[#061E19]"
                        : hasAnswered && isSelected && !isRightAnswer
                          ? "bg-red-400 text-[#2A0909]"
                          : "bg-white/10 text-[#D0CBE0]"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{option}</span>
                </div>
                {hasAnswered && isRightAnswer && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                )}
                {hasAnswered && isSelected && !isRightAnswer && (
                  <XCircle className="h-5 w-5 shrink-0 text-red-400" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {hasAnswered && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-4 rounded-2xl border p-3.5 text-xs leading-relaxed ${
            isCorrect
              ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
              : "border-red-400/30 bg-red-400/10 text-red-100"
          }`}
        >
          <p className="font-bold">
            {isCorrect ? "Spot on!" : "Not quite — here is why:"}
          </p>
          <p className="mt-1 opacity-90">{currentQuestion.explanation}</p>
        </motion.div>
      )}

      <div className="mt-5">
        {hasAnswered && (
          <div className="mb-3 flex items-center gap-2.5">
            <img
              src={isCorrect ? "/mascot/worm-happy.png" : "/mascot/worm-sad.png"}
              alt={isCorrect ? "Happy Worm" : "Sad Worm"}
              className="h-16 w-16 shrink-0 object-contain"
            />
            <div className="relative rounded-2xl border border-white/15 bg-[#191423] px-3.5 py-2 text-xs font-semibold text-white shadow-md">
              {isCorrect
                ? [
                    "Cool! You nailed it!",
                    "Bookworm mode activated!",
                    "Spot on! Keep rolling!",
                    "Big brain energy!",
                  ][questionIdx % 4]
                : [
                    "Ouch, you'll get the next one!",
                    "Keep going, don't give up!",
                    "Tricky one — read the clue!",
                    "Shake it off and keep learning!",
                  ][questionIdx % 4]}
            </div>
          </div>
        )}
        <button
          type="button"
          disabled={!hasAnswered || submitting}
          onClick={handleNextQuestion}
          className={`flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition ${
            hasAnswered
              ? "bg-white text-[#0E0B14] shadow-sm hover:bg-white/90"
              : "cursor-not-allowed bg-white/10 text-white/40"
          }`}
        >
          {submitting
            ? "Calculating Score..."
            : questionIdx + 1 < questions.length
              ? "Next Question"
              : "See Checkpoint Score"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
