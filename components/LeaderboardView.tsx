"use client";

import React, { useMemo } from "react";
import { ArrowUp, Crown, Flame, Medal, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import type { UserProgressState } from "@/lib/types";

interface LeagueReader {
  id: string;
  name: string;
  initials: string;
  xp: number;
  booksRead: number;
  streak: number;
  avatarBg: string;
  isYou?: boolean;
}

const LEAGUE_PEERS: Omit<LeagueReader, "isYou">[] = [
  {
    id: "peer-1",
    name: "Elena Vance",
    initials: "EV",
    xp: 480,
    booksRead: 4,
    streak: 14,
    avatarBg: "from-amber-300 to-orange-500",
  },
  {
    id: "peer-2",
    name: "Marcus Chen",
    initials: "MC",
    xp: 360,
    booksRead: 3,
    streak: 9,
    avatarBg: "from-emerald-300 to-teal-500",
  },
  {
    id: "peer-3",
    name: "Aria Patel",
    initials: "AP",
    xp: 270,
    booksRead: 2,
    streak: 7,
    avatarBg: "from-violet-300 to-indigo-500",
  },
  {
    id: "peer-4",
    name: "Liam Brooks",
    initials: "LB",
    xp: 190,
    booksRead: 2,
    streak: 5,
    avatarBg: "from-pink-300 to-rose-500",
  },
  {
    id: "peer-5",
    name: "Noah Kim",
    initials: "NK",
    xp: 120,
    booksRead: 1,
    streak: 4,
    avatarBg: "from-sky-300 to-blue-500",
  },
  {
    id: "peer-6",
    name: "Sofia Rossi",
    initials: "SR",
    xp: 70,
    booksRead: 1,
    streak: 2,
    avatarBg: "from-fuchsia-300 to-purple-500",
  },
  {
    id: "peer-7",
    name: "Lucas Meyer",
    initials: "LM",
    xp: 30,
    booksRead: 0,
    streak: 1,
    avatarBg: "from-slate-300 to-slate-500",
  },
];

interface LeaderboardViewProps {
  progress: UserProgressState;
}

export function LeaderboardView({ progress }: LeaderboardViewProps) {
  const rankedList = useMemo<LeagueReader[]>(() => {
    const you: LeagueReader = {
      id: "you",
      name: "You",
      initials: "SM",
      xp: progress.xp,
      booksRead: progress.completedBookIds.length,
      streak: progress.streak,
      avatarBg: "from-amber-300 via-amber-400 to-orange-500",
      isYou: true,
    };

    return [...LEAGUE_PEERS, you].sort((a, b) => b.xp - a.xp);
  }, [progress.completedBookIds.length, progress.streak, progress.xp]);

  const yourRank = rankedList.findIndex((r) => r.isYou) + 1;

  return (
    <div className="space-y-5">
      {/* League Header Card (Duolingo-inspired) */}
      <div className="glass-surface relative overflow-hidden rounded-[26px] p-5">
        <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-amber-400/15 blur-2xl" />

        <div className="relative flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500 text-[#140F04] shadow-md">
              <Trophy className="h-6 w-6" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                Weekly League
              </span>
              <h1 className="font-editorial text-xl font-bold text-white">
                Obsidian League
              </h1>
            </div>
          </div>

          <div className="text-right">
            <p className="text-[11px] font-medium text-[#A49FB2]">Your Rank</p>
            <p className="text-lg font-extrabold text-white">#{yourRank}</p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
            <ArrowUp className="h-3.5 w-3.5" />
            Top 3 advance to Emerald League
          </span>
          <span className="font-medium text-[#A49FB2]">3d left</span>
        </div>
      </div>

      {/* Ranked Readers List */}
      <div className="space-y-2">
        {rankedList.map((reader, idx) => {
          const rank = idx + 1;
          const isPromotionZone = rank <= 3;

          return (
            <motion.div
              key={reader.id}
              layout
              className={`flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-3 transition ${
                reader.isYou
                  ? "border-violet-400/60 bg-violet-500/15 shadow-sm"
                  : "border-white/10 bg-white/[0.04]"
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                {/* Rank / Medal */}
                <div className="flex w-7 shrink-0 items-center justify-center">
                  {rank === 1 ? (
                    <Crown className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ) : rank === 2 ? (
                    <Medal className="h-5 w-5 text-slate-200" />
                  ) : rank === 3 ? (
                    <Medal className="h-5 w-5 text-amber-600" />
                  ) : (
                    <span
                      className={`text-xs font-extrabold ${
                        isPromotionZone ? "text-emerald-300" : "text-[#A49FB2]"
                      }`}
                    >
                      {rank}
                    </span>
                  )}
                </div>

                {/* Avatar */}
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${reader.avatarBg} text-xs font-extrabold text-[#0E0B14]`}
                >
                  {reader.initials}
                </div>

                {/* Name + Books */}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="truncate text-sm font-bold text-white">
                      {reader.name}
                    </p>
                    {reader.isYou && (
                      <span className="rounded-full bg-white px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-[#0E0B14]">
                        You
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-[#A49FB2]">
                    {reader.booksRead}{" "}
                    {reader.booksRead === 1 ? "book" : "books"} ·{" "}
                    <span className="inline-flex items-center gap-0.5 text-amber-300">
                      <Flame className="inline h-3 w-3 fill-amber-400 text-amber-400" />
                      {reader.streak}d
                    </span>
                  </p>
                </div>
              </div>

              {/* XP */}
              <div className="shrink-0 text-right">
                <p className="text-sm font-extrabold text-white">
                  {reader.xp} XP
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
