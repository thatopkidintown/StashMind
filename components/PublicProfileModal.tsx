"use client";

import React, { useEffect, useState } from "react";
import { UserCheck, UserPlus, X } from "lucide-react";
import { getLeagueForXp } from "@/lib/leagues";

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

interface PublicProfileModalProps {
  targetUsername: string;
  currentUsername: string;
  fullPage?: boolean;
  onClose: () => void;
}

export function PublicProfileModal({
  targetUsername,
  currentUsername,
  fullPage = false,
  onClose,
}: PublicProfileModalProps) {
  const [profile, setProfile] = useState<PublicProfile | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/profile?username=${encodeURIComponent(targetUsername)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.username) {
          setProfile(data);
        } else {
          setProfile({
            username: targetUsername,
            avatarUrl: null,
            coverUrl: null,
            xp: 0,
            streak: 1,
            followersCount: 0,
            followingCount: 0,
            isFollowing: false,
            roleBadge:
              targetUsername.trim().toLowerCase() === "airy" ? "DEV" : "ALPHA",
          });
        }
      })
      .catch(() => {
        if (!active) return;
        setProfile({
          username: targetUsername,
          avatarUrl: null,
          coverUrl: null,
          xp: 0,
          streak: 1,
          followersCount: 0,
          followingCount: 0,
          isFollowing: false,
          roleBadge:
            targetUsername.trim().toLowerCase() === "airy" ? "DEV" : "ALPHA",
        });
      });
    return () => {
      active = false;
    };
  }, [targetUsername]);

  const league = getLeagueForXp(profile?.xp ?? 0);
  const isSelf =
    targetUsername.trim().toLowerCase() ===
    currentUsername.trim().toLowerCase();

  return (
    <div
      className={
        fullPage
          ? "fixed inset-0 z-50 overflow-y-auto bg-[#0E0B14]"
          : "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      }
    >
      <div
        className={
          fullPage
            ? "relative mx-auto min-h-screen w-full max-w-md bg-[#0E0B14]"
            : "glass-surface-elevated relative w-full max-w-md overflow-hidden rounded-[28px]"
        }
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
        >
          <X className="h-4 w-4" />
        </button>

        {!profile ? (
          <div className="p-8 text-center text-xs text-[#A49FB2]">
            Loading profile...
          </div>
        ) : (
          <>
            <div className="relative h-28 w-full bg-gradient-to-r from-violet-600/50 via-indigo-500/40 to-amber-500/30">
              {profile.coverUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={profile.coverUrl}
                  alt="Cover"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="px-5 pb-6">
              <div className="-mt-10 flex items-end justify-between">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-[#0E0B14] bg-zinc-700 text-xl font-bold text-white">
                  {profile.avatarUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={profile.avatarUrl}
                      alt={profile.username}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    profile.username.slice(0, 2).toUpperCase()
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
                          targetUsername: profile.username,
                        }),
                      });
                      if (res.ok) {
                        const data = await res.json();
                        setProfile((prev) =>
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
                      profile.isFollowing
                        ? "border border-white/20 bg-white/10 text-white"
                        : "bg-white text-[#0E0B14] hover:bg-white/90"
                    }`}
                  >
                    {profile.isFollowing ? (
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
                  {profile.username}
                </h2>
                <span className="rgb-text-cycle inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-black tracking-wider">
                  {profile.roleBadge}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={league.gemUrl}
                  alt={league.name}
                  className="h-5 w-5 object-contain"
                />
              </div>

              <div className="mt-3 flex items-center gap-4 text-xs text-[#A49FB2]">
                <span>
                  <strong className="text-white">
                    {profile.followersCount}
                  </strong>{" "}
                  Followers
                </span>
                <span>
                  <strong className="text-white">
                    {profile.followingCount}
                  </strong>{" "}
                  Following
                </span>
                <span>
                  <strong className="text-amber-300">{profile.xp} XP</strong>
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
