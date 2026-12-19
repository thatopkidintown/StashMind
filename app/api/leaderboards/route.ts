import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUserId } from "@/lib/current-user";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const currentUserId = await getCurrentUserId();
    const currentUsername = currentUserId.replace(/^user:/, "").toLowerCase();

    const [accounts, states] = await Promise.all([
      prisma.userAccount.findMany(),
      prisma.userState.findMany({
        where: { id: { startsWith: "user:" } },
      }),
    ]);

    const stateMap = new Map(
      states.map((s) => [s.id.replace(/^user:/, "").toLowerCase(), s])
    );

    const readers = accounts
      .map((a) => {
        const key = a.username.toLowerCase();
        const s = stateMap.get(key);
        let booksRead = 0;
        try {
          booksRead = JSON.parse(s?.completedBookIdsJson || "[]").length;
        } catch {
          booksRead = 0;
        }
        return {
          id: `user:${key}`,
          name: a.username,
          avatarUrl: a.avatarUrl ?? null,
          xp: s?.xp ?? 0,
          booksRead,
          streak: s?.streak ?? 1,
          isYou: key === currentUsername,
        };
      })
      .sort((a, b) => b.xp - a.xp);

    return NextResponse.json({ readers });
  } catch (error) {
    console.error("GET /api/leaderboards failed:", error);
    return NextResponse.json({ readers: [] }, { status: 500 });
  }
}
