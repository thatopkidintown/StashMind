"use client";

import React from "react";
import {
  ArrowUpRight,
  Flame,
  Sparkles,
  Users,
  MessageSquare,
} from "lucide-react";
import { motion } from "framer-motion";
import { BookCover } from "./BookCover";
import { getReaderLevel } from "@/lib/gamification";
import type { BookData, UserProgressState } from "@/lib/types";
import type { TimelinePost } from "./CreatePostModal";
import { ReelCard } from "./ReelCard";
import type { VideoReelItem } from "./ReelUploadModal";
import { UserIdentity } from "./UserIdentity";

interface HomeViewProps {
  userName: string;
  books: BookData[];
  progress: UserProgressState;
  posts: TimelinePost[];
  onSelectBook: (book: BookData) => void;
  onGoExplore: () => void;
  reels?: VideoReelItem[];
  onOpenReelUpload?: () => void;
  onLikeReel?: (id: string) => void;
  interests?: string[];
  onSelectUser?: (username: string, fullPage?: boolean) => void;
}

// Deterministic 14-week (98-day) GitHub-style activity heatmap
function buildHeatmapMatrix(dailyXpEarned: number): number[][] {
  const weeks = 14;
  const days = 7;
  const matrix: number[][] = [];
  for (let w = 0; w < weeks; w++) {
    const col: number[] = [];
    for (let d = 0; d < days; d++) {
      const isToday = w === weeks - 1 && d === days - 1;
      if (isToday) {
        if (dailyXpEarned >= 80) col.push(4);
        else if (dailyXpEarned >= 40) col.push(3);
        else if (dailyXpEarned > 0) col.push(2);
        else col.push(1);
      } else {
        const seed = (w * 7 + d * 3) % 11;
        if (seed === 0 || seed === 4) col.push(0);
        else if (seed <= 3) col.push(1);
        else if (seed <= 6) col.push(2);
        else if (seed <= 8) col.push(3);
        else col.push(4);
      }
    }
    matrix.push(col);
  }
  return matrix;
}

const HEATMAP_COLORS = [
  "bg-white/[0.06]",
  "bg-emerald-950/90",
  "bg-emerald-700/80",
  "bg-emerald-500/90",
  "bg-emerald-400",
];

export function HomeView({
  userName,
  books,
  progress,
  posts,
  onSelectBook,
  onGoExplore,
  reels = [],
  onOpenReelUpload,
  onLikeReel,
  interests = [],
  onSelectUser,
}: HomeViewProps) {
  const levelInfo = getReaderLevel(progress.xp);
  const heatmap = buildHeatmapMatrix(progress.dailyXpEarned);

  // Only show genuinely started books (>0%) in Continue Reading; otherwise show Recommended for You
  const startedBooks = books.filter((b) =>
    b.discussions.some(
      (d) =>
        progress.completedDiscussionIds.includes(d.id) ||
        d.cards.some((c) => progress.readCardIds.includes(c.id))
    )
  );
  const hasStartedBooks = startedBooks.length > 0;
  const interestMatches =
    interests.length > 0
      ? books.filter((b) => interests.includes(b.category))
      : [];
  const continueReadingBooks = hasStartedBooks
    ? startedBooks.slice(0, 2)
    : (interestMatches.length > 0 ? interestMatches : books).slice(0, 4);

  const friendsReading = [
    {
      friendName: "Elena Vance",
      initials: "EV",
      avatarBg: "from-amber-300 to-orange-500",
      book: books[1] ?? books[0],
      note: "Deep Work · Discussion 2",
    },
    {
      friendName: "Marcus Chen",
      initials: "MC",
      avatarBg: "from-emerald-300 to-teal-500",
      book: books[0],
      note: "Atomic Habits · Finished",
    },
  ].filter((item) => Boolean(item.book));

  return (
    <div className="space-y-6 pt-2">
      {/* Big Streak Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-[28px] border border-amber-200/80 bg-white p-5 text-zinc-900 shadow-[0_12px_36px_rgba(245,158,11,0.18)]"
      >
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-300/20 blur-2xl" />
        <div className="relative flex items-center justify-between gap-2">
          {/* Left: Fire animation (2x larger) with white background blended out */}
          <div className="pointer-events-none -my-10 -ml-6 flex h-52 w-52 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white sm:h-60 sm:w-60">
            <video
              src="/animations/streak-fire.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-contain mix-blend-multiply"
            />
          </div>

          {/* Right: Daily Streak, 1 day strong, XP */}
          <div className="flex flex-1 flex-col items-end text-right">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700">
              <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              Daily Streak
            </span>
            <div className="mt-2 flex items-baseline justify-end gap-1.5">
              <span className="font-editorial text-4xl font-extrabold text-zinc-950">
                {progress.streak}
              </span>
              <span className="text-sm font-semibold text-zinc-600">
                {progress.streak === 1 ? "day strong" : "days strong"}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-zinc-500">
              {userName} · Lvl {levelInfo.level} {levelInfo.title}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center justify-end gap-2">
              <span className="whitespace-nowrap text-[11px] font-medium text-zinc-500">
                Today: {progress.dailyXpEarned}/{progress.dailyGoalXp} XP
              </span>
              <div className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-zinc-900 px-3.5 py-1 text-xs font-bold text-white">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>{progress.xp} XP</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Continue Reading / Recommended for You Section */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white">
            {hasStartedBooks ? "Continue Reading" : "Recommended for You"}
          </h2>
          <button
            type="button"
            onClick={onGoExplore}
            className="text-xs font-semibold text-violet-300 hover:text-violet-200"
          >
            Explore all →
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {continueReadingBooks.map((book) => {
            const total = book.discussions.length;
            const done = book.discussions.filter((d) =>
              progress.completedDiscussionIds.includes(d.id)
            ).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <div
                key={book.id}
                onClick={() => onSelectBook(book)}
                className="glass-surface group cursor-pointer rounded-[22px] p-2.5 transition hover:border-white/25"
              >
                <BookCover
                  title={book.title}
                  author={book.author}
                  category={book.category}
                  palette={book.coverPalette}
                />
                <div className="px-1 pt-2.5 pb-1">
                  <div className="flex items-center justify-between text-[10px] font-semibold text-[#A49FB2]">
                    <span>
                      {done}/{total} done
                    </span>
                    <span>{pct}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-emerald-400 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* GitHub-Style Activity Calendar Banner */}
      <section className="glass-surface rounded-[26px] p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-white">Reading Activity</h2>
            <p className="text-[11px] text-[#A49FB2]">
              Last 14 weeks of daily insights
            </p>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-[#A49FB2]">
            <span>Less</span>
            {HEATMAP_COLORS.map((cls, i) => (
              <span key={i} className={`h-2.5 w-2.5 rounded-[3px] ${cls}`} />
            ))}
            <span>More</span>
          </div>
        </div>

        <div className="mt-3.5 flex gap-1.5">
          <div className="flex flex-col justify-between py-0.5 text-[9px] font-semibold text-[#A49FB2]">
            {["S", "M", "T", "W", "T", "F", "S"].map((day, idx) => (
              <span key={idx} className="leading-none">
                {day}
              </span>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-14 gap-1.5">
            {heatmap.map((week, wIdx) => (
              <div key={wIdx} className="flex flex-col gap-1.5">
                {week.map((level, dIdx) => {
                  const totalDays = heatmap.length * 7;
                  const cellIndex = wIdx * 7 + dIdx;
                  const daysAgo = totalDays - 1 - cellIndex;
                  const cellDate = new Date();
                  cellDate.setDate(cellDate.getDate() - daysAgo);
                  const dateLabel = cellDate.toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  });
                  return (
                    <div
                      key={`${wIdx}-${dIdx}`}
                      title={`${dateLabel} · Activity level ${level}`}
                      className={`aspect-square w-full rounded-[4px] ${HEATMAP_COLORS[level]}`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Your Friends Also Read... */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-violet-300" />
          <h2 className="text-base font-bold text-white">
            Your friends also read...
          </h2>
        </div>

        <div className="space-y-2.5">
          {friendsReading.map((item) => (
            <button
              key={item.friendName}
              type="button"
              onClick={() => item.book && onSelectBook(item.book)}
              className="glass-surface flex w-full items-center justify-between gap-3 rounded-2xl p-3 text-left transition hover:border-white/25"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.avatarBg} text-xs font-extrabold text-[#0E0B14]`}
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">
                    {item.friendName}
                  </p>
                  <p className="text-[11px] text-[#A49FB2]">{item.note}</p>
                </div>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Timeline Posts & Reels (from + button) */}
      {(posts.length > 0 || reels.length > 0) && (
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-amber-300" />
            <h2 className="text-base font-bold text-white">Timeline</h2>
          </div>

          <div className="space-y-3">
            {reels.map((reel) => (
              <ReelCard
                key={reel.id}
                reel={reel}
                onLikeReel={onLikeReel ?? (() => {})}
              />
            ))}
            {posts.map((post) => {
              const formatPostTime = (raw: string) => {
                const d = new Date(raw);
                if (Number.isNaN(d.getTime())) return raw;
                const diffMs = Date.now() - d.getTime();
                const diffHrs = Math.floor(diffMs / 3600000);
                if (diffHrs < 1) return "Just now";
                if (diffHrs < 24) return `${diffHrs}h ago`;
                const diffDays = Math.floor(diffHrs / 24);
                if (diffDays === 1) return "Yesterday";
                if (diffDays < 7) {
                  return d.toLocaleDateString("en-US", { weekday: "long" });
                }
                return d.toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                });
              };
              return (
              <div
                key={post.id}
                onPointerDown={(e) => {
                  const target = e.currentTarget;
                  const timer = window.setTimeout(() => {
                    onSelectUser?.(post.authorName, false);
                  }, 450);
                  target.dataset.holdTimer = String(timer);
                }}
                onPointerUp={(e) => {
                  const t = e.currentTarget.dataset.holdTimer;
                  if (t) window.clearTimeout(Number(t));
                }}
                onPointerLeave={(e) => {
                  const t = e.currentTarget.dataset.holdTimer;
                  if (t) window.clearTimeout(Number(t));
                }}
                className="glass-surface rounded-2xl p-4 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <UserIdentity
                    username={post.authorName}
                    onSelectUser={(uname) => onSelectUser?.(uname, true)}
                  />
                  <span className="text-[10px] text-[#A49FB2]">
                    {formatPostTime(post.createdAt)}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#E3DFF0]">
                  {post.content}
                </p>
                {post.bookTitle && (
                  <span className="inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-violet-300">
                    {post.bookTitle}
                  </span>
                )}
              </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
