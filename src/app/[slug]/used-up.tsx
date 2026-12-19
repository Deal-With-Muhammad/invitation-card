import Link from "next/link";

import { UnlockButton } from "@/components/unlock";
import { PAY_ONLINE } from "@/lib/pricing";
import { site } from "@/lib/site";

/** Shown to everyone once an invitation has used all its visits. */
export function VisitsUsedUp({ slug, limit, template }: { slug: string; limit: number; template: string }) {
  const ask = `Hi, my Enveloved invitation (${site.host}/${slug}) has used its ${limit} visits. I'd like unlimited visits.`;
  return (
    <main className="grid min-h-dvh place-items-center bg-deep px-6 py-10 text-center text-ivory">
      <div className="w-full max-w-sm rounded-[28px] border border-gold/60 p-8">
        <h1 className="font-serif text-[30px] leading-tight font-light tracking-wide uppercase">This invitation is full</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ivory/80">It has been opened {limit} times, which is all the visits it includes.</p>
        <p className="mt-4 text-[15px] leading-relaxed text-ivory/80">Made this invitation? Get unlimited visits and it opens again for every guest, on the same link.</p>
        <div className="mt-6">
          <UnlockButton slug={slug} template={template} tone="dark" />
        </div>

        <p className="mt-7 text-[14px] leading-relaxed text-ivory/75">
          {PAY_ONLINE ? "Rather talk first, or want a custom design? Message us." : "Prefer email, or want a custom design? Write to us."}
        </p>
        <div className="mt-3 grid gap-2.5">
          {PAY_ONLINE && (
            <a
              href={`${site.whatsapp}?text=${encodeURIComponent(ask)}`}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-gold-light/70 px-5 py-3 text-[15px] text-ivory"
            >
              Message us on WhatsApp
            </a>
          )}
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(`Unlimited visits for /${slug}`)}&body=${encodeURIComponent(ask)}`}
            className="rounded-full border border-gold-light/40 px-5 py-3 text-[15px] text-ivory/90"
          >
            {site.email}
          </a>
        </div>
        <p className="mt-6 text-[13px] leading-relaxed text-ivory/60">
          See the{" "}
          <Link href="/refunds" className="text-gold-light underline underline-offset-4">
            refund policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="text-gold-light underline underline-offset-4">
            terms
          </Link>
          . Your invitations:{" "}
          <Link href="/my" className="text-gold-light underline underline-offset-4">
            My invitations
          </Link>
        </p>
      </div>
    </main>
  );
}
