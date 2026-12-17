"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good Morning";
  if (hour >= 12 && hour < 17) return "Good Afternoon";
  return "Good Evening";
}

interface UnlockScreenProps {
  userName?: string;
  onUnlock: () => void;
}

export function UnlockScreen({ userName, onUnlock }: UnlockScreenProps) {
  const [greeting, setGreeting] = useState("Good Evening");

  useEffect(() => {
    setGreeting(getGreeting());
    const timer = window.setTimeout(() => {
      onUnlock();
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [onUnlock]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(8px)" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06040A] text-white select-none"
    >
      <div className="relative flex h-full w-full max-w-[430px] flex-col items-center justify-between overflow-hidden bg-[#0E0B14] px-6 py-16 shadow-2xl">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/15 blur-[90px]" />
          <div className="absolute bottom-1/4 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-amber-400/10 blur-[80px]" />
        </div>

        <div />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center"
        >
          <h1 className="font-editorial text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            {userName ? `${greeting} ${userName}` : greeting}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative z-10 w-full max-w-[300px]"
        >
        </motion.div>
      </div>
    </motion.div>
  );
}
