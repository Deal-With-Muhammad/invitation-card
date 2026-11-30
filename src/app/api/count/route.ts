import { NextResponse } from "next/server";

import { getStore } from "@/lib/server/store";

// How many invitations have been made on the site, for the public counter. The
// number is the real count of invitations in the database, cached for ten minutes.

export const dynamic = "force-dynamic";

let cached: { n: number; at: number } | null = null;

export async function GET() {
  const store = getStore();
  if (!store) return NextResponse.json({ count: null });
  if (!cached || Date.now() - cached.at > 600_000) {
    try {
      cached = { n: await store.count(), at: Date.now() };
    } catch {
      return NextResponse.json({ count: cached?.n ?? null });
    }
  }
  return NextResponse.json({ count: cached.n }, { headers: { "cache-control": "public, max-age=300, s-maxage=600" } });
}
