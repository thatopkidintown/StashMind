import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logAnalyticsEvent } from "@/lib/mechanics/analytics";

export const dynamic = "force-dynamic";

export async function GET() {
  const actions = await prisma.actionItem.findMany({
    where: { userId: "default-reader" },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json({ actions });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      cardId: string;
      title: string;
      dueDate?: string;
      linkedPostId?: string;
    };
    if (!body.cardId || !body.title?.trim()) {
      return NextResponse.json(
        { error: "cardId and title are required" },
        { status: 400 }
      );
    }

    const action = await prisma.actionItem.create({
      data: {
        id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        userId: "default-reader",
        cardId: body.cardId,
        title: body.title.trim(),
        dueDate: body.dueDate ? new Date(body.dueDate) : null,
        linkedPostId: body.linkedPostId ?? null,
      },
    });

    await logAnalyticsEvent({
      eventType: "action_item_created",
      entityId: body.cardId,
    });

    return NextResponse.json({ action }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create action" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as {
      id: string;
      completed?: boolean;
      reflection?: string;
    };
    if (!body.id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const updated = await prisma.actionItem.update({
      where: { id: body.id },
      data: {
        completed: body.completed,
        completedAt: body.completed ? new Date() : null,
        reflection: body.reflection,
      },
    });

    if (body.completed) {
      await logAnalyticsEvent({
        eventType: "action_item_completed",
        entityId: updated.cardId,
        metadata: { hasReflection: Boolean(body.reflection) },
      });
    }

    return NextResponse.json({ action: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update action" },
      { status: 500 }
    );
  }
}
