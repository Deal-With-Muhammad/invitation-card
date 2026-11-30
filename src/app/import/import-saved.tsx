"use client";

import { useEffect } from "react";

import { IMPORTED, mergeSaved } from "@/components/editor/storage";

/** The second half of /api/handoff: saves what the old address remembered, then carries on. */
export function ImportSaved() {
  useEffect(() => {
    const to = new URLSearchParams(window.location.search).get("to") ?? "/my";
    const next = to.startsWith("/") && !to.startsWith("//") && !to.startsWith("/\\") ? to : "/my";
    try {
      const raw = new URLSearchParams(window.location.hash.slice(1)).get("d");
      if (raw) mergeSaved(JSON.parse(decodeURIComponent(escape(atob(raw)))) as { mine?: string | null; draft?: string | null });
      localStorage.setItem(IMPORTED, "done");
    } catch {
      /* nothing to bring over */
    }
    window.location.replace(next);
  }, []);
  return (
    <main className="grid min-h-dvh place-items-center bg-paper px-6 text-center">
      <p className="text-muted">One moment…</p>
    </main>
  );
}
