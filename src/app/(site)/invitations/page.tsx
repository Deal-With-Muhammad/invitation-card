import type { Metadata } from "next";
import Link from "next/link";

import { CATALOG } from "@/invite/templates/catalog";
import { GUIDE_LIST } from "@/lib/guides";
import { PAGE_LIST, type LandingGroup } from "@/lib/pages";
import { buildInfoJsonLd, jsonLdString } from "@/lib/seo";
import { site } from "@/lib/site";

const TITLE = "Invitations for Every Occasion";
const DESCRIPTION = "Online invitations for weddings, save the dates, receptions, engagements, birthdays, baby showers, anniversaries, graduations and more. Pick an occasion and start with a design.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/invitations" },
};

const GROUPS: { id: LandingGroup; heading: string; intro: string }[] = [
  { id: "wedding", heading: "Weddings", intro: "From the save the date to the reception, on one link or several." },
  { id: "celebration", heading: "Other celebrations", intro: "Birthdays, new babies, new homes and every other reason to gather." },
  { id: "tradition", heading: "By tradition", intro: "Hindu, Christian and Muslim wording: the blessing at the top, a verse or prayer, and the ceremonies of each." },
];

export default function InvitationsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildInfoJsonLd({ path: "/invitations", name: TITLE, description: DESCRIPTION })) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-[13.5px] text-muted">
        <Link href="/" className="hover:text-ink">
          {site.name}
        </Link>{" "}
        / <span className="text-ink">Invitations</span>
      </nav>
      <h1 className="max-w-3xl font-serif text-[40px] leading-[1.06] text-balance sm:text-[54px]">Invitations for every occasion</h1>
      <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">
        Every invitation is made the same way: choose a design, add your details and share one link. Pick your occasion below to see the designs that suit it and the wording that
        comes with it, or{" "}
        <Link href="/templates" className="text-brand underline underline-offset-4">
          browse all {CATALOG.length} designs
        </Link>
        .
      </p>

      {GROUPS.map((g) => (
        <section key={g.id} id={g.id} className="mt-14 scroll-mt-6 border-t border-line pt-10">
          <h2 className="font-serif text-[30px] leading-tight sm:text-[34px]">{g.heading}</h2>
          <p className="mt-1 text-[15.5px] text-muted">{g.intro}</p>
          <ul className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {PAGE_LIST.filter((p) => p.group === g.id).map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="group block">
                  <span className="block text-[17px] font-medium group-hover:text-brand">{p.label}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-muted">{p.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="mt-14 grid gap-10 border-t border-line pt-10 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-[26px] leading-tight">All the designs</h2>
          <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-muted">
            Prefer to choose by look? The gallery shows every design, and each one can be watched from its opening to its last line before you start.
          </p>
          <p className="mt-3 text-[15.5px]">
            <Link href="/templates" className="text-brand underline underline-offset-4">
              Browse the designs
            </Link>
          </p>
        </div>
        <div>
          <h2 className="font-serif text-[26px] leading-tight">Guides</h2>
          <p className="mt-2 max-w-md text-[15.5px] leading-relaxed text-muted">What to write, when to send it and how to ask for replies, with wording you can copy.</p>
          <ul className="mt-3 space-y-1.5 text-[15.5px]">
            {GUIDE_LIST.slice(0, 4).map((g) => (
              <li key={g.slug}>
                <Link href={`/guides/${g.slug}`} className="text-brand underline underline-offset-4">
                  {g.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/guides" className="text-brand underline underline-offset-4">
                All guides
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
