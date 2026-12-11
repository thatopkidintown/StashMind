"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Heart,
  MessageCircle,
  Play,
  Repeat2,
  Send,
  X,
} from "lucide-react";
import type { VideoReelItem } from "./ReelUploadModal";

interface ReelCardProps {
  reel: VideoReelItem;
  onLikeReel: (id: string) => void;
  variant?: "timeline" | "fullscreen";
  isActive?: boolean;
}

export function ReelCard({
  reel,
  onLikeReel,
  variant = "timeline",
  isActive = true,
}: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [liked, setLiked] = useState(false);
  const [reposted, setReposted] = useState(false);
  const [repostCount, setRepostCount] = useState(0);
  const [comments, setComments] = useState<string[]>([]);
  const [commentInput, setCommentInput] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (variant !== "fullscreen") return;
    const video = videoRef.current;
    if (!video) return;
    if (isActive) {
      void video.play().catch(() => {});
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isActive, variant]);

  const handleLike = () => {
    if (liked) return;
    setLiked(true);
    onLikeReel(reel.id);
  };

  const handleRepost = () => {
    if (reposted) return;
    setReposted(true);
    setRepostCount((c) => c + 1);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    setComments((prev) => [...prev, commentInput.trim()]);
    setCommentInput("");
  };

  if (variant === "fullscreen") {
    return (
      <article className="relative h-full w-full snap-start snap-always overflow-hidden rounded-3xl bg-black">
        <video
          ref={videoRef}
          src={reel.videoUrl}
          playsInline
          loop
          preload="metadata"
          onPlay={() => setIsPaused(false)}
          onPause={() => setIsPaused(true)}
          onClick={() => {
            const v = videoRef.current;
            if (!v) return;
            if (v.paused) {
              void v.play().catch(() => {});
            } else {
              v.pause();
            }
          }}
          className="h-full w-full cursor-pointer bg-black object-contain"
        />

        {isPaused && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/65 text-white">
              <Play className="ml-1 h-8 w-8 fill-white" />
            </div>
          </div>
        )}

        {/* Vertical Like, Comment, Repost buttons on the RIGHT side */}
        <div className="absolute right-3 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-4">
          <button
            type="button"
            onClick={handleLike}
            className="flex flex-col items-center gap-1 text-white"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md ${
                liked ? "bg-rose-500/30 text-rose-400" : "bg-black/50"
              }`}
            >
              <Heart
                className={`h-5 w-5 ${
                  liked ? "fill-rose-400 text-rose-400" : ""
                }`}
              />
            </span>
            <span className="text-[11px] font-bold">{reel.likes}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className="flex flex-col items-center gap-1 text-white"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md">
              <MessageCircle className="h-5 w-5" />
            </span>
            <span className="text-[11px] font-bold">{comments.length}</span>
          </button>

          <button
            type="button"
            onClick={handleRepost}
            className="flex flex-col items-center gap-1 text-white"
          >
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md ${
                reposted ? "bg-emerald-500/30 text-emerald-400" : "bg-black/50"
              }`}
            >
              <Repeat2 className="h-5 w-5" />
            </span>
            <span className="text-[11px] font-bold">{repostCount}</span>
          </button>
        </div>

        {/* Bottom-left: uploader username & post description */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pr-16">
          <p className="text-sm font-bold text-white">@{reel.authorName}</p>
          <p className="mt-0.5 text-xs font-semibold text-zinc-100">
            {reel.title}
          </p>
          {reel.caption && (
            <p className="mt-0.5 line-clamp-2 text-xs text-zinc-300">
              {reel.caption}
            </p>
          )}
        </div>
      </article>
    );
  }

  return (
    <>
      {/* Home / Timeline Card (horizontal action bar at bottom) */}
      <article className="glass-surface overflow-hidden rounded-2xl border border-white/10">
        {/* Poster name above the reel */}
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-amber-500 text-xs font-extrabold text-white">
              {reel.authorName.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="text-xs font-bold text-white">@{reel.authorName}</p>
              <p className="inline-flex items-center gap-1 text-[11px] text-amber-300">
                <BookOpen className="h-3 w-3" />
                {reel.bookTitle}
              </p>
            </div>
          </div>
        </div>

        {/* Video in natural orientation (click video area to maximize) */}
        <div
          onClick={() => setIsOpen(true)}
          className="relative w-full cursor-pointer bg-black"
        >
          <video
            src={reel.videoUrl}
            controls
            playsInline
            preload="metadata"
            className="mx-auto max-h-[520px] w-full bg-black object-contain"
          />
        </div>

        {/* Title & Caption */}
        <div className="px-4 pt-3">
          <h3 className="text-sm font-bold text-white">{reel.title}</h3>
          {reel.caption && (
            <p className="mt-1 text-xs text-zinc-300">{reel.caption}</p>
          )}
        </div>

        {/* Horizontal Like, Comment, Repost bar at bottom */}
        <div className="mt-3 flex items-center justify-around border-t border-white/10 px-2 py-2.5 text-xs">
          <button
            type="button"
            onClick={handleLike}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition ${
              liked
                ? "bg-rose-500/20 text-rose-400"
                : "text-zinc-300 hover:bg-white/10"
            }`}
          >
            <Heart
              className={`h-4 w-4 ${liked ? "fill-rose-400 text-rose-400" : ""}`}
            />
            <span>{reel.likes}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowComments((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold text-zinc-300 transition hover:bg-white/10"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{comments.length}</span>
          </button>

          <button
            type="button"
            onClick={handleRepost}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition ${
              reposted
                ? "bg-emerald-500/20 text-emerald-400"
                : "text-zinc-300 hover:bg-white/10"
            }`}
          >
            <Repeat2 className="h-4 w-4" />
            <span>{repostCount}</span>
          </button>
        </div>

        {showComments && (
          <div className="border-t border-white/10 bg-black/30 px-4 py-3 space-y-2">
            {comments.map((c, idx) => (
              <p key={idx} className="text-xs text-zinc-200">
                <span className="font-bold text-white">@You: </span>
                {c}
              </p>
            ))}
            <form onSubmit={handleAddComment} className="flex gap-2">
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-amber-500 p-1.5 text-zinc-950"
                aria-label="Send comment"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}
      </article>

      {/* Opened Full-Screen Instagram Reels-style Viewer (vertical buttons on left side) */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close reel viewer"
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="relative flex w-full max-w-md flex-col">
            {/* Poster name above the reel */}
            <div className="mb-3 flex items-center gap-2.5 px-1">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-amber-500 text-xs font-extrabold text-white">
                {reel.authorName.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  @{reel.authorName}
                </p>
                <p className="inline-flex items-center gap-1 text-xs text-amber-300">
                  <BookOpen className="h-3 w-3" />
                  {reel.bookTitle}
                </p>
              </div>
            </div>

            <div className="relative flex items-center justify-center overflow-hidden rounded-3xl bg-black">
              {/* Vertical Like, Comment, Repost buttons on the RIGHT side */}
              <div className="absolute right-3 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-4">
                <button
                  type="button"
                  onClick={handleLike}
                  className="flex flex-col items-center gap-1 text-white"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md ${
                      liked ? "bg-rose-500/30 text-rose-400" : "bg-black/50"
                    }`}
                  >
                    <Heart
                      className={`h-5 w-5 ${
                        liked ? "fill-rose-400 text-rose-400" : ""
                      }`}
                    />
                  </span>
                  <span className="text-[11px] font-bold">{reel.likes}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowComments((v) => !v)}
                  className="flex flex-col items-center gap-1 text-white"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-md">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-bold">
                    {comments.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleRepost}
                  className="flex flex-col items-center gap-1 text-white"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md ${
                      reposted
                        ? "bg-emerald-500/30 text-emerald-400"
                        : "bg-black/50"
                    }`}
                  >
                    <Repeat2 className="h-5 w-5" />
                  </span>
                  <span className="text-[11px] font-bold">{repostCount}</span>
                </button>
              </div>

              <video
                src={reel.videoUrl}
                controls
                autoPlay
                playsInline
                className="max-h-[75vh] w-full bg-black object-contain"
              />
            </div>

            <div className="mt-3 px-1">
              <h3 className="text-sm font-bold text-white">{reel.title}</h3>
              {reel.caption && (
                <p className="mt-1 text-xs text-zinc-300">{reel.caption}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
