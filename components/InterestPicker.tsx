"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";

interface InterestPickerProps {
  categories: string[];
  onComplete: (selected: string[]) => void;
}

export function InterestPicker({
  categories,
  onComplete,
}: InterestPickerProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleCategory = (cat: string) => {
    setSelected((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06040A] text-white"
    >
      <div className="relative flex h-full w-full max-w-[430px] flex-col justify-between overflow-y-auto bg-[#0E0B14] px-6 py-10 shadow-2xl">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/15 blur-[90px]" />
          <div className="absolute bottom-1/4 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-amber-400/10 blur-[80px]" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-violet-300">
            <Sparkles className="h-4 w-4" />
            <span>MinuteRead</span>
          </div>
          <h1 className="font-editorial mt-4 text-3xl font-bold leading-tight text-white">
            What do you love reading?
          </h1>
          <p className="mt-1.5 text-xs text-[#A49FB2]">
            Pick a few categories so we can recommend the best books for you.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {categories.map((cat) => {
              const active = selected.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-2xl border px-3.5 py-2.5 text-xs font-bold transition ${
                    active
                      ? "border-violet-400 bg-violet-500/25 text-white ring-1 ring-violet-400/40"
                      : "border-white/10 bg-white/5 text-[#D0CBE0] hover:border-white/25 hover:bg-white/10"
                  }`}
                >
                  {active && <Check className="h-3.5 w-3.5 text-violet-300" />}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 mt-8">
          <button
            type="button"
            onClick={() => onComplete(selected)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-bold text-[#0E0B14] shadow-sm transition hover:bg-white/90"
          >
            <span>
              {selected.length > 0
                ? `Continue (${selected.length} selected)`
                : "Skip for now"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
