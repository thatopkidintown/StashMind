"use client";

import React, { useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Camera,
  Check,
  Coins,
  LogOut,
  Mail,
  MessageSquare,
  Pencil,
  Repeat2,
  Settings,
  ShoppingBag,
  Trophy,
} from "lucide-react";
import { LeaderboardView } from "./LeaderboardView";
import { BookCover } from "./BookCover";
import { getReaderLevel } from "@/lib/gamification";
import { getLeagueForXp } from "@/lib/leagues";
import type { BookData, UserProgressState } from "@/lib/types";
import type { TimelinePost } from "./CreatePostModal";
import type { UserBadgeItem } from "./ReelUploadModal";
import { SHOP_CATALOG } from "@/lib/shop-catalog";

interface ProfileViewProps {
  userName: string;
  avatarUrl: string | null;
  coverUrl: string | null;
  onChangeName: (name: string) => void;
  onChangeAvatar: (dataUrl: string) => void;
  onChangeCover: (dataUrl: string) => void;
  progress: UserProgressState;
  posts: TimelinePost[];
  repostedBooks: BookData[];
  onSelectBook: (book: BookData) => void;
  tokens?: number;
  badges?: UserBadgeItem[];
  equippedItems?: Record<string, string>;
  onOpenShop?: () => void;
  onSignOut?: () => void;
}

export function ProfileView({
  userName,
  avatarUrl,
  coverUrl,
  onChangeName,
  onChangeAvatar,
  onChangeCover,
  progress,
  posts,
  repostedBooks,
  onSelectBook,
  tokens = 0,
  badges = [],
  equippedItems = {},
  onOpenShop,
  onSignOut,
}: ProfileViewProps) {
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(userName);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [profileTab, setProfileTab] = useState<"posts" | "reposts" | "settings">("posts");
  const [emailInput, setEmailInput] = useState("");
  const [emailStatus, setEmailStatus] = useState("");

  const avatarInputRef = useRef<HTMLInputElement | null>(null);
  const coverInputRef = useRef<HTMLInputElement | null>(null);

  const levelInfo = getReaderLevel(progress.xp);
  const handle = `@${userName.toLowerCase().replace(/[^a-z0-9]/g, "") || "reader"}`;

  const handleSave = () => {
    const trimmed = draftName.trim();
    if (trimmed) {
      onChangeName(trimmed);
    }
    setEditing(false);
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    cb: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        cb(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  if (showLeaderboard) {
    const equippedFrame = SHOP_CATALOG.find(
    (item) => item.id === equippedItems.frame
  );
  const equippedTitle = SHOP_CATALOG.find(
    (item) => item.id === equippedItems.title
  );
  const equippedAura = SHOP_CATALOG.find(
    (item) => item.id === equippedItems.aura
  );

  return (
      <div className="space-y-4 pt-2">
        <button
          type="button"
          onClick={() => setShowLeaderboard(false)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-white/15"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Profile
        </button>
        <LeaderboardView userName={userName} progress={progress} />
      </div>
    );
  }

  const equippedFrame = SHOP_CATALOG.find(
    (item) => item.id === equippedItems.frame
  );
  const equippedTitle = SHOP_CATALOG.find(
    (item) => item.id === equippedItems.title
  );
  const equippedAura = SHOP_CATALOG.find(
    (item) => item.id === equippedItems.aura
  );

  return (
    <div className="space-y-4 pt-1">
      {/* Hidden file inputs for Avatar and Cover */}
      <input
        ref={avatarInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFileChange(e, onChangeAvatar)}
      />
      <input
        ref={coverInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFileChange(e, onChangeCover)}
      />

      {/* Twitter-Style Profile Card */}
      <div className="glass-surface overflow-hidden rounded-[26px]">
        {/* Cover Banner with Upload Trigger */}
        <div
          className={`relative h-28 w-full bg-gradient-to-r ${
            equippedAura
              ? equippedAura.previewClass
              : "from-violet-600/50 via-indigo-500/40 to-amber-500/30"
          }`}
        >
          {coverUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverUrl}
              alt="Profile cover"
              className="h-full w-full object-cover"
            />
          )}
          <button
            type="button"
            onClick={() => coverInputRef.current?.click()}
            aria-label="Change cover image"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:bg-black/75"
          >
            <Camera className="h-4 w-4" />
          </button>
        </div>

        <div className="px-4 pb-5">
          {/* Overlapping Avatar (clickable to upload) + Edit Name */}
          <div className="-mt-10 flex items-end justify-between">
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              aria-label="Change profile picture"
              className={`group relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-[#0E0B14] bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-xl font-extrabold text-[#140F04] shadow-md ${
                equippedFrame ? equippedFrame.previewClass : ""
              }`}
            >
              {avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarUrl}
                  alt={userName}
                  className="h-full w-full object-cover"
                />
              ) : (
                userName.slice(0, 2).toUpperCase()
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-white opacity-0 transition group-hover:opacity-100">
                <Camera className="h-5 w-5" />
              </span>
            </button>

            {editing ? (
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  maxLength={24}
                  autoFocus
                  className="w-28 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSave}
                  className="rounded-full bg-white p-1.5 text-[#0E0B14]"
                >
                  <Check className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDraftName(userName);
                  setEditing(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-white/15"
              >
                <Pencil className="h-3 w-3" />
                Edit profile
              </button>
            )}
          </div>

          {/* Name & Handle */}
          <div className="mt-3">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-editorial text-xl font-bold text-white">
                {userName}
                <span className="rgb-text-cycle ml-1.5 inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-black tracking-wider align-middle">
                  {userName.trim().toLowerCase() === "airy" ? "DEV" : "ALPHA"}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getLeagueForXp(progress.xp).gemUrl}
                  alt={getLeagueForXp(progress.xp).name}
                  className="ml-1.5 inline-block h-5 w-5 object-contain align-middle"
                />
              </h1>
              {equippedTitle && (
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${equippedTitle.previewClass}`}
                >
                  {equippedTitle.badgeText}
                </span>
              )}
            </div>
            <p className="text-xs font-medium text-[#A49FB2]">
              {handle} · Lvl {levelInfo.level} {levelInfo.title}
            </p>
          </div>

          {/* Twitter-style Stats Row */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span>
              <strong className="font-extrabold text-white">128</strong>{" "}
              <span className="text-[#A49FB2]">Followers</span>
            </span>
            <span>
              <strong className="font-extrabold text-white">
                {progress.stashedCardIds.length}
              </strong>{" "}
              <span className="text-[#A49FB2]">Stashed</span>
            </span>
            <span>
              <strong className="font-extrabold text-white">
                {progress.completedBookIds.length}
              </strong>{" "}
              <span className="text-[#A49FB2]">Books Read</span>
            </span>
            <span className="font-bold text-amber-300">Obsidian League</span>
            <span>
              <strong className="font-extrabold text-amber-300">{tokens}</strong>{" "}
              <span className="text-[#A49FB2]">Tokens</span>
            </span>
          </div>

          {/* Creator Badges & Shop */}
          <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-bold text-white">
                  Book Creator Badges ({badges.length})
                </span>
              </div>
              {onOpenShop && (
                <button
                  type="button"
                  onClick={onOpenShop}
                  className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-[11px] font-bold text-amber-300 hover:bg-amber-500/30"
                >
                  <ShoppingBag className="h-3 w-3" />
                  Shop ({tokens} <Coins className="inline h-3 w-3" />)
                </button>
              )}
            </div>
            {badges.length === 0 ? (
              <p className="mt-2 text-xs text-[#A49FB2]">
                Upload short-form Book Reels on Home or Explore to earn Book
                Badges and Tokens!
              </p>
            ) : (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {badges.map((badge) => (
                  <span
                    key={badge.id}
                    title={badge.description}
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200"
                  >
                    <Award className="h-3 w-3 text-amber-400" />
                    {badge.title}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Clickable League Banner -> Opens Leaderboard Page */}
      <button
        type="button"
        onClick={() => setShowLeaderboard(true)}
        className="glass-surface league-glimmer group flex w-full items-center justify-between gap-3 rounded-2xl border border-amber-400/25 bg-gradient-to-r from-amber-400/15 via-violet-500/10 to-transparent p-4 text-left transition hover:border-amber-400/50"
      >
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={getLeagueForXp(progress.xp).gemUrl}
            alt={getLeagueForXp(progress.xp).name}
            className="h-11 w-11 shrink-0 object-contain"
          />
          <div>
            <p className="text-sm font-bold text-white">
              {getLeagueForXp(progress.xp).name} League
            </p>
            <p className="text-[11px] font-medium text-[#A49FB2]">
              {progress.xp} XP · Tap to view leaderboard & your rank
            </p>
          </div>
        </div>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-white group-hover:text-[#0E0B14]">
          <ArrowRight className="h-4 w-4" />
        </span>
      </button>

      {/* Instagram / Twitter Tabs: Posts, Reposts & Settings */}
      <div className="grid grid-cols-3 border-b border-white/10">
        <button
          type="button"
          onClick={() => setProfileTab("posts")}
          className={`flex items-center justify-center gap-1.5 py-3 text-xs font-bold transition ${
            profileTab === "posts"
              ? "border-b-2 border-white text-white"
              : "text-[#A49FB2] hover:text-white"
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Posts ({posts.length})
        </button>
        <button
          type="button"
          onClick={() => setProfileTab("reposts")}
          className={`flex items-center justify-center gap-1.5 py-3 text-xs font-bold transition ${
            profileTab === "reposts"
              ? "border-b-2 border-white text-white"
              : "text-[#A49FB2] hover:text-white"
          }`}
        >
          <Repeat2 className="h-3.5 w-3.5" />
          Reposts ({repostedBooks.length})
        </button>
        <button
          type="button"
          onClick={() => setProfileTab("settings")}
          className={`flex items-center justify-center gap-1.5 py-3 text-xs font-bold transition ${
            profileTab === "settings"
              ? "border-b-2 border-white text-white"
              : "text-[#A49FB2] hover:text-white"
          }`}
        >
          <Settings className="h-3.5 w-3.5" />
          Settings
        </button>
      </div>

      {/* Settings Tab */}
      {profileTab === "settings" && (
        <div className="space-y-4">
          <div className="glass-surface rounded-2xl p-4">
            <h3 className="flex items-center gap-2 text-sm font-bold text-white">
              <Mail className="h-4 w-4 text-violet-300" />
              Secure Account with Email
            </h3>
            <p className="mt-1 text-xs text-[#A49FB2]">
              Add an email address to secure your MinuteRead account.
            </p>
            <div className="mt-3 flex gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder:text-white/30 focus:border-violet-400/60 focus:outline-none"
              />
              <button
                type="button"
                onClick={async () => {
                  setEmailStatus("");
                  try {
                    const res = await fetch("/api/auth", {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        username: userName,
                        email: emailInput,
                      }),
                    });
                    const data = await res.json();
                    setEmailStatus(
                      res.ok
                        ? "Email saved!"
                        : data.error || "Failed to save email."
                    );
                  } catch {
                    setEmailStatus("Network error.");
                  }
                }}
                className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#0E0B14] transition hover:bg-white/90"
              >
                Save
              </button>
            </div>
            {emailStatus && (
              <p className="mt-2 text-xs font-medium text-emerald-300">
                {emailStatus}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={async () => {
              await fetch("/api/auth", { method: "DELETE" }).catch(() => {});
              localStorage.removeItem("stashmind_active_user");
              onSignOut?.();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-400/30 bg-red-500/10 py-3 text-xs font-bold text-red-300 transition hover:bg-red-500/20"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      )}

      {/* Posts Tab */}
      {profileTab === "posts" && (
        <div className="space-y-3">
          {posts.length === 0 ? (
            <div className="glass-surface rounded-2xl p-6 text-center">
              <MessageSquare className="mx-auto h-6 w-6 text-[#A49FB2]" />
              <p className="mt-2 text-sm font-bold text-white">No posts yet</p>
              <p className="mt-0.5 text-xs text-[#A49FB2]">
                Tap the + button below to share a thought or book takeaway.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
              {posts.map((post) => (
                <article key={post.id} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-xs font-extrabold text-[#140F04]">
                      {avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={avatarUrl}
                          alt={post.authorName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        post.authorName.slice(0, 2).toUpperCase()
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-xs">
                        <span className="font-bold text-white">
                          {post.authorName}
                        </span>
                        <span className="text-[#A49FB2]">{handle}</span>
                        <span className="text-[#A49FB2]">·</span>
                        <span className="text-[#A49FB2]">{post.createdAt}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#E3DFF0]">
                        {post.content}
                      </p>
                      {post.bookTitle && (
                        <span className="mt-2 inline-block rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-violet-300">
                          {post.bookTitle}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Reposts Tab (Instagram-style) */}
      {profileTab === "reposts" && (
        <div className="space-y-3">
          {repostedBooks.length === 0 ? (
            <div className="glass-surface rounded-2xl p-6 text-center">
              <Repeat2 className="mx-auto h-6 w-6 text-[#A49FB2]" />
              <p className="mt-2 text-sm font-bold text-white">
                No reposted books yet
              </p>
              <p className="mt-0.5 text-xs text-[#A49FB2]">
                Open any book and tap Repost to feature it here.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {repostedBooks.map((book) => (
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
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
