import { NextRequest, NextResponse } from "next/server";
import { cards } from "./data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase().trim();

  const results = query
    ? cards.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.issuer.toLowerCase().includes(query) ||
          c.network.toLowerCase().includes(query)
      )
    : cards;

  return NextResponse.json(results, {
    headers: { "Cache-Control": "s-maxage=86400, stale-while-revalidate" },
  });
}
