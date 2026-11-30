import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal";
import { DWM_ORIGIN } from "@/lib/dwm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Enveloved collects, who can see an invitation, which services handle the data and how to have it removed.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="Enveloved is an independent online business run by its owner; it isn't a registered company yet. For data protection law, the owner is the controller of the personal data described here. This page says plainly what the site collects and what happens to it."
    >
      <h2>How to contact us</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a> or message us on <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
      </p>

      <h2>What we collect, and why</h2>
      <ul>
        <li>
          <strong>Your invitation:</strong> everything you type or choose when you publish, such as names, parents&apos; names, hosts, dates, venues, addresses, map links, messages, contact names and phone numbers, and your design choices. We store it so that guests can open it and you can edit it. If your design has a photo, the photo you choose is uploaded, shrunk in your browser first, and can be opened by anyone who has its address.
        </li>
        <li>
          <strong>Where it was made:</strong> the country and city our hosting provider works out from your IP address, saved with the invitation.
        </li>
        <li>
          <strong>Accounts (optional):</strong> your email address, which invitations are yours, and when you signed up and last signed in. You don&apos;t need an account. If you sign in, we use your email to send sign-in codes.
        </li>
        <li>
          <strong>Guest visits:</strong> each time an invitation is opened we count one visit against its limit and record the time, approximate location (country, region and city, from the host), device type (phone, tablet or desktop) and where the link was tapped (for example WhatsApp, or a website&apos;s address). Guests don&apos;t sign in, and we don&apos;t save their IP address with the visit.
        </li>
        <li>
          <strong>Guest replies (designs with RSVP or wishes):</strong> what a guest types when they reply: their name, whether they&apos;re coming, how many, which events, and optionally a phone number and a note, or their name and a wish. Only the host (with the private replies link) and we can see RSVPs. Wishes show on the invitation unless the host hides them.
        </li>
        <li>
          <strong>Payments:</strong> if you pay for unlimited visits, Lemon Squeezy tells us the order number, which invitation it&apos;s for, the amount and currency, its status (paid or refunded), and the buyer&apos;s name and email address. We keep that to match the payment to the invitation, help with refunds and keep accounts. Your card or payment details go only to Lemon Squeezy and its payment partners, never to us. Before you pay, the site uses your country (from your IP address, worked out by our host) to show the price in your currency; it isn&apos;t stored.
        </li>
        <li>
          <strong>Limits against abuse:</strong> short-lived counters that contain your IP address, and your email address when you ask for a sign-in code.
        </li>
        <li>
          <strong>Site analytics:</strong> a cookie-free analytics script, which the owner also runs on other sites, counts page views on every page here, including invitations. It records the page address, where you came from, the address of links you click to leave the site, your country, and your device type, browser and operating system. It uses a scrambled daily ID, made from your IP address and browser details and kept for up to two days, to count each visitor once a day.
        </li>
        <li>
          <strong>Custom design requests:</strong> the form on the custom page sends nothing itself. It opens WhatsApp or your email app with your message filled in.
        </li>
      </ul>

      <h2>Who can see an invitation</h2>
      <ul>
        <li>Anyone with the link can open it. There&apos;s no password. Search engines are asked not to index it, and it isn&apos;t in the site&apos;s gallery or sitemap.</li>
        <li>
          The link preview in WhatsApp and other apps shows the names, the date and sometimes the venue.
        </li>
        <li>
          <strong>Public stats:</strong> the analytics numbers are public on a <a href={`${DWM_ORIGIN}/stats/invite`} rel="noopener">stats page</a>. Its lists of top pages and links clicked can show an invitation&apos;s address, which often contains the names, and the map links guests tap.
        </li>
        <li>
          Normally only you can edit it, using your private edit link or your account. If you turn on open editing, anyone who opens its edit address can change it.
        </li>
        <li>We can see every invitation, its visit numbers and the email of the account it belongs to, because we run the site. We use that to run it, help people and deal with abuse.</li>
      </ul>
      <p>
        If you put other people&apos;s details on an invitation, please make sure they&apos;re happy with that. If you appear on an invitation and want something removed, contact us.
      </p>

      <h2>Who it&apos;s shared with</h2>
      <p>There are no ads on this site. These services handle data for it:</p>
      <ul>
        <li><strong>Supabase</strong> stores invitations, uploaded photos, guest replies, payment records, accounts, visit records and limit counters.</li>
        <li><strong>Cloudflare</strong> hosts this site and handles its traffic. It receives visitors&apos; IP addresses and browser details, works out their approximate location, and may keep them in its logs. It also sends the sign-in emails and forwards email sent to {site.email}.</li>
        <li><strong>Lemon Squeezy</strong> (and the payment companies it works with, such as Stripe and PayPal) runs the checkout when you pay for unlimited visits. It is the merchant of record for the sale and collects your name, email, billing country and payment details under its own <a href="https://www.lemonsqueezy.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>.</li>
        <li><strong>Google (Gmail)</strong> holds email you send us, and delivers sign-in emails on days when Cloudflare can&apos;t.</li>
        <li><strong>Vercel and Upstash</strong> host the analytics script and its database, which receive the page view data above.</li>
        <li><strong>Google Maps</strong> loads inside an invitation when it shows a map, and receives the venue, the guest&apos;s IP address and browser details. Google may also use its own cookies there.</li>
        <li><strong>YouTube</strong> loads on an invitation only if it has been set up to play a song at the host&apos;s request, using YouTube&apos;s privacy-enhanced address. YouTube receives the guest&apos;s IP address and browser details.</li>
        <li><strong>Google Fonts</strong> supplies letter shapes for link preview images. Our server sends the words drawn on the image (names, date, venue), not anyone&apos;s IP address. Fonts on the pages themselves come from this site.</li>
      </ul>
      <p>
        These companies can run their servers outside your own country, and each has its own privacy policy. Buttons for Google Maps, Waze, Google Calendar, WhatsApp and phone calls only take you to those services when you tap them. We may also share information if the law requires us to.
      </p>

      <h2>Cookies and browser storage</h2>
      <ul>
        <li><strong>Cookies:</strong> if you sign in, one cookie remembers the code you asked for (for a few minutes) and another keeps you signed in (for 30 days). The site sets no other cookies, and none for guests. Google Maps and YouTube may set their own, as above. The <Link href="/cookies">Cookie Policy</Link> lists each one.</li>
        <li><strong>Your browser&apos;s local storage:</strong> the invitation you&apos;re drafting and, for invitations you published in that browser, their links and private edit keys. Clearing your browser data removes them, so keep your edit link somewhere safe.</li>
        <li>If you add ?dwm-ignore=1 to an address here, local storage also remembers not to count your visits in that browser.</li>
      </ul>

      <h2>How long it&apos;s kept</h2>
      <p>
        There&apos;s no automatic deletion: invitations and their visit records stay after the event, until you delete the invitation or we remove it. Deleting an invitation deletes its visit records and guest replies. Payment records are kept even if the invitation is deleted, for as long as tax and accounting rules need (usually up to 7 years). Accounts stay until you ask us to delete them; deleting an account doesn&apos;t delete its invitations unless you ask for that too. Limit counters are cleared from time to time once they&apos;re a day past expiry. The daily analytics ID lasts up to two days, while the analytics totals have no end date. Providers may keep logs and backups for their own periods, and email stays until we delete it.
      </p>

      <h2>Security</h2>
      <p>
        The site runs over HTTPS. Sign-in uses emailed codes, so there&apos;s no password to leak. Edit keys are stored only as hashes on the server. Browsers don&apos;t talk to the database directly; everything goes through the site&apos;s server. Requests are limited to slow down abuse. That said, an invitation is readable by anyone who has its link, this is a small independent service, and it has no security certification or independent audit. No online service can promise perfect security. If a breach affected you, we&apos;d tell you and do what the law requires.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask us for a copy of your data, and ask us to correct or delete it. You can delete your own invitations in the editor, and for anything else email <a href={`mailto:${site.email}`}>{site.email}</a>. Depending on where you live, data protection law gives you further rights: in the EU and UK, the GDPR also lets you object to or restrict how your data is used, take your data elsewhere, and complain to your data protection authority. We don&apos;t sell personal data.
      </p>

      <h2>Children</h2>
      <p>Enveloved isn&apos;t for children under 13. A parent can make an invitation for a child&apos;s party. If a child under 13 has given us their details, tell us and we&apos;ll delete them.</p>

      <h2>Changes</h2>
      <p>
        If what the site does changes, we&apos;ll update this page and the date at the top. See also the <Link href="/terms">Terms of Use</Link>, the <Link href="/refunds">Refund Policy</Link> and the <Link href="/cookies">Cookie Policy</Link>.
      </p>
    </LegalPage>
  );
}
