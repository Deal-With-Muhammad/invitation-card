import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal";
import { site } from "@/lib/site";
import { usd, UNLOCK_PRICE_CENTS } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using Enveloved: visit limits, paying for unlimited visits, acceptable use, your content and liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="Enveloved is an independent online business run by its owner; it isn't a registered company yet. In these terms, “we” and “us” mean Enveloved and its owner. By using the site or publishing an invitation you agree to these terms."
    >
      <h2>What the service is</h2>
      <p>
        Enveloved lets you make an online invitation from a design, publish it at a link and send that link to your guests. You can use it without an account, or sign in with an emailed code to keep your invitations in one place.
      </p>

      <h2>Free, and provided as-is</h2>
      <p>
        Making and publishing an invitation is free. Each one includes 100 visits (80 for premium designs), and every opening of the link counts as one. When they&apos;re used up, guests see a message that the invitation is full instead of the card. You can buy unlimited visits for an invitation (see Payments below), or arrange it with us directly. Custom designs are arranged with us, and their price is agreed before work starts.
      </p>
      <p>
        We provide the service as it is, and can change it or stop it at any time. Please check your invitation before you send it, and keep your event details somewhere else as well.
      </p>

      <h2>Payments</h2>
      <p>
        Unlimited visits for one invitation cost {usd(UNLOCK_PRICE_CENTS.regular)} for a regular design or {usd(UNLOCK_PRICE_CENTS.premium)} for a premium design, as a one-time payment in US dollars. The amount the site shows in your own currency is an estimate; your bank decides the final amount. Prices can change, but a change never affects an invitation you&apos;ve already paid for.
      </p>
      <p>
        Payments are processed by Lemon Squeezy, the merchant of record, which also handles any sales tax or VAT, receipts and refunds. Its <a href="https://www.lemonsqueezy.com/buyer-terms" target="_blank" rel="noopener noreferrer">buyer terms</a> apply to the purchase as well as these terms. You don&apos;t need an account to pay: the payment belongs to the invitation&apos;s link, so anyone can pay for an invitation, and paying gives no other rights over it (it doesn&apos;t let you edit it).
      </p>
      <p>
        &ldquo;Unlimited&rdquo; means the invitation has no visit limit for as long as it stays on the site. It doesn&apos;t cover automated or abusive traffic, which we may block. If you change a paid invitation to another design, it stays unlimited. Refunds follow the <Link href="/refunds">Refund Policy</Link>. If we ever close Enveloved, we&apos;ll give at least 30 days&apos; notice on the site, and refund unlimited visits bought for events that haven&apos;t happened yet.
      </p>

      <h2>Acceptable use</h2>
      <p>Please don&apos;t use Enveloved to:</p>
      <ul>
        <li>do anything illegal, or deceive people (for example a fake event or a scam)</li>
        <li>harass, threaten or abuse anyone</li>
        <li>publish content you don&apos;t have the right to use, including other people&apos;s private details without their permission</li>
        <li>abuse the site: spam, attacks, getting around the limits, or trying to get in where you aren&apos;t meant to</li>
        <li>scrape it, or copy its designs and artwork out of the service</li>
      </ul>

      <h2>Your content</h2>
      <p>
        What you write on your invitation stays yours. You give us only the permission we need to run the service: to store it, show it to anyone with the link, make its preview image and keep it working. You&apos;re responsible for what you publish and for checking it&apos;s correct. Anyone with the link can see an invitation, and your private edit link lets whoever holds it change or delete it, so share it with care.
      </p>
      <p>The designs, artwork and site code remain ours or our licensors&apos;. You can use them for your invitations here.</p>

      <h2>Removing content and suspending accounts</h2>
      <p>
        We can remove an invitation or suspend an account that breaks these terms or that someone has reported with good reason, with or without notice. You can delete your own invitations at any time.
      </p>

      <h2>No warranties, and limited liability</h2>
      <p>
        We don&apos;t promise the service will always be available, free of errors, or that an invitation will open on every device or reach every guest. As far as the law allows, we give no warranties and we&apos;re not liable for any loss that comes from using the service, including a lost invitation or a guest missing an event. Nothing here takes away rights you have that the law says can&apos;t be removed.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the law of the country where Enveloved&apos;s owner lives. If you use the site as a consumer, you keep the protection of the mandatory consumer laws of the country where you live, and you can bring a claim in your local courts.
      </p>

      <h2>Contact</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> or message us on <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>. See also the <Link href="/privacy">Privacy Policy</Link> and the <Link href="/refunds">Refund Policy</Link>.
      </p>
    </LegalPage>
  );
}
