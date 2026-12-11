import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getUserProgress } from "@/lib/repository";

export const dynamic = "force-dynamic";

export async function GET() {
  const [progress, reviews, actions, threads] = await Promise.all([
    getUserProgress(),
    prisma.spacedReview.findMany({ where: { userId: "default-reader" } }),
    prisma.actionItem.findMany({ where: { userId: "default-reader" } }),
    prisma.discussionThread.findMany({ where: { userId: "default-reader" } }),
  ]);

  return NextResponse.json({
    exportedAt: new Date().toISOString(),
    progress,
    reviews,
    actionItems: actions,
    discussionThreads: threads,
  });
}
