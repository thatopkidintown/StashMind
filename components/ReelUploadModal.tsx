"use client";

import { useState } from "react";
import { Film, Upload, X, Sparkles, Coins } from "lucide-react";
import type { BookData } from "@/lib/types";
import { TOKENS_PER_REEL } from "@/lib/shop-catalog";

export interface VideoReelItem {
  id: string;
  userId: string;
  authorName: string;
  bookId: string;
  bookTitle: string;
  title: string;
  caption: string;
  videoUrl: string;
  likes: number;
  views: number;
  createdAt: string;
}

export interface UserBadgeItem {
  id: string;
  bookId: string;
  bookTitle: string;
  badgeTier: string;
  title: string;
  description: string;
  earnedAt: string;
}

interface ReelUploadModalProps {
  open: boolean;
  onClose: () => void;
  books: BookData[];
  onUploaded: (payload: {
    reel: VideoReelItem;
    tokensAwarded: number;
    totalTokens: number;
    newBadges: UserBadgeItem[];
  }) => void;
}

export function ReelUploadModal({
  open,
  onClose,
  books,
  onUploaded,
}: ReelUploadModalProps) {
  const [selectedBookId, setSelectedBookId] = useState(books[0]?.id ?? "");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const activeBook = books.find((b) => b.id === selectedBookId) ?? books[0];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setVideoFile(file);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      setError(null);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeBook) {
      setError("Please select a book.");
      return;
    }
    if (!videoFile) {
      setError("Please choose a short-form video file to upload.");
      return;
    }
    if (!title.trim()) {
      setError("Please add a title for your reel.");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("video", videoFile);
      formData.append("bookId", activeBook.id);
      formData.append("bookTitle", activeBook.title);
      formData.append("title", title.trim());
      formData.append("caption", caption.trim());
      formData.append("authorName", "You");

      const res = await fetch("/api/reels", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to upload reel");
        return;
      }

      onUploaded(data);
      setTitle("");
      setCaption("");
      setVideoFile(null);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
      onClose();
    } catch {
      setError("Network error while uploading video.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-950 p-6 text-zinc-100 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 text-white">
            <Film className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold">Upload Book Reel</h2>
            <p className="text-xs text-zinc-400">
              Share a short-form video takeaway like Instagram Reels
            </p>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between rounded-2xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
          <span className="flex items-center gap-1.5 font-medium">
            <Coins className="h-4 w-4 text-amber-400" />
            Earn +{TOKENS_PER_REEL} Tokens per reel
          </span>
          <span className="flex items-center gap-1 text-amber-300/90">
            <Sparkles className="h-3.5 w-3.5" />
            Unlocks Book Badges (1, 3, 5 reels)
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Book
            </label>
            <select
              value={selectedBookId || activeBook?.id || ""}
              onChange={(e) => setSelectedBookId(e.target.value)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 focus:border-amber-500 focus:outline-none"
            >
              {books.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title} — {book.author}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Short-Form Video (MP4 / WebM / MOV)
            </label>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-zinc-700 bg-zinc-900/60 p-4 text-center transition hover:border-amber-500/60">
              {previewUrl ? (
                <video
                  src={previewUrl}
                  controls
                  className="max-h-52 w-full rounded-xl bg-black object-contain"
                />
              ) : (
                <>
                  <Upload className="mb-2 h-6 w-6 text-zinc-400" />
                  <span className="text-sm font-medium text-zinc-200">
                    Click to select a video
                  </span>
                  <span className="mt-0.5 text-xs text-zinc-500">
                    Vertical 9:16 or landscape clips supported
                  </span>
                </>
              )}
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Reel Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., The 1% Habit Rule in 30 seconds"
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Caption (optional)
            </label>
            <textarea
              rows={2}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Key insight or why this idea clicked..."
              className="w-full rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs text-rose-300">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-sm font-medium text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:opacity-95 disabled:opacity-50"
            >
              {submitting ? "Uploading..." : "Publish Reel"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
