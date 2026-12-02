import { site } from "@/lib/site";

import { LOCKUP, MARK_STROKE_PATH, MARK_STROKE_WIDTH } from "./logo-paths";

/** The monogram on its own, in the current text colour (brand teal unless a class says otherwise). It fills its box, so give it a size. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="62 62 388 388" className={`text-brand ${className}`} aria-hidden>
      <path d={MARK_STROKE_PATH} fill="none" stroke="currentColor" strokeWidth={MARK_STROKE_WIDTH} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The name with the monogram as its first letter. Set the height with a class; the width follows. */
export function Logo({ className = "h-[30px]" }: { className?: string }) {
  return (
    <svg viewBox={LOCKUP.viewBox} className={`w-auto text-brand ${className}`} style={{ aspectRatio: LOCKUP.ratio }} role="img" aria-label={site.name}>
      <g transform={LOCKUP.markTransform}>
        <path d={MARK_STROKE_PATH} fill="none" stroke="currentColor" strokeWidth={LOCKUP.markStrokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d={LOCKUP.word} fill="currentColor" />
    </svg>
  );
}
