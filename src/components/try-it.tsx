"use client";

import { Input, TextField } from "@heroui/react";
import Link from "next/link";
import { useMemo, useState } from "react";

import { newInvite } from "@/invite/defaults";
import { Thumb } from "@/invite/runtime/thumb";
import { metaFor } from "@/invite/templates/catalog";
import type { Faith } from "@/invite/types";

type Style = Faith | "none";

/** One row per tradition: its label, sample couple, and three designs that suit it. */
const STYLES: { id: Style; label: string; names: [string, string]; designs: string[] }[] = [
  { id: "none", label: "Classic", names: ["Sofia", "Daniel"], designs: ["rosestudy", "botanica", "envelope"] },
  { id: "christian", label: "Christian", names: ["Sofia", "Daniel"], designs: ["lace", "filigree", "wildflower"] },
  { id: "hindu", label: "Hindu", names: ["Priya", "Arjun"], designs: ["mor", "mandap", "gilded"] },
  { id: "muslim", label: "Muslim", names: ["Zara", "Ibrahim"], designs: ["peony", "velvetrose", "petals"] },
];
const SAMPLES = STYLES.flatMap((s) => s.names);

/** Type two names and see a real design update, in the wording of any tradition: the product, on the home page. */
export function TryIt() {
  const [style, setStyle] = useState<Style>("none");
  const current = STYLES.find((s) => s.id === style)!;
  const [a, setA] = useState(current.names[0]);
  const [b, setB] = useState(current.names[1]);
  const [id, setId] = useState(current.designs[0]);
  const meta = metaFor(id);

  const pick = (next: Style) => {
    const s = STYLES.find((x) => x.id === next)!;
    setStyle(next);
    setId(s.designs[0]);
    // Names the visitor typed stay; the samples follow the tradition.
    if (SAMPLES.includes(a) && SAMPLES.includes(b)) {
      setA(s.names[0]);
      setB(s.names[1]);
    }
  };

  const data = useMemo(() => {
    const d = newInvite(id, "wedding", meta.palettes[0].id, "en", style);
    d.people = [
      { ...d.people[0], name: a, full: a },
      { ...d.people[1], name: b, full: b },
    ];
    // One day on the card: the wedding itself.
    const main = d.events.find((e) => /wedding|ceremony|nikah/i.test(e.title)) ?? d.events[0];
    d.events = [main];
    return d;
  }, [a, b, id, meta, style]);

  const q = new URLSearchParams({ occasion: "wedding", faith: style }).toString();

  return (
    <div className="mx-auto w-full max-w-[420px]">
      <div className="relative rounded-[28px] bg-paper-2 p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap justify-center gap-1.5" role="radiogroup" aria-label="Tradition">
          {STYLES.map((s) => (
            <button
              key={s.id}
              type="button"
              role="radio"
              aria-checked={style === s.id}
              onClick={() => pick(s.id)}
              className={`rounded-full px-3.5 py-1.5 text-[13.5px] transition-colors duration-150 ${style === s.id ? "bg-brand text-white" : "bg-card text-muted ring-1 ring-ink/10 hover:text-ink"}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <div className="mx-auto w-[74%] overflow-hidden rounded-[18px] shadow-[0_24px_50px_-28px_rgb(31_28_25/0.55)] ring-1 ring-black/5">
          <Thumb key={`${id}:${style}`} id={id} data={data} />
        </div>
        <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-end gap-2">
          <TextField value={a} onChange={setA} maxLength={18} aria-label="First name">
            <span aria-hidden className="text-[12.5px] text-muted">
              Name
            </span>
            <Input className="h-10 py-0" autoComplete="off" />
          </TextField>
          <span className="pb-2.5 text-muted">&amp;</span>
          <TextField value={b} onChange={setB} maxLength={18} aria-label="Second name">
            <span aria-hidden className="text-[12.5px] text-muted">
              Name
            </span>
            <Input className="h-10 py-0" autoComplete="off" />
          </TextField>
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex gap-1.5" role="radiogroup" aria-label="Design">
            {current.designs.map((d) => {
              const p = metaFor(d).palettes[0];
              return (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={id === d}
                  aria-label={metaFor(d).name}
                  onClick={() => setId(d)}
                  className={`size-8 rounded-full ring-offset-2 ring-offset-paper-2 transition-shadow duration-150 ${id === d ? "ring-2 ring-ink" : "ring-1 ring-ink/15"}`}
                  style={{ background: `linear-gradient(135deg, ${p.bg} 55%, ${p.accent} 55%)` }}
                />
              );
            })}
          </div>
          <Link href={`/create/${id}?${q}`} className="text-[14px] font-medium text-brand underline-offset-4 hover:underline">
            Continue with {meta.name} →
          </Link>
        </div>
      </div>
    </div>
  );
}
