import React from "react";
import { getAllBooks, getUserProgress } from "@/lib/repository";
import { StashMindApp } from "@/components/StashMindApp";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [books, progress] = await Promise.all([
    getAllBooks(),
    getUserProgress(),
  ]);

  return <StashMindApp initialBooks={books} initialProgress={progress} />;
}
