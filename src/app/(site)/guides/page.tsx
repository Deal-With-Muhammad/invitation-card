import type { Metadata } from "next";
import Link from "next/link";

import { OccasionLinks } from "@/components/sections";
import { GUIDE_LIST } from "@/lib/guides";
import { buildInfoJsonLd, jsonLdString } from "@/lib/seo";
import { site } from "@/lib/site";

const TITLE = "Invitation Guides: Wording, Timing and Etiquette";
const DESCRIPTION = "Practical guides to wedding invitations: what to write, when to send them, what to include, how to ask for replies and how to word the dress code, with examples to copy.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildInfoJsonLd({ path: "/guides", name: "Guides", description: DESCRIPTION })) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-[13.5px] text-muted">
        <Link href="/" className="hover:text-ink">
          {site.name}
        </Link>{" "}
        / <span className="text-ink">Guides</span>
      </nav>
      <h1 className="font-serif text-[40px] leading-[1.06] text-balance sm:text-[52px]">Guides to getting the invitation right</h1>
      <p className="mt-5 text-[17px] leading-relaxed text-muted">
        What to write, when to send it and what guests need to know. Each guide answers one question, with wording you can copy into your own invitation.
      </p>

      <ul className="mt-10 divide-y divide-line border-y border-line">
        {GUIDE_LIST.map((g) => (
          <li key={g.slug}>
            <Link href={`/guides/${g.slug}`} className="group block py-5">
              <h2 className="font-serif text-[23px] leading-snug group-hover:text-brand">{g.title}</h2>
              <p className="mt-1.5 text-[15.5px] leading-relaxed text-muted">{g.description}</p>
            </Link>
          </li>
        ))}
      </ul>

      <section className="mt-14">
        <p className="mb-3 text-[14px] text-muted">Make an invitation for</p>
        <OccasionLinks />
      </section>
    </main>
  );
}
