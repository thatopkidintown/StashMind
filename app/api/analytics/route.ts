import { NextResponse } from "next/server";
import {
  getLearningQualityDashboard,
  logAnalyticsEvent,
} from "@/lib/mechanics/analytics";

export const dynamic = "force-dynamic";

export async function GET() {
  const dashboard = await getLearningQualityDashboard();
  return NextResponse.json({ dashboard });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      eventType: string;
      entityId?: string;
      metadata?: Record<string, unknown>;
    };
    if (!body.eventType) {
      return NextResponse.json(
        { error: "eventType is required" },
        { status: 400 }
      );
    }
    await logAnalyticsEvent(body);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to log event" }, { status: 500 });
  }
}
