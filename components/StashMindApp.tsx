"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Bookmark, Coins, Compass, FileText, Film, Home, Plus, ShoppingBag } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { HomeView } from "./HomeView";
import { BookLibrary } from "./BookLibrary";
import { MyStashView } from "./MyStashView";
import { ProfileView } from "./ProfileView";
import { BookDetailSheet, type BookComment } from "./BookDetailSheet";
import { FlashcardReader } from "./FlashcardReader";
import { CreatePostModal, type TimelinePost } from "./CreatePostModal";
import { UnlockScreen } from "./UnlockScreen";
import { AuthGate } from "./AuthGate";
import { InterestPicker } from "./InterestPicker";
import { PublicProfileModal } from "./PublicProfileModal";
import {
  ReelUploadModal,
  type UserBadgeItem,
  type VideoReelItem,
} from "./ReelUploadModal";
import { ReelFeed } from "./ReelFeed";
import { ShopModal } from "./ShopModal";
import { SHOP_CATALOG } from "@/lib/shop-catalog";
import type { BookData, DiscussionData, UserProgressState } from "@/lib/types";

const LOCAL_STORAGE_KEY = "stashmind_progress_v1";
const USER_NAME_KEY = "stashmind_username_v1";
const AVATAR_KEY = "stashmind_avatar_v1";
const COVER_KEY = "stashmind_cover_v1";
const POSTS_KEY = "stashmind_posts_v1";
const SOCIAL_KEY = "stashmind_book_social_v1";

interface BookSocialState {
  likedBookIds: string[];
  repostedBookIds: string[];
  commentsByBook: Record<string, BookComment[]>;
}

interface StashMindAppProps {
  initialBooks: BookData[];
  initialProgress: UserProgressState;
}

export function StashMindApp({
  initialBooks,
  initialProgress,
}: StashMindAppProps) {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [needsInterests, setNeedsInterests] = useState(false);
  const [interests, setInterests] = useState<string[]>([]);
  const [viewingUser, setViewingUser] = useState<{
    username: string;
    fullPage: boolean;
  } | null>(null);

  const [reels, setReels] = useState<VideoReelItem[]>([]);
  const [badges, setBadges] = useState<UserBadgeItem[]>([]);
  const [tokens, setTokens] = useState(0);
  const [purchasedItemIds, setPurchasedItemIds] = useState<string[]>([]);
  const [equippedItems, setEquippedItems] = useState<Record<string, string>>({});
  const [reelUploadOpen, setReelUploadOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [userName, setUserName] = useState("Airy");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [coverUrl, setCoverUrl] = useState<string | null>(null);
  const [books] = useState<BookData[]>(initialBooks);
  const [progress, setProgress] = useState<UserProgressState>(initialProgress);
  const [posts, setPosts] = useState<TimelinePost[]>([]);
  const [social, setSocial] = useState<BookSocialState>({
    likedBookIds: [],
    repostedBookIds: [],
    commentsByBook: {},
  });
  const [activeTab, setActiveTab] = useState<
    "home" | "explore" | "reels" | "stash" | "profile"
  >("home");
  const [plusMenuOpen, setPlusMenuOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookData | null>(null);
  const [activeSession, setActiveSession] = useState<{
    book: BookData;
    discussion: DiscussionData;
  } | null>(null);
  const [isPostOpen, setIsPostOpen] = useState(false);

  useEffect(() => {
    try {
      const savedName = localStorage.getItem(USER_NAME_KEY);
      if (savedName) setUserName(savedName);

      const savedAvatar = localStorage.getItem(AVATAR_KEY);
      if (savedAvatar) setAvatarUrl(savedAvatar);

      const savedCover = localStorage.getItem(COVER_KEY);
      if (savedCover) setCoverUrl(savedCover);

    fetch("/api/posts")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data?.posts) && data.posts.length > 0) {
          setPosts(data.posts);
        }
      })
      .catch(() => {});

      const savedSocial = localStorage.getItem(SOCIAL_KEY);
      if (savedSocial) setSocial(JSON.parse(savedSocial) as BookSocialState);

      const cached = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as UserProgressState;
        if (
          parsed &&
          typeof parsed.xp === "number" &&
          parsed.xp > initialProgress.xp
        ) {
          setProgress(parsed);
        }
      }
    } catch {
      // ignore localStorage errors
    }

    fetch("/api/reels")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (Array.isArray(data.reels)) setReels(data.reels);
        if (Array.isArray(data.badges)) setBadges(data.badges);
        if (typeof data.tokens === "number") setTokens(data.tokens);
      })
      .catch(() => {});

    fetch("/api/shop")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        if (typeof data.tokens === "number") setTokens(data.tokens);
        if (Array.isArray(data.purchasedItemIds))
          setPurchasedItemIds(data.purchasedItemIds);
        if (data.equippedItems && typeof data.equippedItems === "object")
          setEquippedItems(data.equippedItems);
      })
      .catch(() => {});
  }, [initialProgress.xp]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const updateSocial = (updater: (prev: BookSocialState) => BookSocialState) => {
    setSocial((prev) => {
      const next = updater(prev);
      try {
        localStorage.setItem(SOCIAL_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleToggleLike = (bookId: string) => {
    updateSocial((prev) => {
      const exists = prev.likedBookIds.includes(bookId);
      return {
        ...prev,
        likedBookIds: exists
          ? prev.likedBookIds.filter((id) => id !== bookId)
          : [...prev.likedBookIds, bookId],
      };
    });
  };

  const handleToggleRepost = (bookId: string) => {
    updateSocial((prev) => {
      const exists = prev.repostedBookIds.includes(bookId);
      return {
        ...prev,
        repostedBookIds: exists
          ? prev.repostedBookIds.filter((id) => id !== bookId)
          : [...prev.repostedBookIds, bookId],
      };
    });
  };

  const handleAddComment = (bookId: string, text: string) => {
    const newComment: BookComment = {
      id: `cmt-${Date.now()}`,
      authorName: userName,
      text,
      createdAt: "Just now",
    };
    updateSocial((prev) => ({
      ...prev,
      commentsByBook: {
        ...prev.commentsByBook,
        [bookId]: [newComment, ...(prev.commentsByBook[bookId] ?? [])],
      },
    }));
  };

  const handleChangeName = (name: string) => {
    setUserName(name);
    try {
      localStorage.setItem(USER_NAME_KEY, name);
    } catch {
      // ignore
    }
  };

  const handleChangeAvatar = (dataUrl: string) => {
    setAvatarUrl(dataUrl);
    try {
      localStorage.setItem(AVATAR_KEY, dataUrl);
    } catch {
      // ignore
    }
    fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ avatarUrl: dataUrl }),
    }).catch(() => {});
  };

  const handleChangeCover = (dataUrl: string) => {
    setCoverUrl(dataUrl);
    try {
      localStorage.setItem(COVER_KEY, dataUrl);
    } catch {
      // ignore
    }
    fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ coverUrl: dataUrl }),
    }).catch(() => {});
  };

  const handlePostCreated = (post: TimelinePost) => {
    setPosts((prev) => {
      const next = [post, ...prev];
      try {
        localStorage.setItem(POSTS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    fetch("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        authorName: post.authorName || userName,
        authorAvatar: avatarUrl,
        bookTitle: post.bookTitle,
        content: post.content,
      }),
    }).catch(() => {});
    setActiveTab("home");
  };

  const handleCardRead = useCallback(async (cardId: string) => {
    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "card-read", cardId }),
      });
      if (!res.ok) return;
      const data = (await res.json()) as {
        progress: UserProgressState;
        xpAwarded: number;
      };
      setProgress(data.progress);
    } catch {
      // graceful fallback
    }
  }, []);

  const handleToggleStash = useCallback(async (cardId: string) => {
    setProgress((prev) => {
      const exists = prev.stashedCardIds.includes(cardId);
      return {
        ...prev,
        stashedCardIds: exists
          ? prev.stashedCardIds.filter((id) => id !== cardId)
          : [...prev.stashedCardIds, cardId],
      };
    });

    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle-stash", cardId }),
      });
      if (res.ok) {
        const data = (await res.json()) as { progress: UserProgressState };
        setProgress(data.progress);
      }
    } catch {
      // keep optimistic state
    }
  }, []);

  const handleQuizSubmit = useCallback(
    async (
      bookId: string,
      discussionId: string,
      correctCount: number,
      totalCount: number
    ) => {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "quiz-complete",
          bookId,
          discussionId,
          correctCount,
          totalCount,
        }),
      });
      const data = (await res.json()) as {
        progress: UserProgressState;
        passed: boolean;
        xpAwarded: number;
        bookCompletedBonus: number;
      };
      setProgress(data.progress);
      return {
        passed: data.passed,
        xpAwarded: data.xpAwarded,
        bookCompletedBonus: data.bookCompletedBonus,
      };
    },
    []
  );

  const handleStartDiscussion = (book: BookData, discussion: DiscussionData) => {
    setSelectedBook(null);
    setActiveSession({ book, discussion });
  };

  const repostedBooks = books.filter((b) =>
    social.repostedBookIds.includes(b.id)
  );

  const handleLikeReel = useCallback(async (id: string) => {
    setReels((prev) =>
      prev.map((r) => (r.id === id ? { ...r, likes: r.likes + 1 } : r))
    );
    await fetch("/api/reels", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, action: "like" }),
    }).catch(() => {});
  }, []);

  const handlePurchaseItem = useCallback(async (itemId: string) => {
    const res = await fetch("/api/shop", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "purchase", itemId }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Purchase failed");
    setTokens(data.tokens);
    setPurchasedItemIds(data.purchasedItemIds);
    setEquippedItems(data.equippedItems);
  }, []);

  const handleEquipItem = useCallback(async (itemId: string) => {
    const res = await fetch("/api/shop", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "equip", itemId }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Equip failed");
    setEquippedItems(data.equippedItems);
  }, []);

  const handleUnequipItem = useCallback(async (itemId: string) => {
    const res = await fetch("/api/shop", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "unequip", itemId }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Unequip failed");
    setEquippedItems(data.equippedItems);
  }, []);

  return (
    <div className="min-h-screen bg-[#0E0B14]">
      <AnimatePresence>
        {!isUnlocked && (
          <UnlockScreen
            userName={isAuthenticated ? userName : undefined}
            onUnlock={() => setIsUnlocked(true)}
          />
        )}
        {isUnlocked && !isAuthenticated && (
          <AuthGate
            onAuthenticated={(name, isNewAccount) => {
              const prevName = localStorage.getItem(USER_NAME_KEY);
              if (
                isNewAccount ||
                (prevName && prevName.toLowerCase() !== name.toLowerCase())
              ) {
                localStorage.removeItem(AVATAR_KEY);
                localStorage.removeItem(COVER_KEY);
                localStorage.removeItem(POSTS_KEY);
                localStorage.removeItem(SOCIAL_KEY);
                localStorage.removeItem(LOCAL_STORAGE_KEY);
                setAvatarUrl(null);
                setCoverUrl(null);
                setPosts([]);
                setTokens(0);
                setBadges([]);
                setPurchasedItemIds([]);
                setEquippedItems({});
              }
              localStorage.setItem(USER_NAME_KEY, name);
              setUserName(name);
              setIsAuthenticated(true);
              if (isNewAccount) {
                setInterests([]);
                setNeedsInterests(true);
              }
              fetch("/api/progress")
                .then((r) => (r.ok ? r.json() : null))
                .then((data) => {
                  if (data?.progress) setProgress(data.progress);
                })
                .catch(() => {});
              fetch("/api/reels")
                .then((r) => (r.ok ? r.json() : null))
                .then((data) => {
                  if (data) {
                    if (Array.isArray(data.reels)) setReels(data.reels);
                    if (Array.isArray(data.badges)) setBadges(data.badges);
                    if (typeof data.tokens === "number") setTokens(data.tokens);
                  }
                })
                .catch(() => {});
              fetch("/api/posts")
                .then((r) => (r.ok ? r.json() : null))
                .then((data) => {
                  if (Array.isArray(data?.posts)) {
                    setPosts(data.posts);
                  }
                })
                .catch(() => {});
            }}
          />
        )}
        {isUnlocked && isAuthenticated && needsInterests && (
          <InterestPicker
            categories={Array.from(
              new Set(initialBooks.map((b) => b.category))
            ).sort()}
            onComplete={(selected) => {
              setInterests(selected);
              localStorage.setItem(
                "minuteread_interests",
                JSON.stringify(selected)
              );
              setNeedsInterests(false);
            }}
          />
        )}
      </AnimatePresence>

      {/* Mobile-first centered app shell */}
      <div className="mx-auto min-h-screen max-w-md pb-28 sm:border-x sm:border-white/5 sm:shadow-[0_0_80px_rgba(0,0,0,0.65)]">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#0E0B14]/95 px-4 py-3">
          <button
            type="button"
            onClick={() => {
              setPlusMenuOpen(false);
              setActiveTab("profile");
            }}
            aria-label="Open Profile"
            className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border transition ${
              activeTab === "profile"
                ? "border-white ring-2 ring-white/40"
                : "border-white/15 hover:border-white/40"
            } bg-zinc-700`}
          >
            {avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarUrl}
                alt={userName}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="h-full w-full rounded-full bg-zinc-600" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setShopOpen(true)}
            aria-label={`Open Shop (${tokens} tokens)`}
            className="flex h-10 w-10 items-center justify-center rounded-xl transition hover:scale-105 active:scale-95"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/shop-icon.png"
              alt="Shop"
              className="h-9 w-9 object-contain"
            />
          </button>
        </header>
        <main className="px-4 py-5">
          {activeTab === "home" && (
            <HomeView
              interests={interests}
              onSelectUser={(uname, fullPage = true) =>
                setViewingUser({ username: uname, fullPage })
              }
              userName={userName}
              books={books}
              progress={progress}
              posts={posts}
              onSelectBook={(book) => setSelectedBook(book)}
              onGoExplore={() => setActiveTab("explore")}
              reels={reels}
              onOpenReelUpload={() => setReelUploadOpen(true)}
              onLikeReel={handleLikeReel}
            />
          )}

          {activeTab === "explore" && (
            <BookLibrary
              books={books}
              completedDiscussionIds={progress.completedDiscussionIds}
              completedBookIds={progress.completedBookIds}
              onSelectBook={(book) => setSelectedBook(book)}
              reels={reels}
              onOpenReelUpload={() => setReelUploadOpen(true)}
              onLikeReel={handleLikeReel}
            />
          )}

          {activeTab === "reels" && (
            <ReelFeed
              reels={reels}
              onOpenUpload={() => setReelUploadOpen(true)}
              onLikeReel={handleLikeReel}
              fullScreenMode
            />
          )}

          {activeTab === "stash" && (
            <MyStashView
              books={books}
              stashedCardIds={progress.stashedCardIds}
              onToggleStash={handleToggleStash}
              onOpenDiscussion={handleStartDiscussion}
              onBrowseLibrary={() => setActiveTab("explore")}
            />
          )}

          {activeTab === "profile" && (
            <ProfileView
              userName={userName}
              avatarUrl={avatarUrl}
              coverUrl={coverUrl}
              onChangeName={handleChangeName}
              onChangeAvatar={handleChangeAvatar}
              onChangeCover={handleChangeCover}
              progress={progress}
              posts={posts.filter(
                (p) => p.authorName.toLowerCase() === userName.toLowerCase()
              )}
              repostedBooks={repostedBooks}
              onSelectBook={(book) => setSelectedBook(book)}
              tokens={tokens}
              badges={badges}
              equippedItems={equippedItems}
              onOpenShop={() => setShopOpen(true)}
              onSignOut={() => {
                setIsAuthenticated(false);
              }}
            />
          )}
        </main>
      </div>

      {/* Floating Pill Bottom Navigation */}
      <nav className="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-3">
        <div className="pointer-events-auto grid w-full max-w-[420px] grid-cols-[1fr_auto_1fr] items-center rounded-full border border-white/15 bg-[#1B1626] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.75)]">
          <div className="flex items-center justify-evenly">
            <button
              type="button"
              onClick={() => setActiveTab("home")}
              aria-label="Home"
              className={`flex h-11 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition ${
                activeTab === "home"
                  ? "bg-white text-[#0E0B14] shadow-sm"
                  : "text-[#A49FB2] hover:text-white"
              }`}
            >
              <Home className="h-4 w-4" />
              <span className="hidden xs:inline">Home</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("explore")}
              aria-label="Explore"
              className={`flex h-11 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition ${
                activeTab === "explore"
                  ? "bg-white text-[#0E0B14] shadow-sm"
                  : "text-[#A49FB2] hover:text-white"
              }`}
            >
              <Compass className="h-4 w-4" />
              <span className="hidden xs:inline">Explore</span>
            </button>
          </div>

          <div className="relative mx-1">
            {plusMenuOpen && (
              <div className="absolute bottom-14 left-1/2 flex -translate-x-1/2 flex-col gap-1.5 rounded-2xl border border-white/15 bg-[#1B1626] p-2 shadow-2xl">
                <button
                  type="button"
                  onClick={() => {
                    setPlusMenuOpen(false);
                    setReelUploadOpen(true);
                  }}
                  className="flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold text-amber-300 transition hover:bg-white/10"
                >
                  <Film className="h-4 w-4 text-rose-400" />
                  Upload Reel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPlusMenuOpen(false);
                    setIsPostOpen(true);
                  }}
                  className="flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-bold text-zinc-100 transition hover:bg-white/10"
                >
                  <FileText className="h-4 w-4 text-violet-400" />
                  Create Post
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={() => setPlusMenuOpen((prev) => !prev)}
              aria-label="Create Post or Upload Reel"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 text-white shadow-md transition hover:scale-105 active:scale-95"
            >
              <Plus className={`h-5 w-5 stroke-[2.5] transition-transform ${plusMenuOpen ? "rotate-45" : ""}`} />
            </button>
          </div>

          <div className="flex items-center justify-evenly">
            <button
              type="button"
              onClick={() => {
                setPlusMenuOpen(false);
                setActiveTab("reels");
              }}
              aria-label="Reels"
              className={`flex h-11 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold transition ${
                activeTab === "reels"
                  ? "bg-white text-[#0E0B14] shadow-sm"
                  : "text-[#A49FB2] hover:text-white"
              }`}
            >
              <Film className="h-4 w-4" />
              <span className="hidden xs:inline">Reels</span>
            </button>

          <button
            type="button"
            onClick={() => setActiveTab("stash")}
            aria-label="Stash"
            className={`relative flex h-11 items-center gap-1.5 rounded-full px-3 text-xs font-bold transition ${
              activeTab === "stash"
                ? "bg-white text-[#0E0B14] shadow-sm"
                : "text-[#A49FB2] hover:text-white"
            }`}
          >
            <Bookmark className="h-4 w-4" />
            <span className="hidden xs:inline">Stash</span>
            {progress.stashedCardIds.length > 0 && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9px] font-extrabold ${
                  activeTab === "stash"
                    ? "bg-[#0E0B14] text-white"
                    : "bg-violet-500 text-white"
                }`}
              >
                {progress.stashedCardIds.length}
              </span>
            )}
          </button>
          </div>
        </div>
      </nav>

      <BookDetailSheet
        book={selectedBook}
        completedDiscussionIds={progress.completedDiscussionIds}
        isLiked={
          selectedBook ? social.likedBookIds.includes(selectedBook.id) : false
        }
        isReposted={
          selectedBook
            ? social.repostedBookIds.includes(selectedBook.id)
            : false
        }
        comments={
          selectedBook ? (social.commentsByBook[selectedBook.id] ?? []) : []
        }
        onToggleLike={handleToggleLike}
        onToggleRepost={handleToggleRepost}
        onAddComment={handleAddComment}
        onClose={() => setSelectedBook(null)}
        onStartDiscussion={handleStartDiscussion}
      />

      {activeSession && (
        <FlashcardReader
          book={activeSession.book}
          discussion={activeSession.discussion}
          stashedCardIds={progress.stashedCardIds}
          readCardIds={progress.readCardIds}
          onClose={() => setActiveSession(null)}
          onCardRead={handleCardRead}
          onToggleStash={handleToggleStash}
          onQuizSubmit={handleQuizSubmit}
          onSwitchDiscussion={(nextDisc) =>
            setActiveSession((prev) =>
              prev ? { ...prev, discussion: nextDisc } : null
            )
          }
        />
      )}

      <CreatePostModal
        isOpen={isPostOpen}
        userName={userName}
        books={books}
        onClose={() => setIsPostOpen(false)}
        onPostCreated={handlePostCreated}
      />

      <ReelUploadModal
        open={reelUploadOpen}
        onClose={() => setReelUploadOpen(false)}
        books={books}
        onUploaded={({ reel, totalTokens, newBadges }) => {
          setReels((prev) => [reel, ...prev]);
          setTokens(totalTokens);
          if (newBadges.length > 0) {
            setBadges((prev) => [...newBadges, ...prev]);
          }
        }}
      />

      <ShopModal
        open={shopOpen}
        onClose={() => setShopOpen(false)}
        tokens={tokens}
        catalog={SHOP_CATALOG}
        purchasedItemIds={purchasedItemIds}
        equippedItems={equippedItems}
        onPurchase={handlePurchaseItem}
        onEquip={handleEquipItem}
        onUnequip={handleUnequipItem}
      />
      {viewingUser && (
        <PublicProfileModal
          targetUsername={viewingUser.username}
          currentUsername={userName}
          fullPage={viewingUser.fullPage}
          onClose={() => setViewingUser(null)}
        />
      )}
    </div>
  );
}
