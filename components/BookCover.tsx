"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { getBookCoverUrl } from "@/lib/cover-map";

const PALETTE_STYLES: Record<
  string,
  {
    bg: string;
    blob1: string;
    blob2: string;
    pillBg: string;
    text: string;
    subtext: string;
  }
> = {
  amber: {
    bg: "from-[#FFF3B0] via-[#FCD34D] to-[#F59E0B]",
    blob1: "bg-amber-200/70",
    blob2: "bg-orange-400/50",
    pillBg: "bg-[#1A1405]/80 text-white",
    text: "text-[#140F04]",
    subtext: "text-[#42320B]",
  },
  emerald: {
    bg: "from-[#D1FAE5] via-[#99F6E4] to-[#2DD4BF]",
    blob1: "bg-teal-100/80",
    blob2: "bg-emerald-400/45",
    pillBg: "bg-[#08241E]/80 text-white",
    text: "text-[#061E19]",
    subtext: "text-[#134E42]",
  },
  indigo: {
    bg: "from-[#E0E7FF] via-[#A5B4FC] to-[#8B5CF6]",
    blob1: "bg-indigo-200/80",
    blob2: "bg-violet-500/50",
    pillBg: "bg-[#150E2E]/80 text-white",
    text: "text-[#100A24]",
    subtext: "text-[#2E2060]",
  },
  terracotta: {
    bg: "from-[#FCE7F3] via-[#F9A8D4] to-[#F472B6]",
    blob1: "bg-pink-100/80",
    blob2: "bg-rose-400/45",
    pillBg: "bg-[#2A0B1B]/80 text-white",
    text: "text-[#1F0814]",
    subtext: "text-[#5C1A3B]",
  },
  slate: {
    bg: "from-[#E0E7FF] via-[#C4B5FD] to-[#A78BFA]",
    blob1: "bg-violet-100/75",
    blob2: "bg-purple-400/50",
    pillBg: "bg-[#17112B]/80 text-white",
    text: "text-[#120D22]",
    subtext: "text-[#352862]",
  },
};

interface BookCoverProps {
  title: string;
  author: string;
  category: string;
  palette?: string;
  compact?: boolean;
  showArrow?: boolean;
}

export function BookCover({
  title,
  author,
  category,
  palette = "indigo",
  compact = false,
  showArrow = true,
}: BookCoverProps) {
  const style = PALETTE_STYLES[palette] ?? PALETTE_STYLES.indigo;
  const coverUrl = getBookCoverUrl(title);

  if (coverUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-[22px] bg-zinc-900 select-none ${
          compact ? "h-24 w-20 shrink-0" : "h-44 w-full"
        } shadow-md`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverUrl}
          alt={title}
          className="h-full w-full object-cover"
          loading="lazy"
        />
        {!compact && showArrow && (
          <span className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[22px] bg-gradient-to-br ${style.bg} select-none ${
        compact ? "h-24 w-20 shrink-0 p-2.5" : "h-44 w-full p-4"
      } flex flex-col justify-between shadow-md`}
    >
      {/* Organic 3D-like fluid blobs matching reference */}
      <div
        className={`pointer-events-none absolute -right-5 -bottom-6 rounded-full blur-[2px] ${style.blob1} ${
          compact ? "h-14 w-14" : "h-28 w-28"
        }`}
      />
      <div
        className={`pointer-events-none absolute right-5 top-5 rounded-full blur-[1px] ${style.blob2} ${
          compact ? "h-10 w-10" : "h-20 w-20"
        }`}
      />

      {/* Top row: Arrow button in top-right */}
      <div className="relative z-10 flex items-start justify-between gap-2">
        {compact ? (
          <span
            className={`inline-flex rounded-full px-2 py-0.5 text-[8px] font-bold uppercase tracking-wide ${style.pillBg}`}
          >
            {category}
          </span>
        ) : (
          <span />
        )}
        {!compact && showArrow && (
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0E0B14] shadow-sm transition-transform group-hover:scale-105">
            <ArrowUpRight className="h-4 w-4 stroke-[2.25]" />
          </span>
        )}
      </div>

      {/* Bottom: Category pill + Title */}
      <div className="relative z-10">
        {!compact && (
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide ${style.pillBg}`}
          >
            {category}
          </span>
        )}
        <h3
          className={`font-editorial font-bold leading-tight ${style.text} ${
            compact ? "text-xs line-clamp-3" : "mt-1.5 text-lg line-clamp-2"
          }`}
        >
          {title}
        </h3>
        {!compact && (
          <p className={`mt-0.5 text-[11px] font-semibold ${style.subtext} truncate`}>
            {author}
          </p>
        )}
      </div>
    </div>
  );
}
