"use client";

import React, { useEffect, useState } from "react";
import { ArrowLeft, Flame, Medal, UserCheck, UserPlus } from "lucide-react";
import { motion } from "framer-motion";
import type { UserProgressState } from "@/lib/types";
import { LEAGUES, getLeagueForXp } from "@/lib/leagues";

interface LeagueReader {
  id: string;
  name: string;
  avatarUrl?: string | null;
  xp: number;
  booksRead: number;
  streak: number;
  isYou?: boolean;
}

interface PublicProfile {
  username: string;
  avatarUrl: string | null;
  coverUrl: string | null;
  xp: number;
  streak: number;
  followersCount: number;
  followingCount: number;
  isFollowing: boolean;
  roleBadge: string;
}

interface LeaderboardViewProps {
  userName: string;
  progress: UserProgressState;
}

export function LeaderboardView({ userName, progress }: LeaderboardViewProps) {
  const [readers, setReaders] = useState<LeagueReader[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProfile, setSelectedProfile] = useState<PublicProfile | null>(
    null
  );
  const currentLeague = getLeagueForXp(progress.xp);
  const activeIdx = LEAGUES.findIndex((l) => l.id === currentLeague.id);

  useEffect(() => {
    fetch("/api/leaderboards")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.readers)) {
          setReaders(data.readers);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const openUserProfile = async (targetName: string) => {
    try {
      const res = await fetch(
        `/api/profile?username=${encodeURIComponent(targetName)}`
      );
      if (res.ok) {
        const data = (await res.json()) as PublicProfile;
        setSelectedProfile(data);
      }
    } catch {
      // ignore
    }
  };

  if (selectedProfile) {
    const pLeague = getLeagueForXp(selectedProfile.xp);
    const isSelf =
      selectedProfile.username.toLowerCase() === userName.trim().toLowerCase();
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelectedProfile(null)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A49FB2] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Leaderboard
        </button>

        <div className="glass-surface overflow-hidden rounded-[26px]">
          <div className="relative h-28 w-full bg-gradient-to-r from-violet-600/50 via-indigo-500/40 to-amber-500/30">
            {selectedProfile.coverUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={selectedProfile.coverUrl}
                alt="Cover"
                className="h-full w-full object-cover"
              />
            )}
          </div>
          <div className="px-4 pb-5">
            <div className="-mt-10 flex items-end justify-between">
              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-[#0E0B14] bg-zinc-700 text-xl font-bold text-white">
                {selectedProfile.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={selectedProfile.avatarUrl}
                    alt={selectedProfile.username}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  selectedProfile.username.slice(0, 2).toUpperCase()
                )}
              </div>
              {!isSelf && (
                <button
                  type="button"
                  onClick={async () => {
                    const res = await fetch("/api/profile", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        targetUsername: selectedProfile.username,
                      }),
                    });
                    if (res.ok) {
                      const data = await res.json();
                      setSelectedProfile((prev) =>
                        prev
                          ? {
                              ...prev,
                              isFollowing: data.isFollowing,
                              followersCount: data.followersCount,
                            }
                          : null
                      );
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                    selectedProfile.isFollowing
                      ? "border border-white/20 bg-white/10 text-white"
                      : "bg-white text-[#0E0B14] hover:bg-white/90"
                  }`}
                >
                  {selectedProfile.isFollowing ? (
                    <>
                      <UserCheck className="h-3.5 w-3.5" />
                      Following
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-3.5 w-3.5" />
                      Follow
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="mt-3 flex items-center gap-1.5">
              <h2 className="font-editorial text-xl font-bold text-white">
                {selectedProfile.username}
              </h2>
              <span className="rgb-text-cycle inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-black tracking-wider">
                {selectedProfile.roleBadge}
              </span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={pLeague.gemUrl}
                alt={pLeague.name}
                className="h-5 w-5 object-contain"
              />
            </div>

            <div className="mt-3 flex items-center gap-4 text-xs text-[#A49FB2]">
              <span>
                <strong className="text-white">
                  {selectedProfile.followersCount}
                </strong>{" "}
                Followers
              </span>
              <span>
                <strong className="text-white">
                  {selectedProfile.followingCount}
                </strong>{" "}
                Following
              </span>
              <span>
                <strong className="text-amber-300">
                  {selectedProfile.xp} XP
                </strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const displayReaders =
    readers.length > 0
      ? readers
      : [
          {
            id: "you",
            name: userName,
            xp: progress.xp,
            booksRead: progress.completedBookIds.length,
            streak: progress.streak,
            isYou: true,
          },
        ];

  return (
    <div className="space-y-4">
      <div className="glass-surface overflow-hidden rounded-[24px] p-4">
        <div className="flex items-center justify-around gap-3">
          {LEAGUES.map((league, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <motion.div
                key={league.id}
                initial={{ opacity: 0.4, scale: 0.85, x: -24 }}
                animate={{
                  opacity: isCurrent ? 1 : 0.45,
                  scale: isCurrent ? 1.25 : 0.9,
                  x: 0,
                }}
                transition={{
                  duration: 1.4,
                  delay: idx * 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`flex items-center justify-center rounded-2xl p-2 ${
                  isCurrent
                    ? "bg-white/10 ring-2 ring-amber-400/70 shadow-lg"
                    : ""
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={league.gemUrl}
                  alt=""
                  className="h-12 w-12 object-contain"
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="glass-surface divide-y divide-white/10 overflow-hidden rounded-[24px]">
        {loading && displayReaders.length === 0 ? (
          <div className="p-6 text-center text-xs text-[#A49FB2]">
            Loading leaderboard...
          </div>
        ) : (
          displayReaders.map((reader, idx) => {
            const rank = idx + 1;
            const league = getLeagueForXp(reader.xp);
            return (
              <button
                key={reader.id}
                type="button"
                onClick={() => openUserProfile(reader.name)}
                className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-white/5 ${
                  reader.isYou ? "bg-violet-500/15" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center text-xs font-extrabold text-[#A49FB2]">
                    {rank <= 3 ? (
                      <Medal
                        className={`h-4 w-4 ${
                          rank === 1
                            ? "text-amber-400"
                            : rank === 2
                              ? "text-slate-300"
                              : "text-orange-400"
                        }`}
                      />
                    ) : (
                      rank
                    )}
                  </div>
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-700 text-[10px] font-bold text-white">
                    {reader.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={reader.avatarUrl}
                        alt={reader.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      reader.name.slice(0, 2).toUpperCase()
                    )}
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={league.gemUrl}
                    alt={league.name}
                    className="h-6 w-6 shrink-0 object-contain"
                  />
                  <div>
                    <p className="text-sm font-bold text-white">
                      {reader.name}
                      {reader.isYou && (
                        <span className="ml-1.5 text-[10px] font-semibold text-violet-300">
                          (You)
                        </span>
                      )}
                    </p>
                    <p className="flex items-center gap-2 text-[11px] text-[#A49FB2]">
                      <span className="inline-flex items-center gap-0.5">
                        <Flame className="h-3 w-3 text-amber-400" />
                        {reader.streak}d
                      </span>
                      <span>· {reader.booksRead} books</span>
                    </p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-amber-300">
                  {reader.xp} XP
                </span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
