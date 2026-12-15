"use client";

import React, { useMemo, useState } from "react";
import { CheckCircle2, Clock, Layers, Search } from "lucide-react";
import { motion } from "framer-motion";
import { BookCover } from "./BookCover";
import { ReelFeed } from "./ReelFeed";
import type { VideoReelItem } from "./ReelUploadModal";
import type { BookData } from "@/lib/types";

const FILTER_CATEGORIES = [
  "All",
  "Productivity",
  "Psychology",
  "Business",
  "Philosophy",
];

interface BookLibraryProps {
  books: BookData[];
  completedDiscussionIds: string[];
  completedBookIds: string[];
  onSelectBook: (book: BookData) => void;
  reels?: VideoReelItem[];
  onOpenReelUpload?: () => void;
  onLikeReel?: (id: string) => void;
}

export function BookLibrary({
  books,
  completedDiscussionIds,
  completedBookIds,
  onSelectBook,
  reels = [],
  onOpenReelUpload,
  onLikeReel,
}: BookLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const filteredBooks = useMemo(() => {
    const normalize = (s: string) =>
      s
        .toLowerCase()
        .replace(/['’`":;,.!?()-]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    const q = normalize(searchQuery);
    return books.filter((book) => {
      const matchesCat =
        q.length > 0 ||
        selectedCategory === "All" ||
        book.category === selectedCategory;
      const matchesQuery =
        !q ||
        normalize(book.title).includes(q) ||
        normalize(book.author).includes(q) ||
        normalize(book.description).includes(q);
      return matchesCat && matchesQuery;
    });
  }, [books, searchQuery, selectedCategory]);

  return (
    <div className="space-y-5">
      {/* Hero Headline + Search Toggle */}
      <div className="flex items-start justify-between gap-4">
        <h1 className="font-editorial text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl">
          Let&apos;s explore
          <br />
          new ideas
        </h1>

        <button
          type="button"
          onClick={() => setShowSearch((s) => !s)}
          aria-label="Toggle search"
          className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-white transition hover:bg-white/15"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>

      {showSearch && (
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A49FB2]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search books, authors, or topics..."
            autoFocus
            className="w-full rounded-full border border-white/15 bg-white/10 py-2.5 pr-4 pl-10 text-sm text-white placeholder:text-[#A49FB2] focus:border-violet-400 focus:outline-none"
          />
        </div>
      )}

      {/* Horizontal Pill Category Filters (Solid White Active) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {FILTER_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition ${
                active
                  ? "bg-white text-[#0E0B14] shadow-sm"
                  : "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Bento Book Grid */}
      {filteredBooks.length === 0 ? (
        <div className="glass-surface rounded-3xl p-8 text-center">
          <p className="text-lg font-bold text-white">No books match that filter</p>
          <p className="mt-1 text-xs text-[#A49FB2]">
            Try another category or tap + to add a new book deck.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => {
            const totalDiscussions = book.discussions.length;
            const completedCount = book.discussions.filter((d) =>
              completedDiscussionIds.includes(d.id)
            ).length;
            const progressPct =
              totalDiscussions > 0
                ? Math.round((completedCount / totalDiscussions) * 100)
                : 0;
            const isBookDone =
              completedBookIds.includes(book.id) ||
              (totalDiscussions > 0 && completedCount === totalDiscussions);

            return (
              <motion.article
                key={book.id}
                layout
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                onClick={() => onSelectBook(book)}
                className="glass-surface group flex cursor-pointer flex-col justify-between rounded-[26px] p-3 transition hover:border-white/20"
              >
                <BookCover
                  title={book.title}
                  author={book.author}
                  category={book.category}
                  palette={book.coverPalette}
                />

                <div className="px-1.5 pt-3 pb-1">
                  <div className="flex items-center justify-between text-[11px] font-medium text-[#A49FB2]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {book.readTimeMinutes}m
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Layers className="h-3.5 w-3.5" />
                      {completedCount}/{totalDiscussions} Discussions
                    </span>
                    {isBookDone && (
                      <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Done
                      </span>
                    )}
                  </div>

                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isBookDone ? "bg-emerald-400" : "bg-violet-400"
                      }`}
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
