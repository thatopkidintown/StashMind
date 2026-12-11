"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";
import { motion } from "framer-motion";
import type { BookData, DiscussionData, FlashcardData } from "@/lib/types";

interface StashedEntry {
  card: FlashcardData;
  discussion: DiscussionData;
  book: BookData;
}

interface MyStashViewProps {
  books: BookData[];
  stashedCardIds: string[];
  onToggleStash: (cardId: string) => void;
  onOpenDiscussion: (book: BookData, discussion: DiscussionData) => void;
  onBrowseLibrary: () => void;
}

export function MyStashView({
  books,
  stashedCardIds,
  onToggleStash,
  onOpenDiscussion,
  onBrowseLibrary,
}: MyStashViewProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const entries: StashedEntry[] = useMemo(() => {
    const list: StashedEntry[] = [];
    for (const book of books) {
      for (const discussion of book.discussions) {
        for (const card of discussion.cards) {
          if (stashedCardIds.includes(card.id)) {
            list.push({ card, discussion, book });
          }
        }
      }
    }
    return list;
  }, [books, stashedCardIds]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(({ book }) =>
      book.title.toLowerCase().includes(q)
    );
  }, [entries, searchQuery]);

  if (entries.length === 0) {
    return (
      <div className="glass-surface mx-auto mt-6 max-w-xl rounded-[28px] p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-400/20 text-violet-300">
          <Bookmark className="h-6 w-6" />
        </div>
        <h2 className="font-editorial mt-4 text-2xl font-bold text-white">
          Your Idea Stash is Empty
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#A49FB2]">
          While reading any Discussion deck, tap{" "}
          <span className="font-semibold text-white">Save Idea</span> on cards
          you want to revisit and put into practice.
        </p>
        <button
          type="button"
          onClick={onBrowseLibrary}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#0E0B14] transition hover:bg-white/90"
        >
          <BookOpen className="h-4 w-4" />
          Explore Book Library
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 pt-1">
      {/* Header + Search Button on the side */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-editorial text-3xl font-bold tracking-tight text-white">
            My Stash
          </h1>
          <p className="mt-0.5 text-xs font-medium text-[#A49FB2]">
            {entries.length} saved {entries.length === 1 ? "insight" : "insights"}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowSearch((s) => !s)}
          aria-label="Search stashes by book name"
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition ${
            showSearch
              ? "border-white bg-white text-[#0E0B14]"
              : "border-white/10 bg-white/10 text-white hover:bg-white/15"
          }`}
        >
          <Search className="h-5 w-5" />
        </button>
      </div>

      {/* Book-name Search Input */}
      {showSearch && (
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A49FB2]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search stashes by book name..."
            autoFocus
            className="w-full rounded-full border border-white/15 bg-white/10 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-[#A49FB2] focus:border-violet-400 focus:outline-none"
          />
        </div>
      )}

      {/* Compact Stash Banners */}
      {filteredEntries.length === 0 ? (
        <div className="glass-surface rounded-2xl p-6 text-center">
          <p className="text-sm font-bold text-white">
            No stashes found for &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-1 text-xs text-[#A49FB2]">
            Try searching another book title.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {filteredEntries.map(({ card, discussion, book }) => (
            <motion.article
              key={card.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-surface group flex items-center justify-between gap-3 rounded-2xl p-3.5 transition hover:border-white/25"
            >
              <button
                type="button"
                onClick={() => onOpenDiscussion(book, discussion)}
                className="min-w-0 flex-1 text-left"
              >
                <div className="flex items-center gap-1.5 text-[10px] font-bold">
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-white">
                    {book.title}
                  </span>
                  <span className="text-[#A49FB2]">· Disc. {discussion.order}</span>
                </div>

                <h3 className="mt-1.5 truncate text-sm font-bold text-white">
                  {card.headline}
                </h3>

                <p className="mt-1 flex items-center gap-1.5 truncate text-[11px] text-emerald-300/90">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span className="truncate">{card.takeaway}</span>
                </p>
              </button>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onOpenDiscussion(book, discussion)}
                  aria-label="Open discussion"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition group-hover:bg-white group-hover:text-[#0E0B14]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onToggleStash(card.id)}
                  title="Remove from Stash"
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#A49FB2] transition hover:bg-red-400/15 hover:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}
