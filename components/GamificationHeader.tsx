"use client";

import React, { useEffect, useState } from "react";
import { Flame, Sparkles, Plus, ShoppingBag, Coins } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getReaderLevel } from "@/lib/gamification";
import type { UserProgressState, XpEvent } from "@/lib/types";

function getTimeGreeting(hour: number): string {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 22) return "Good evening";
  return "Good night";
}

interface GamificationHeaderProps {
  progress: UserProgressState;
  onOpenCreateModal: () => void;
  xpToast: XpEvent | null;
  tokens?: number;
  onOpenShop?: () => void;
}

export function GamificationHeader({
  progress,
  onOpenCreateModal,
  xpToast,
  tokens = 0,
  onOpenShop,
}: GamificationHeaderProps) {
  const [greeting, setGreeting] = useState("Welcome back");

  useEffect(() => {
    setGreeting(getTimeGreeting(new Date().getHours()));
  }, []);

  const levelInfo = getReaderLevel(progress.xp);
  const dailyPercent = Math.min(
    100,
    Math.round((progress.dailyXpEarned / Math.max(1, progress.dailyGoalXp)) * 100)
  );
  const ringRadius = 14;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (dailyPercent / 100) * ringCircumference;

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0E0B14]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        {/* Left: Avatar + Time Greeting + Reader Level */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-sm font-extrabold text-[#140F04] shadow-md">
            SM
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#A49FB2]">
              {greeting}
            </p>
            <p className="truncate text-sm font-bold text-white">
              Lvl {levelInfo.level}: {levelInfo.title}
            </p>
          </div>
        </div>

        {/* Right: Streak, XP, Daily Ring, Create */}
        <div className="relative flex items-center gap-2">
          <div
            title="Daily Learning Streak"
            className="flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-xs font-bold text-amber-300"
          >
            <Flame className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>{progress.streak}d</span>
          </div>

          <div
            title="Total XP"
            className="flex items-center gap-1 rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-xs font-bold text-white"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-300" />
            <span>{progress.xp} XP</span>
          </div>

          {onOpenShop && (
            <button
              type="button"
              onClick={onOpenShop}
              aria-label="Open Creator Shop"
              className="flex h-9 items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 text-xs font-bold text-amber-200 transition hover:bg-amber-500/25"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-amber-400" />
              <span>Shop</span>
              <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-400/20 px-1.5 py-0.5 text-[10px] text-amber-300">
                <Coins className="h-2.5 w-2.5" />
                {tokens}
              </span>
            </button>
          )}

          {/* Daily Goal Ring */}
          <div
            title={`Daily Goal: ${progress.dailyXpEarned} / ${progress.dailyGoalXp} XP`}
            className="relative flex h-9 w-9 items-center justify-center"
          >
            <svg className="h-9 w-9 -rotate-90" viewBox="0 0 36 36">
              <circle
                cx="18"
                cy="18"
                r={ringRadius}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="3"
              />
              <motion.circle
                cx="18"
                cy="18"
                r={ringRadius}
                fill="none"
                stroke={dailyPercent >= 100 ? "#34D399" : "#A78BFA"}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                animate={{ strokeDashoffset: ringOffset }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            </svg>
            <span className="absolute text-[9px] font-bold text-white">
              {dailyPercent}%
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenCreateModal}
            aria-label="Create or summarize book"
            className="hidden h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-xs font-bold text-[#0E0B14] shadow-sm transition hover:bg-white/90 sm:inline-flex"
          >
            <Plus className="h-3.5 w-3.5" />
            New Book
          </button>

          {/* Floating XP Toast */}
          <AnimatePresence>
            {xpToast && (
              <motion.div
                key={xpToast.id}
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.9 }}
                className="pointer-events-none absolute -bottom-10 right-0 z-50 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0E0B14] shadow-lg"
              >
                <Sparkles className="h-3 w-3 text-violet-600" />+
                {xpToast.amount} XP · {xpToast.label}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
