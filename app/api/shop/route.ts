import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { SHOP_CATALOG } from "@/lib/shop-catalog";

const DEFAULT_USER_ID = "default-reader";

async function ensureUserState() {
  return prisma.userState.upsert({
    where: { id: DEFAULT_USER_ID },
    update: {},
    create: { id: DEFAULT_USER_ID },
  });
}

function parseEquipped(json: string): Record<string, string> {
  try {
    const parsed = JSON.parse(json);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export async function GET() {
  try {
    const [userState, purchases] = await Promise.all([
      ensureUserState(),
      prisma.shopPurchase.findMany({
        where: { userId: DEFAULT_USER_ID },
      }),
    ]);

    return NextResponse.json({
      tokens: userState.tokens,
      purchasedItemIds: purchases.map((p) => p.itemId),
      equippedItems: parseEquipped(userState.equippedItemsJson),
      catalog: SHOP_CATALOG,
    });
  } catch (error) {
    console.error("GET /api/shop failed:", error);
    return NextResponse.json({ error: "Failed to load shop" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { action, itemId } = body as { action?: "purchase" | "equip" | "unequip"; itemId?: string };

    if (!itemId) {
      return NextResponse.json({ error: "itemId is required" }, { status: 400 });
    }

    const item = SHOP_CATALOG.find((entry) => entry.id === itemId);
    if (!item) {
      return NextResponse.json({ error: "Shop item not found" }, { status: 404 });
    }

    const userState = await ensureUserState();
    const equipped = parseEquipped(userState.equippedItemsJson);

    if (action === "purchase") {
      const existing = await prisma.shopPurchase.findUnique({
        where: {
          userId_itemId: {
            userId: DEFAULT_USER_ID,
            itemId,
          },
        },
      });
      if (existing) {
        return NextResponse.json({ error: "Item already owned" }, { status: 400 });
      }
      if (userState.tokens < item.price) {
        return NextResponse.json({ error: "Not enough tokens" }, { status: 400 });
      }

      equipped[item.slot] = item.id;

      const [updatedUser] = await prisma.$transaction([
        prisma.userState.update({
          where: { id: DEFAULT_USER_ID },
          data: {
            tokens: { decrement: item.price },
            equippedItemsJson: JSON.stringify(equipped),
          },
        }),
        prisma.shopPurchase.create({
          data: {
            id: `purchase-${itemId}-${Date.now()}`,
            userId: DEFAULT_USER_ID,
            itemId,
          },
        }),
      ]);

      const purchases = await prisma.shopPurchase.findMany({
        where: { userId: DEFAULT_USER_ID },
      });

      return NextResponse.json({
        tokens: updatedUser.tokens,
        purchasedItemIds: purchases.map((p) => p.itemId),
        equippedItems: equipped,
      });
    }

    if (action === "equip") {
      const owned = await prisma.shopPurchase.findUnique({
        where: {
          userId_itemId: {
            userId: DEFAULT_USER_ID,
            itemId,
          },
        },
      });
      if (!owned) {
        return NextResponse.json({ error: "You do not own this item" }, { status: 403 });
      }

      equipped[item.slot] = item.id;
      await prisma.userState.update({
        where: { id: DEFAULT_USER_ID },
        data: { equippedItemsJson: JSON.stringify(equipped) },
      });

      return NextResponse.json({ equippedItems: equipped });
    }

    if (action === "unequip") {
      delete equipped[item.slot];
      await prisma.userState.update({
        where: { id: DEFAULT_USER_ID },
        data: { equippedItemsJson: JSON.stringify(equipped) },
      });

      return NextResponse.json({ equippedItems: equipped });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    console.error("POST /api/shop failed:", error);
    return NextResponse.json({ error: "Failed to process shop action" }, { status: 500 });
  }
}
