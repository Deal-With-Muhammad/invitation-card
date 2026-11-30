import type { Metadata } from "next";
import Link from "next/link";

import { buildInfoJsonLd, jsonLdString } from "@/lib/seo";
import { site } from "@/lib/site";

const TITLE = `Contact ${site.name}`;
const DESCRIPTION = `How to reach ${site.name}: email ${site.email} or message us on WhatsApp. We usually reply within two working days.`;

export const metadata: Metadata = {
  title: "Contact",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
};

const link = "text-brand underline underline-offset-4";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildInfoJsonLd({ path: "/contact", name: TITLE, description: DESCRIPTION })) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-[13.5px] text-muted">
        <Link href="/" className="hover:text-ink">
          {site.name}
        </Link>{" "}
        / <span className="text-ink">Contact</span>
      </nav>
      <h1 className="font-serif text-[42px] leading-[1.06] sm:text-[52px]">Contact us</h1>
      <p className="mt-5 text-[17px] leading-relaxed text-muted">
        Questions about an invitation, a payment or a design are all welcome. We usually reply within two working days.
      </p>

      <dl className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2">
        <div className="border-t border-line pt-4">
          <dt className="text-[16px] font-medium">Email</dt>
          <dd className="mt-1 text-[15.5px] leading-relaxed text-muted">
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
            <span className="mt-1 block">The right place for anything that needs detail.</span>
          </dd>
        </div>
        <div className="border-t border-line pt-4">
          <dt className="text-[16px] font-medium">WhatsApp</dt>
          <dd className="mt-1 text-[15.5px] leading-relaxed text-muted">
            <a href={site.whatsapp} target="_blank" rel="noopener" className={link}>
              Message us on WhatsApp
            </a>
            <span className="mt-1 block">For a quick question while you are making an invitation.</span>
          </dd>
        </div>
      </dl>

      <section className="mt-14">
        <h2 className="font-serif text-[28px] leading-tight sm:text-[32px]">So we can help quickly</h2>
        <ul className="mt-4 list-disc space-y-2 ps-5 text-[16px] leading-relaxed text-muted">
          <li>If it is about an invitation you have published, include its link.</li>
          <li>If it is about a payment, include the email address you paid with. Please do not send card details.</li>
          <li>If something looks wrong on screen, tell us which phone or browser you are using.</li>
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-[28px] leading-tight sm:text-[32px]">Looking for something specific</h2>
        <ul className="mt-4 space-y-3 text-[16px] leading-relaxed text-muted">
          <li>
            <Link href="/custom" className={link}>
              Custom designs
            </Link>
            : ask for an invitation designed around your own event.
          </li>
          <li>
            <Link href="/pricing" className={link}>
              Pricing
            </Link>
            : what is free and what unlimited visits cost.
          </li>
          <li>
            <Link href="/refunds" className={link}>
              Refund Policy
            </Link>
            : when a payment can be refunded and how to ask.
          </li>
          <li>
            <Link href="/privacy" className={link}>
              Privacy Policy
            </Link>
            : what we store and how to have it removed.
          </li>
        </ul>
      </section>
    </main>
  );
}
