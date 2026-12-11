"use client";

import React, { useState } from "react";
import { BookPlus, FileText, Loader2, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { BookCategory, BookData } from "@/lib/types";

const CATEGORIES: BookCategory[] = [
  "Productivity",
  "Psychology",
  "Business",
  "Philosophy",
];

const QUICK_IDEAS = [
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Business" as BookCategory,
  },
  {
    title: "Meditations",
    author: "Marcus Aurelius",
    category: "Philosophy" as BookCategory,
  },
  {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    category: "Psychology" as BookCategory,
  },
];

interface GenerateBookModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookCreated: (book: BookData, provider: string) => void;
}

export function GenerateBookModal({
  isOpen,
  onClose,
  onBookCreated,
}: GenerateBookModalProps) {
  const [mode, setMode] = useState<"title" | "text">("title");
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState<BookCategory>("Productivity");
  const [rawText, setRawText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "title" && !title.trim()) {
      setError("Enter a book title to create a deck.");
      return;
    }
    if (mode === "text" && rawText.trim().length < 40) {
      setError("Paste at least a short paragraph (40+ characters) to distill.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/generate-book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          author: author.trim() || undefined,
          category,
          rawText: mode === "text" ? rawText.trim() : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Generation failed");
      }

      onBookCreated(data.book, data.provider);
      setTitle("");
      setAuthor("");
      setRawText("");
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => !loading && onClose()}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      >
        <motion.div
          initial={{ y: 32, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 32, opacity: 0, scale: 0.98 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-surface-elevated w-full max-w-lg overflow-hidden rounded-t-3xl sm:rounded-3xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/20 text-violet-300">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <div>
                <h2 className="font-editorial text-lg font-bold text-white">
                  Create / Summarize New Book
                </h2>
                <p className="text-[11px] font-medium text-[#A49FB2]">
                  Generate a dummy deck & quiz module to preview
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={loading}
              onClick={onClose}
              className="rounded-full bg-white/10 p-2 text-[#A49FB2] transition hover:bg-white/20 hover:text-white"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
            <div className="grid grid-cols-2 gap-1.5 rounded-full border border-white/10 bg-white/5 p-1">
              <button
                type="button"
                onClick={() => setMode("title")}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition ${
                  mode === "title"
                    ? "bg-white text-[#0E0B14] shadow-xs"
                    : "text-[#A49FB2] hover:text-white"
                }`}
              >
                <BookPlus className="h-3.5 w-3.5" />
                By Book Title
              </button>
              <button
                type="button"
                onClick={() => setMode("text")}
                className={`flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition ${
                  mode === "text"
                    ? "bg-white text-[#0E0B14] shadow-xs"
                    : "text-[#A49FB2] hover:text-white"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Paste Chapter Text
              </button>
            </div>

            {mode === "title" && (
              <div>
                <p className="mb-1.5 text-[11px] font-semibold text-[#A49FB2]">
                  Quick try:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_IDEAS.map((idea) => (
                    <button
                      key={idea.title}
                      type="button"
                      onClick={() => {
                        setTitle(idea.title);
                        setAuthor(idea.author);
                        setCategory(idea.category);
                      }}
                      className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#D0CBE0] transition hover:border-violet-400 hover:bg-violet-400/15"
                    >
                      + {idea.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <div className={mode === "text" ? "sm:col-span-2" : ""}>
                <label className="mb-1 block text-xs font-bold text-white">
                  {mode === "title" ? "Book Title *" : "Deck Title (optional)"}
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    mode === "title"
                      ? "e.g. The Psychology of Money"
                      : "e.g. Chapter 4: Compounding Habits"
                  }
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-[#8C869E] focus:border-violet-400 focus:outline-none"
                />
              </div>

              {mode === "title" && (
                <div>
                  <label className="mb-1 block text-xs font-bold text-white">
                    Author (optional)
                  </label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="e.g. Morgan Housel"
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-[#8C869E] focus:border-violet-400 focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-white">
                Category
              </label>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      category === cat
                        ? "bg-white text-[#0E0B14]"
                        : "border border-white/10 bg-white/5 text-[#A49FB2] hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {mode === "text" && (
              <div>
                <label className="mb-1 block text-xs font-bold text-white">
                  Chapter or Article Text *
                </label>
                <textarea
                  rows={5}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder="Paste chapter excerpts, notes, or an essay here..."
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-[#8C869E] focus:border-violet-400 focus:outline-none"
                />
              </div>
            )}

            {error && (
              <p className="rounded-xl border border-red-400/30 bg-red-400/10 px-3 py-2 text-xs font-semibold text-red-200">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-bold text-[#0E0B14] shadow-sm transition hover:bg-white/90 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Creating Deck...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-violet-600" />
                  Create Playable Book
                </>
              )}
            </button>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
