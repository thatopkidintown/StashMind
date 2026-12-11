import { NextResponse } from "next/server";
import { getAllFeatureFlags, setFeatureFlag } from "@/lib/mechanics/feature-flags";

export const dynamic = "force-dynamic";

export async function GET() {
  const flags = await getAllFeatureFlags();
  return NextResponse.json({ flags });
}

export async function PATCH(request: Request) {
  try {
    const body = (await request.json()) as { key?: string; enabled?: boolean };
    if (!body.key || typeof body.enabled !== "boolean") {
      return NextResponse.json(
        { error: "key and boolean enabled are required" },
        { status: 400 }
      );
    }
    const updated = await setFeatureFlag(body.key, body.enabled);
    return NextResponse.json({ flag: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update flag" },
      { status: 400 }
    );
  }
}
