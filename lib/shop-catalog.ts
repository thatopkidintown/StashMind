export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  slot: "frame" | "title" | "aura";
  previewClass: string;
  badgeText?: string;
}

export const TOKENS_PER_REEL = 25;

export const REEL_BADGE_TIERS = [
  {
    threshold: 1,
    tier: "spark",
    title: "Book Spark",
    description: "Uploaded your first short-form reel for this book",
  },
  {
    threshold: 3,
    tier: "advocate",
    title: "Book Advocate",
    description: "Uploaded 3 reels sharing insights on this book",
  },
  {
    threshold: 5,
    tier: "master",
    title: "Reel Master",
    description: "Uploaded 5+ reels — a true champion of this book",
  },
] as const;

export const SHOP_CATALOG: ShopItem[] = [
  {
    id: "frame-gold",
    name: "Gilded Scholar Frame",
    description: "A warm golden ring around your profile avatar.",
    price: 25,
    slot: "frame",
    previewClass: "ring-4 ring-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.45)]",
  },
  {
    id: "frame-emerald",
    name: "Sage Laurel Frame",
    description: "An emerald-mint halo for dedicated book creators.",
    price: 50,
    slot: "frame",
    previewClass: "ring-4 ring-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.45)]",
  },
  {
    id: "frame-neon",
    name: "Cyber Violet Frame",
    description: "Electric violet glow for standout reel makers.",
    price: 75,
    slot: "frame",
    previewClass: "ring-4 ring-violet-500 shadow-[0_0_22px_rgba(139,92,246,0.55)]",
  },
  {
    id: "title-creator",
    name: "Reel Storyteller",
    description: "Displays a custom 'Reel Storyteller' flair on your profile.",
    price: 30,
    slot: "title",
    previewClass: "bg-amber-500/15 text-amber-300 border-amber-400/40",
    badgeText: "Reel Storyteller",
  },
  {
    id: "title-curator",
    name: "Grand Curator",
    description: "Displays an exclusive 'Grand Curator' flair.",
    price: 80,
    slot: "title",
    previewClass: "bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-400/40",
    badgeText: "Grand Curator",
  },
  {
    id: "aura-sunset",
    name: "Amber Sunset Banner",
    description: "Warm gradient backdrop for your profile header.",
    price: 40,
    slot: "aura",
    previewClass: "from-amber-500/25 via-rose-500/15 to-transparent",
  },
  {
    id: "aura-aurora",
    name: "Aurora Borealis Banner",
    description: "Cool emerald-to-indigo gradient backdrop for your profile.",
    price: 60,
    slot: "aura",
    previewClass: "from-emerald-500/25 via-cyan-500/15 to-indigo-500/10",
  },
];
