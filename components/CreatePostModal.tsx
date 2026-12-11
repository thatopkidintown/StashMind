"use client";

import React, { useState } from "react";
import { Send, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { BookData } from "@/lib/types";

export interface TimelinePost {
  id: string;
  authorName: string;
  content: string;
  bookTitle?: string;
  createdAt: string;
}

interface CreatePostModalProps {
  isOpen: boolean;
  userName: string;
  books: BookData[];
  onClose: () => void;
  onPostCreated: (post: TimelinePost) => void;
}

export function CreatePostModal({
  isOpen,
  userName,
  books,
  onClose,
  onPostCreated,
}: CreatePostModalProps) {
  const [content, setContent] = useState("");
  const [selectedBook, setSelectedBook] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    onPostCreated({
      id: `post-${Date.now()}`,
      authorName: userName,
      content: content.trim(),
      bookTitle: selectedBook || undefined,
      createdAt: "Just now",
    });

    setContent("");
    setSelectedBook("");
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      >
        <motion.div
          initial={{ y: 32, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 32, opacity: 0, scale: 0.98 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-surface-elevated w-full max-w-md overflow-hidden rounded-t-3xl sm:rounded-3xl"
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <h2 className="text-base font-bold text-white">
              Post to Timeline
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-white/10 p-2 text-[#A49FB2] transition hover:bg-white/20 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-xs font-extrabold text-[#140F04]">
                {userName.slice(0, 2).toUpperCase()}
              </div>
              <textarea
                rows={4}
                maxLength={280}
                autoFocus
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share a key takeaway, quote, or reflection..."
                className="w-full resize-none bg-transparent text-sm text-white placeholder:text-[#8C869E] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold text-[#A49FB2]">
                Tag a book (optional)
              </label>
              <select
                value={selectedBook}
                onChange={(e) => setSelectedBook(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#120E1B] px-3 py-2 text-xs font-medium text-white focus:border-violet-400 focus:outline-none"
              >
                <option value="">No book tagged</option>
                {books.map((b) => (
                  <option key={b.id} value={b.title}>
                    {b.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-[11px] font-medium text-[#A49FB2]">
                {content.length}/280
              </span>
              <button
                type="submit"
                disabled={!content.trim()}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0E0B14] transition hover:bg-white/90 disabled:opacity-40"
              >
                <Send className="h-3.5 w-3.5" />
                Post
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
