"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, User, Lock, Eye, EyeOff } from "lucide-react";

interface AuthGateProps {
  onAuthenticated: (username: string) => void;
}

export function AuthGate({ onAuthenticated }: AuthGateProps) {
  const [mode, setMode] = useState<"signup" | "signin">("signup");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) {
      setError("Please enter a username.");
      return;
    }
    if (password.length < 4) {
      setError("Please enter a password (at least 4 characters).");
      return;
    }
    if (mode === "signup" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const raw = localStorage.getItem("stashmind_auth_accounts");
      const accounts: Record<string, string> = raw ? JSON.parse(raw) : {};

      if (mode === "signup") {
        accounts[trimmed.toLowerCase()] = password;
        localStorage.setItem("stashmind_auth_accounts", JSON.stringify(accounts));
      } else {
        if (
          accounts[trimmed.toLowerCase()] &&
          accounts[trimmed.toLowerCase()] !== password
        ) {
          setError("Incorrect password for this account.");
          return;
        }
        if (!accounts[trimmed.toLowerCase()]) {
          accounts[trimmed.toLowerCase()] = password;
          localStorage.setItem(
            "stashmind_auth_accounts",
            JSON.stringify(accounts)
          );
        }
      }

      localStorage.setItem("stashmind_active_user", trimmed);
      const profileRaw = localStorage.getItem("stashmind_profile");
      const profile = profileRaw ? JSON.parse(profileRaw) : {};
      localStorage.setItem(
        "stashmind_profile",
        JSON.stringify({ ...profile, name: trimmed })
      );
      onAuthenticated(trimmed);
    } catch {
      onAuthenticated(trimmed);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06040A] text-white"
    >
      <div className="relative flex h-full w-full max-w-[430px] flex-col justify-between overflow-hidden bg-[#0E0B14] px-6 py-12 shadow-2xl">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-500/15 blur-[90px]" />
          <div className="absolute bottom-1/4 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-amber-400/10 blur-[80px]" />
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-violet-300">
          <Sparkles className="h-4 w-4" />
          <span>StashMind</span>
        </div>

        <div className="glass-surface-elevated relative z-10 rounded-[28px] p-6">
          <h1 className="font-editorial text-2xl font-bold text-white">
            {mode === "signup" ? "Create your profile" : "Welcome back"}
          </h1>
          <p className="mt-1 text-xs text-[#A49FB2]">
            {mode === "signup"
              ? "No email needed — just pick a username and password."
              : "Sign in with your username and password."}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl bg-white/5 p-1">
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError("");
              }}
              className={`rounded-xl py-2 text-xs font-bold transition ${
                mode === "signup"
                  ? "bg-white text-[#0E0B14] shadow-sm"
                  : "text-[#A49FB2] hover:text-white"
              }`}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError("");
              }}
              className={`rounded-xl py-2 text-xs font-bold transition ${
                mode === "signin"
                  ? "bg-white text-[#0E0B14] shadow-sm"
                  : "text-[#A49FB2] hover:text-white"
              }`}
            >
              Sign In
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#A49FB2]">
                Username
              </label>
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 focus-within:border-violet-400/60">
                <User className="h-4 w-4 shrink-0 text-[#A49FB2]" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. Donald Trump"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#A49FB2]">
                Password
              </label>
              <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 focus-within:border-violet-400/60">
                <Lock className="h-4 w-4 shrink-0 text-[#A49FB2]" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 4 characters"
                  className="w-full bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-[#A49FB2] transition hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {mode === "signup" && (
              <div>
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-[#A49FB2]">
                  Confirm Password
                </label>
                <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 focus-within:border-violet-400/60">
                  <Lock className="h-4 w-4 shrink-0 text-[#A49FB2]" />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((v) => !v)}
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    className="text-[#A49FB2] transition hover:text-white"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {error && (
              <p className="text-xs font-medium text-red-400">{error}</p>
            )}

            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3.5 text-sm font-bold text-[#0E0B14] shadow-sm transition hover:bg-white/90"
            >
              <span>{mode === "signup" ? "Create Account" : "Sign In"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>

        <p className="relative z-10 text-center text-[11px] text-[#A49FB2]">
          Your progress, streaks, and stashes stay saved on this device.
        </p>
      </div>
    </motion.div>
  );
}
