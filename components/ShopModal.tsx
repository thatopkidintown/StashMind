"use client";

import { useState } from "react";
import { ShoppingBag, Coins, Check, Sparkles, X } from "lucide-react";
import type { ShopItem } from "@/lib/shop-catalog";

interface ShopModalProps {
  open: boolean;
  onClose: () => void;
  tokens: number;
  catalog: ShopItem[];
  purchasedItemIds: string[];
  equippedItems: Record<string, string>;
  onPurchase: (itemId: string) => Promise<void>;
  onEquip: (itemId: string) => Promise<void>;
  onUnequip: (itemId: string) => Promise<void>;
}

export function ShopModal({
  open,
  onClose,
  tokens,
  catalog,
  purchasedItemIds,
  equippedItems,
  onPurchase,
  onEquip,
  onUnequip,
}: ShopModalProps) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleAction = async (
    itemId: string,
    fn: (id: string) => Promise<void>
  ) => {
    setBusyId(itemId);
    setError(null);
    try {
      await fn(itemId);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">Creator Shop</h2>
              <p className="text-xs text-zinc-400">
                Spend tokens earned from Book Reels on profile decorations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/15 px-3.5 py-1.5 text-sm font-bold text-amber-300">
              <Coins className="h-4 w-4 text-amber-400" />
              <span>{tokens}</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white"
              aria-label="Close shop"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6">
          {error && (
            <div className="mb-4 rounded-xl bg-rose-500/15 px-3.5 py-2 text-xs text-rose-300">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {catalog.map((item) => {
              const owned = purchasedItemIds.includes(item.id);
              const equipped = equippedItems[item.slot] === item.id;
              const canAfford = tokens >= item.price;
              const isBusy = busyId === item.id;

              return (
                <div
                  key={item.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                    equipped
                      ? "border-amber-500/60 bg-amber-500/5"
                      : "border-zinc-800 bg-zinc-900/60"
                  }`}
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="rounded-full bg-zinc-800 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-300">
                        {item.slot}
                      </span>
                      {equipped && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-400">
                          <Check className="h-3.5 w-3.5" />
                          Equipped
                        </span>
                      )}
                    </div>

                    <div className="mb-3 flex h-14 items-center justify-center rounded-xl bg-zinc-950/80">
                      {item.slot === "frame" && (
                        <div
                          className={`h-10 w-10 rounded-full bg-zinc-800 ${item.previewClass}`}
                        />
                      )}
                      {item.slot === "title" && (
                        <span
                          className={`rounded-full border px-3 py-1 text-xs font-semibold ${item.previewClass}`}
                        >
                          {item.badgeText}
                        </span>
                      )}
                      {item.slot === "aura" && (
                        <div
                          className={`h-10 w-full rounded-lg bg-gradient-to-r ${item.previewClass}`}
                        />
                      )}
                    </div>

                    <h3 className="text-sm font-bold text-zinc-100">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-2">
                    {!owned ? (
                      <button
                        type="button"
                        disabled={!canAfford || isBusy}
                        onClick={() => handleAction(item.id, onPurchase)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-zinc-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500"
                      >
                        <Coins className="h-3.5 w-3.5" />
                        {isBusy ? "Buying..." : `Buy for ${item.price} Tokens`}
                      </button>
                    ) : equipped ? (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleAction(item.id, onUnequip)}
                        className="w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-300 hover:bg-zinc-800"
                      >
                        {isBusy ? "Updating..." : "Unequip"}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleAction(item.id, onEquip)}
                        className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-zinc-100 px-3 py-2 text-xs font-bold text-zinc-950 hover:bg-white"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {isBusy ? "Equipping..." : "Equip"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
