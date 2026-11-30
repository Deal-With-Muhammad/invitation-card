"use client";

import { useEffect, useState } from "react";

const nf = new Intl.NumberFormat("en");

/** "1,234 invitations made so far": the real number, or nothing until it arrives. */
export function MadeCounter({ className = "" }: { className?: string }) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    const ctrl = new AbortController();
    fetch("/api/count", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { count?: number | null } | null) => {
        if (typeof j?.count === "number" && j.count > 0) setN(j.count);
      })
      .catch(() => {});
    return () => ctrl.abort();
  }, []);
  if (n == null) return null;
  return (
    <p className={className}>
      <span className="font-serif text-[30px] leading-none text-ink tabular-nums sm:text-[34px]">{nf.format(n)}</span>{" "}
      <span className="text-[15px] text-muted">{n === 1 ? "invitation" : "invitations"} made on Enveloved so far</span>
    </p>
  );
}
