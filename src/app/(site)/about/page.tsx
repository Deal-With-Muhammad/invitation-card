import { buttonVariants } from "@heroui/styles";
import type { Metadata } from "next";
import Link from "next/link";

import { CATALOG } from "@/invite/templates/catalog";
import { LANGS } from "@/invite/types";
import { buildInfoJsonLd, jsonLdString } from "@/lib/seo";
import { site } from "@/lib/site";

const TITLE = `About ${site.name}`;
const DESCRIPTION = `${site.name} makes online invitations for weddings and other celebrations: animated designs you fill in yourself and send as one link. What it is, how it works and who is behind it.`;

export const metadata: Metadata = {
  title: "About",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
};

const DIFFERENT = [
  ["It opens like a film", "Guests tap a cover with your names and an envelope unseals, doors swing or curtains part. Most designs open with a short filmed sequence."],
  ["Every event on one link", "A welcome dinner, the ceremony and the reception each get their own date, time, venue and map, on the same invitation."],
  [`${LANGS.length} languages`, "English, Spanish, French, Portuguese, Arabic, Turkish, Persian, Urdu, Hindi, Bengali, Bahasa Melayu and Bahasa Indonesia. Guests can switch between the ones you choose."],
  ["You can edit it after sending", "A private edit link lets you change anything later. The link your guests already have shows the new version."],
];

export default function AboutPage() {
  const [pick, fill, send] = site.howTo.steps;
  return (
    <main className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildInfoJsonLd({ path: "/about", name: TITLE, description: DESCRIPTION })) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-[13.5px] text-muted">
        <Link href="/" className="hover:text-ink">
          {site.name}
        </Link>{" "}
        / <span className="text-ink">About</span>
      </nav>
      <h1 className="font-serif text-[42px] leading-[1.06] text-balance sm:text-[52px]">About {site.name}</h1>
      <p className="mt-5 text-[17px] leading-relaxed text-muted">
        {site.name} is an online invitation maker. You choose one of {CATALOG.length} animated designs, type your names, dates and venues, and get one link to send to your guests by
        WhatsApp, text or email. They tap it and the invitation opens on their phone, with a countdown, the map, every event and a button to add it to their calendar. Guests need
        no app and no account, and you need no sign-up to start.
      </p>
      <p className="mt-4 text-[17px] leading-relaxed text-muted">
        Weddings are what most people use it for, along with engagements, save the dates and receptions. The same designs and tools work for birthdays, baby showers,
        anniversaries, graduations, housewarmings and parties.
      </p>

      <section className="mt-14">
        <h2 className="font-serif text-[30px] leading-tight sm:text-[34px]">How it works</h2>
        <ol className="mt-6 space-y-5">
          {[pick, fill, send].map((s, i) => (
            <li key={s.name} className="grid grid-cols-[32px_1fr] gap-3">
              <span className="grid size-7 place-items-center rounded-full bg-paper-2 text-[13px] font-semibold">{i + 1}</span>
              <span>
                <span className="block text-[16.5px] font-medium">{s.name}</span>
                <span className="mt-0.5 block text-[15.5px] leading-relaxed text-muted">{s.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-[30px] leading-tight sm:text-[34px]">What makes these invitations different</h2>
        <dl className="mt-6 grid gap-x-12 gap-y-6 sm:grid-cols-2">
          {DIFFERENT.map(([t, d]) => (
            <div key={t} className="border-t border-line pt-4">
              <dt className="text-[16px] font-medium">{t}</dt>
              <dd className="mt-1 text-[15px] leading-relaxed text-muted">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-[30px] leading-tight sm:text-[34px]">What it does not do</h2>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">
          {site.name} makes the invitation and gives you the link. It does not print or post paper cards, keep your guest list, or send messages and reminders to guests for you;
          the sending stays with you. Guests can reply through an RSVP form on premium designs, and through contact buttons on the others.
        </p>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-[30px] leading-tight sm:text-[34px]">What it costs</h2>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">
          Making, publishing and sharing an invitation is free, and there are no ads. Each invitation includes a set number of visits, and unlimited visits for one invitation are
          a small one-time payment. The details are on the{" "}
          <Link href="/pricing" className="text-brand underline underline-offset-4">
            pricing page
          </Link>
          .
        </p>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-[30px] leading-tight sm:text-[34px]">Who is behind it</h2>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">
          {site.name} is a small independent business that designs and builds online invitations. It runs entirely online and serves hosts in any country.
        </p>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">
          You can reach us at{" "}
          <a href={`mailto:${site.email}`} className="text-brand underline underline-offset-4">
            {site.email}
          </a>{" "}
          or through the{" "}
          <Link href="/contact" className="text-brand underline underline-offset-4">
            contact page
          </Link>
          . If you want a design made around your own event, see{" "}
          <Link href="/custom" className="text-brand underline underline-offset-4">
            custom designs
          </Link>
          .
        </p>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/templates" className={buttonVariants({ size: "lg" })}>
          Browse the designs
        </Link>
        <Link href="/invitations" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Invitations by occasion
        </Link>
      </div>
    </main>
  );
}
