"use client";

import type { InviteData } from "@/invite/types";
import { site } from "@/lib/site";

// What this browser remembers: the invitation being drafted, and the invitations
// published from here (with their private edit tokens).

const DRAFT = "dwm-invite:draft:v1";
const MINE = "dwm-invite:mine:v1";

export type MyInvite = { slug: string; token: string; names: string; template: string; occasion: string; createdAt: number };

const read = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode or full: drafts just won't persist */
  }
};

export const loadDraft = () => read<{ data: InviteData; at: number } | null>(DRAFT, null);
export const saveDraft = (data: InviteData) => write(DRAFT, { data, at: Date.now() });
export const clearDraft = () => {
  try {
    localStorage.removeItem(DRAFT);
  } catch {}
};

export const loadMine = () => read<MyInvite[]>(MINE, []);
export const rememberInvite = (inv: MyInvite) => write(MINE, [inv, ...loadMine().filter((m) => m.slug !== inv.slug)].slice(0, 50));
export const forgetInvite = (slug: string) => write(MINE, loadMine().filter((m) => m.slug !== slug));
export const tokenFor = (slug: string) => loadMine().find((m) => m.slug === slug)?.token ?? null;

// ── The move to enveloved.com ──
// The keys above were saved under the old address by anyone who made an invitation
// there. A browser on the new address fetches them once: see /api/handoff.

export const IMPORTED = "enveloved:imported";
/** After this, nobody is sent to the old address any more. */
const IMPORT_UNTIL = Date.UTC(2027, 11, 1);
/** Drafts being written when the address changed: the new-invitation page only looks for them for two weeks. */
export const DRAFT_IMPORT_UNTIL = Date.UTC(2026, 11, 15);

/**
 * Sends this browser to the old address once, to bring back what it saved there.
 * Returns true if the page is leaving. `back` must not carry a private key.
 */
export function fetchFromOldAddress(back: string, until = IMPORT_UNTIL) {
  try {
    if (window.location.hostname !== site.host || Date.now() > until || localStorage.getItem(IMPORTED)) return false;
    // Marked before leaving, so a failed trip is never repeated.
    localStorage.setItem(IMPORTED, "asked");
    window.location.replace(`https://${site.legacyHost}/api/handoff?back=${encodeURIComponent(back)}`);
    return true;
  } catch {
    return false;
  }
}

/** Adds the old address's saved invitations (and its draft, if there's none here) to this browser. */
export function mergeSaved(saved: { mine?: string | null; draft?: string | null }) {
  try {
    const old = saved.mine ? (JSON.parse(saved.mine) as MyInvite[]) : [];
    if (Array.isArray(old) && old.length) {
      const here = loadMine();
      const have = new Set(here.map((m) => m.slug));
      const add = old.filter((m) => m && typeof m.slug === "string" && typeof m.token === "string" && !have.has(m.slug));
      if (add.length) write(MINE, [...here, ...add].slice(0, 50));
    }
    if (saved.draft && !localStorage.getItem(DRAFT)) localStorage.setItem(DRAFT, saved.draft);
  } catch {
    /* a damaged copy is ignored */
  }
}
