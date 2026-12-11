"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Heart,
  Lock,
  MessageCircle,
  Play,
  Repeat2,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BookCover } from "./BookCover";
import type { BookData, DiscussionData } from "@/lib/types";

export interface BookComment {
  id: string;
  authorName: string;
  text: string;
  createdAt: string;
}

interface BookDetailSheetProps {
  book: BookData | null;
  completedDiscussionIds: string[];
  isLiked: boolean;
  isReposted: boolean;
  comments: BookComment[];
  onToggleLike: (bookId: string) => void;
  onToggleRepost: (bookId: string) => void;
  onAddComment: (bookId: string, text: string) => void;
  onClose: () => void;
  onStartDiscussion: (book: BookData, discussion: DiscussionData) => void;
}

export function BookDetailSheet({
  book,
  completedDiscussionIds,
  isLiked,
  isReposted,
  comments,
  onToggleLike,
  onToggleRepost,
  onAddComment,
  onClose,
  onStartDiscussion,
}: BookDetailSheetProps) {
  const [commentText, setCommentText] = useState("");

  if (!book) return null;

  const completedCount = book.discussions.filter((d) =>
    completedDiscussionIds.includes(d.id)
  ).length;
  const totalCount = book.discussions.length;
  const progressPct =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const nextPlayable =
    book.discussions.find((d, idx) => {
      const prevDone =
        idx === 0 ||
        completedDiscussionIds.includes(book.discussions[idx - 1].id);
      const isDone = completedDiscussionIds.includes(d.id);
      return prevDone && !isDone;
    }) ?? book.discussions[0];

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(book.id, commentText.trim());
    setCommentText("");
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 40, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 40, opacity: 0, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-surface-elevated relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl"
        >
          {/* Header */}
          <div className="flex items-start gap-4 border-b border-white/10 p-5 sm:p-6">
            <BookCover
              title={book.title}
              author={book.author}
              category={book.category}
              palette={book.coverPalette}
              compact
              showArrow={false}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-violet-300">
                    {book.category}
                  </span>
                  <h2 className="font-editorial mt-1.5 text-xl font-bold leading-tight text-white sm:text-2xl">
                    {book.title}
                  </h2>
                  <p className="text-xs font-medium text-[#A49FB2]">
                    by {book.author} · {book.readTimeMinutes} min read
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close book details"
                  className="rounded-full bg-white/10 p-2 text-[#A49FB2] transition hover:bg-white/15 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#D0CBE0] sm:text-sm">
                {book.description}
              </p>

              {/* Like, Repost, Comment Bar */}
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleLike(book.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
                    isLiked
                      ? "border-rose-400/50 bg-rose-500/20 text-rose-300"
                      : "border-white/10 bg-white/5 text-[#A49FB2] hover:text-white"
                  }`}
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${isLiked ? "fill-rose-400 text-rose-400" : ""}`}
                  />
                  {isLiked ? "Liked" : "Like"}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleRepost(book.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
                    isReposted
                      ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-300"
                      : "border-white/10 bg-white/5 text-[#A49FB2] hover:text-white"
                  }`}
                >
                  <Repeat2 className="h-3.5 w-3.5" />
                  {isReposted ? "Reposted" : "Repost"}
                </button>

                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-bold text-[#A49FB2]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  {comments.length}
                </span>
              </div>

              <div className="mt-3.5">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-[#A49FB2]">
                    {completedCount}/{totalCount} Discussions Completed
                  </span>
                  <span className="text-emerald-400">{progressPct}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-emerald-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPct}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sequential Discussions Roadmap + Comments */}
          <div className="flex-1 space-y-5 overflow-y-auto bg-[#0E0B14]/60 p-5 sm:p-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#A49FB2]">
                  Discussion Path (Pass Quiz ≥ 66%)
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                  <Sparkles className="h-3 w-3" /> +50 XP / quiz
                </span>
              </div>

              {book.discussions.map((discussion, idx) => {
                const isCompleted = completedDiscussionIds.includes(
                  discussion.id
                );
                const isUnlocked =
                  idx === 0 ||
                  completedDiscussionIds.includes(book.discussions[idx - 1].id);
                const isCurrent =
                  nextPlayable?.id === discussion.id && !isCompleted;

                return (
                  <button
                    key={discussion.id}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() =>
                      isUnlocked && onStartDiscussion(book, discussion)
                    }
                    className={`group flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                      isUnlocked
                        ? isCurrent
                          ? "border-violet-400/60 bg-white/10 shadow-sm hover:bg-white/15"
                          : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
                        : "cursor-not-allowed border-white/5 bg-white/[0.02] opacity-55"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                          isCompleted
                            ? "bg-emerald-400/20 text-emerald-300"
                            : isUnlocked
                              ? "bg-white text-[#0E0B14]"
                              : "bg-white/10 text-[#A49FB2]"
                        }`}
                      >
                        {isCompleted ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : isUnlocked ? (
                          discussion.order
                        ) : (
                          <Lock className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-white">
                            {discussion.title}
                          </span>
                          {isCurrent && (
                            <span className="rounded-full bg-violet-400/20 px-2 py-0.5 text-[10px] font-bold text-violet-200">
                              Up Next
                            </span>
                          )}
                          {isCompleted && (
                            <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                              Mastered
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs text-[#A49FB2]">
                          {discussion.subtitle}
                        </p>
                        <div className="mt-2 flex items-center gap-3 text-[11px] font-medium text-[#8C869E]">
                          <span>{discussion.cards.length} Idea Cards</span>
                          <span>·</span>
                          <span>{discussion.quizQuestions.length} Quiz Qs</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {discussion.estimatedMinutes}m
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {isUnlocked ? (
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-white group-hover:text-[#0E0B14]">
                          {isCompleted ? (
                            <ArrowRight className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4 fill-current" />
                          )}
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold text-[#8C869E]">
                          Locked
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Book Comments Section */}
            <div className="space-y-3 border-t border-white/10 pt-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#A49FB2]">
                Comments ({comments.length})
              </h3>

              <form onSubmit={handleCommentSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Leave a comment on this book..."
                  className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white placeholder:text-[#8C869E] focus:border-violet-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!commentText.trim()}
                  className="inline-flex items-center justify-center rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0E0B14] transition hover:bg-white/90 disabled:opacity-40"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>

              {comments.length > 0 && (
                <div className="space-y-2">
                  {comments.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-3"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-white">
                          {c.authorName}
                        </span>
                        <span className="text-[#8C869E]">{c.createdAt}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#E3DFF0]">
                        {c.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {nextPlayable && (
            <div className="border-t border-white/10 p-5 sm:px-6">
              <button
                type="button"
                onClick={() => onStartDiscussion(book, nextPlayable)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-bold text-[#0E0B14] shadow-sm transition hover:bg-white/90 active:scale-[0.99]"
              >
                <Play className="h-4 w-4 fill-current" />
                {completedCount === totalCount
                  ? "Review Discussion 1"
                  : `Start Discussion ${nextPlayable.order}: ${nextPlayable.title}`}
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
