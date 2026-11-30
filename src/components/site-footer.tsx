import Link from "next/link";

import { GUIDE_LIST } from "@/lib/guides";
import { PAGE_LIST } from "@/lib/pages";
import { site } from "@/lib/site";

import { Logo } from "./logo";
import { VisitCounter } from "./visit-counter";

const link = "transition-colors hover:text-ink";

/** Landing pages shown in the footer; the rest are linked from /invitations. */
const FOOTER_PAGES = PAGE_LIST.filter((p) => p.footer);

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-paper-2/60">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-[14px] leading-relaxed text-muted">
            Invitations that open like a letter and travel as a link. Free to make, no sign-up, no ads.
          </p>
          <p className="text-[13px] text-muted">
            <a className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </p>
        </div>
        <nav aria-label="Invitations" className="space-y-2.5 text-[14px] text-muted">
          <p className="font-medium text-ink">Invitations</p>
          <Link className={`block ${link}`} href="/templates">
            All designs
          </Link>
          {FOOTER_PAGES.map((p) => (
            <Link key={p.slug} className={`block ${link}`} href={`/${p.slug}`}>
              {p.label}
            </Link>
          ))}
          <Link className={`block ${link}`} href="/invitations">
            Every occasion
          </Link>
        </nav>
        <nav aria-label="Guides" className="space-y-2.5 text-[14px] text-muted">
          <p className="font-medium text-ink">Guides</p>
          {GUIDE_LIST.slice(0, 6).map((g) => (
            <Link key={g.slug} className={`block ${link}`} href={`/guides/${g.slug}`}>
              {g.label}
            </Link>
          ))}
          <Link className={`block ${link}`} href="/guides">
            All guides
          </Link>
        </nav>
        <nav aria-label="Enveloved" className="space-y-2.5 text-[14px] text-muted">
          <p className="font-medium text-ink">{site.name}</p>
          <Link className={`block ${link}`} href="/about">
            About
          </Link>
          <Link className={`block ${link}`} href="/pricing">
            Pricing
          </Link>
          <Link className={`block ${link}`} href="/custom">
            Custom design
          </Link>
          <Link className={`block ${link}`} href="/contact">
            Contact
          </Link>
          <Link className={`block ${link}`} href="/privacy">
            Privacy Policy
          </Link>
          <Link className={`block ${link}`} href="/terms">
            Terms of Use
          </Link>
          <Link className={`block ${link}`} href="/refunds">
            Refund Policy
          </Link>
          <Link className={`block ${link}`} href="/cookies">
            Cookie Policy
          </Link>
        </nav>
      </div>
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-3 gap-y-1 px-4 pb-8 text-[12px] text-muted sm:px-6">
        <span>© 2026 {site.name}</span>
        <span aria-hidden>·</span>
        <span>Updated {site.updated.label}</span>
        <VisitCounter />
      </div>
    </footer>
  );
}
