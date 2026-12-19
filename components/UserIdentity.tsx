"use client";

import React, { useEffect, useState } from "react";
import { getLeagueForXp } from "@/lib/leagues";

interface CachedProfile {
  username: string;
  avatarUrl: string | null;
  xp: number;
  roleBadge: string;
}

const profileCache = new Map<string, CachedProfile>();

interface UserIdentityProps {
  username: string;
  onSelectUser?: (username: string) => void;
  showAvatar?: boolean;
}

export function UserIdentity({
  username,
  onSelectUser,
  showAvatar = true,
}: UserIdentityProps) {
  const key = username.trim().toLowerCase();
  const [info, setInfo] = useState<CachedProfile | null>(
    () => profileCache.get(key) ?? null
  );

  useEffect(() => {
    if (!key) return;
    fetch(`/api/profile?username=${encodeURIComponent(key)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.username) {
          const entry: CachedProfile = {
            username: data.username,
            avatarUrl: data.avatarUrl ?? null,
            xp: typeof data.xp === "number" ? data.xp : 0,
            roleBadge: data.roleBadge || (key === "airy" ? "DEV" : "ALPHA"),
          };
          profileCache.set(key, entry);
          setInfo(entry);
        }
      })
      .catch(() => {});
  }, [key]);

  const roleBadge = info?.roleBadge ?? (key === "airy" ? "DEV" : "ALPHA");
  const league = getLeagueForXp(info?.xp ?? 0);

  return (
    <button
      type="button"
      onClick={() => onSelectUser?.(username)}
      className="inline-flex items-center gap-1.5 text-left transition hover:opacity-85"
    >
      {showAvatar && (
        <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-zinc-700 text-[10px] font-bold text-white">
          {info?.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={info.avatarUrl}
              alt={username}
              className="h-full w-full object-cover"
            />
          ) : (
            username.slice(0, 2).toUpperCase()
          )}
        </span>
      )}
      <span className="text-xs font-bold text-white">{username}</span>
      <span className="rgb-text-cycle inline-flex items-center rounded-full border border-white/15 bg-white/5 px-1.5 py-0.5 text-[9px] font-black tracking-wider">
        {roleBadge}
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={league.gemUrl}
        alt={league.name}
        className="h-4 w-4 shrink-0 object-contain"
      />
    </button>
  );
}
