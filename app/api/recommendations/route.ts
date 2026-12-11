import { NextResponse } from "next/server";
import { getAllBooks } from "@/lib/repository";
import { getSmartRecommendations } from "@/lib/mechanics/recommendations";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoriesParam = searchParams.get("categories");
  const preferredCategories = categoriesParam
    ? categoriesParam.split(",").map((s) => s.trim())
    : undefined;

  const books = await getAllBooks();
  const recommendations = await getSmartRecommendations({
    books,
    preferredCategories,
  });

  return NextResponse.json({ recommendations });
}
