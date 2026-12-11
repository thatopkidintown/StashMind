"use client";

import { useState } from "react";
import { Film, Play, Plus } from "lucide-react";
import type { VideoReelItem } from "./ReelUploadModal";
import { ReelCard } from "./ReelCard";

interface ReelFeedProps {
  reels: VideoReelItem[];
  onOpenUpload: () => void;
  onLikeReel: (id: string) => void;
  heading?: string;
  subtitle?: string;
  fullScreenMode?: boolean;
}

export function ReelFeed({
  reels,
  onOpenUpload,
  onLikeReel,
  heading = "Book Reels",
  subtitle = "Short-form video insights from the community",
  fullScreenMode = false,
}: ReelFeedProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (fullScreenMode) {
    if (reels.length === 0) {
      return (
        <div className="flex h-[calc(100vh-160px)] flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-800 bg-zinc-950/60 px-4 text-center">
          <Play className="mb-2 h-8 w-8 text-zinc-500" />
          <p className="text-sm font-medium text-zinc-300">No reels yet</p>
          <p className="mt-1 text-xs text-zinc-500">
            Tap the + button below to upload a Book Reel.
          </p>
        </div>
      );
    }

    return (
      <div
        onScroll={(e) => {
          const el = e.currentTarget;
          if (el.clientHeight > 0) {
            const idx = Math.round(el.scrollTop / el.clientHeight);
            if (idx !== activeIndex) setActiveIndex(idx);
          }
        }}
        className="h-[calc(100vh-160px)] min-h-[480px] snap-y snap-mandatory overflow-y-auto rounded-3xl"
      >
        {reels.map((reel, idx) => (
          <ReelCard
            key={reel.id}
            reel={reel}
            onLikeReel={onLikeReel}
            variant="fullscreen"
            isActive={idx === activeIndex}
          />
        ))}
      </div>
    );
  }

  return (
    <section className="rounded-3xl border border-zinc-800/80 bg-zinc-900/50 p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 text-white">
            <Film className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-zinc-100">{heading}</h2>
            <p className="text-xs text-zinc-400">{subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenUpload}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 px-3.5 py-2 text-xs font-semibold text-white shadow-md transition hover:opacity-95"
        >
          <Plus className="h-4 w-4" />
          Upload Reel
        </button>
      </div>

      {reels.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 bg-zinc-950/60 px-4 py-10 text-center">
          <Play className="mb-2 h-8 w-8 text-zinc-500" />
          <p className="text-sm font-medium text-zinc-300">
            No reels uploaded yet
          </p>
          <p className="mt-1 max-w-sm text-xs text-zinc-500">
            Be the first to share a 30-second book takeaway! You&apos;ll earn +25
            Tokens and unlock your first Book Badge.
          </p>
          <button
            type="button"
            onClick={onOpenUpload}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-100 hover:bg-zinc-700"
          >
            <Plus className="h-3.5 w-3.5" />
            Upload First Reel
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {reels.map((reel) => (
            <ReelCard key={reel.id} reel={reel} onLikeReel={onLikeReel} />
          ))}
        </div>
      )}
    </section>
  );
}
