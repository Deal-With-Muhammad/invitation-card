import { buttonVariants } from "@heroui/styles";
import type { Metadata } from "next";
import Link from "next/link";

import { Faq } from "@/components/faq";
import { UNLOCK_PRICE_CENTS, usd } from "@/lib/pricing";
import { buildInfoJsonLd, jsonLdString } from "@/lib/seo";
import { site } from "@/lib/site";

const REG = usd(UNLOCK_PRICE_CENTS.regular);
const PREM = usd(UNLOCK_PRICE_CENTS.premium);

const TITLE = "Pricing";
const DESCRIPTION = `${site.name} is free to make, publish and share. Each invitation includes 100 visits (80 on premium designs); unlimited visits for one invitation are a one-time ${REG} or ${PREM}. No subscription.`;

export const metadata: Metadata = {
  title: "Pricing: Free to Make, One-Time Payment for Unlimited Visits",
  description: DESCRIPTION,
  alternates: { canonical: "/pricing" },
};

const PLANS = [
  {
    name: "Free",
    price: "US$0",
    note: "for every invitation",
    points: [
      "Every design, including the premium ones",
      "Publish and share with a short link and a QR code",
      "100 visits per invitation, or 80 on premium designs",
      "Edit it as often as you like after sharing",
      "No sign-up and no ads",
    ],
  },
  {
    name: "Unlimited visits",
    price: `${REG} or ${PREM}`,
    note: "once, for one invitation",
    points: [
      `${REG} for a regular design`,
      `${PREM} for a premium design, which has RSVP and a wishes wall`,
      "No visit limit for as long as the invitation stays on the site",
      "A one-time payment, not a subscription",
      "Message us on WhatsApp to get them",
    ],
  },
  {
    name: "Custom design",
    price: "Quoted",
    note: "before any work starts",
    points: [
      "An invitation designed around your own event",
      "Your colours, monogram, artwork or theme",
      "We reply with a direction and a price first",
      "Shared as a link and editable, like every other invitation",
    ],
  },
];

const FAQS = [
  {
    q: `Is ${site.name} really free?`,
    a: "Yes. You can make, publish and share an invitation without paying and without signing up, and there are no ads. Each invitation includes 100 visits, or 80 on premium designs. You only pay if you want that invitation to have unlimited visits.",
  },
  {
    q: "What counts as a visit?",
    a: "Every time the invitation's link is opened counts as one visit. A guest who opens it three times uses three. When the visits are used up, guests see a message that the invitation is full until unlimited visits are switched on.",
  },
  {
    q: "How much are unlimited visits?",
    a: `A one-time ${REG} for an invitation on a regular design, or ${PREM} on a premium design. The payment covers that one invitation.`,
  },
  {
    q: "Is it a subscription?",
    a: "No. It is a single payment for a single invitation. Nothing renews and there is nothing to cancel.",
  },
  {
    q: "How do I pay?",
    a: "Tap “Get unlimited visits” in the editor after publishing, on your invitations page, or on the page guests see when an invitation is full. It opens WhatsApp with a message to us that names your invitation; we reply with how to pay and switch on unlimited visits for you.",
  },
  {
    q: "Which currency is the price in?",
    a: "US dollars, the same in every country. The site may show an estimate in your own currency; your bank or card provider sets the final amount.",
  },
  {
    q: "Do RSVP and the wishes wall cost extra?",
    a: "No. They are part of the premium designs and free to use. Premium designs include 80 visits where the others include 100, and unlimited visits for them cost a little more.",
  },
  {
    q: "Can I get a refund?",
    a: "In some cases, for example if unlimited visits did not switch on or you paid by mistake and the invitation has not been opened since. The Refund Policy sets out the details.",
  },
  {
    q: "What does a custom design cost?",
    a: "It depends on the work. Tell us about your event on the Custom design page and we will reply with ideas and a price before any work starts.",
  },
];

const link = "text-brand underline underline-offset-4";

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(buildInfoJsonLd({ path: "/pricing", name: TITLE, description: DESCRIPTION, faqs: FAQS })) }} />
      <nav aria-label="Breadcrumb" className="mb-6 text-[13.5px] text-muted">
        <Link href="/" className="hover:text-ink">
          {site.name}
        </Link>{" "}
        / <span className="text-ink">Pricing</span>
      </nav>
      <h1 className="max-w-3xl font-serif text-[40px] leading-[1.06] text-balance sm:text-[54px]">Free to make. Pay once only if you need unlimited visits.</h1>
      <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted">
        Making, publishing and sharing an invitation costs nothing, with no sign-up and no ads. Each invitation includes 100 visits, or 80 on premium designs. If more guests than
        that will open it, unlimited visits for that invitation are a one-time {REG} for a regular design or {PREM} for a premium design. It is not a subscription.
      </p>

      <section className="mt-12 grid gap-4 md:grid-cols-3" aria-label="Prices">
        {PLANS.map((plan) => (
          <article key={plan.name} className="rounded-3xl bg-paper-2 p-6 sm:p-7">
            <h2 className="text-[16px] font-medium">{plan.name}</h2>
            <p className="mt-3 font-serif text-[34px] leading-none">{plan.price}</p>
            <p className="mt-1.5 text-[14.5px] text-muted">{plan.note}</p>
            <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-[15px] leading-relaxed text-muted">
              {plan.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/templates" className={buttonVariants({ size: "lg" })}>
          Start with a design
        </Link>
        <Link href="/custom" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Ask about a custom design
        </Link>
      </div>

      <section className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-serif text-[30px] leading-tight sm:text-[36px]">How visits work</h2>
        </div>
        <div className="max-w-2xl space-y-4 text-[16px] leading-relaxed text-muted">
          <p>
            A visit is one opening of your invitation&apos;s link. The count belongs to the invitation, so a second invitation starts again with its own 100 or 80.
          </p>
          <p>
            For a small gathering the included visits are often enough. For a wedding, allow for guests opening the invitation more than once: to check the time, to find the
            map on the day, or to show someone else.
          </p>
          <p>
            If the visits run out, guests see a message that the invitation is full. Nothing is lost: once unlimited visits are switched on, the same link opens again for
            everyone.
          </p>
        </div>
      </section>

      <section className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="font-serif text-[30px] leading-tight sm:text-[36px]">Questions</h2>
        <Faq faqs={FAQS} />
      </section>

      <p className="mt-12 max-w-2xl text-[15.5px] leading-relaxed text-muted">
        The full conditions are in the{" "}
        <Link href="/terms" className={link}>
          Terms of Use
        </Link>{" "}
        and the{" "}
        <Link href="/refunds" className={link}>
          Refund Policy
        </Link>
        . For anything else, write to{" "}
        <a href={`mailto:${site.email}`} className={link}>
          {site.email}
        </a>
        .
      </p>
    </main>
  );
}
