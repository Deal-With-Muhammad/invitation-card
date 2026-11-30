import type { Metadata } from "next";
import Link from "next/link";

import { LegalPage } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "The cookies and browser storage Enveloved uses: two sign-in cookies, your drafts and edit keys on your device, and what Google Maps and YouTube may set.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      intro="Enveloved uses very few cookies: none for advertising, none for tracking, and none at all for guests who only open an invitation. This page lists what the site keeps in your browser and why."
    >
      <h2>Cookies the site sets</h2>
      <p>Both are only set if you choose to sign in. They are needed for signing in to work, so there is no banner asking for consent.</p>
      <ul>
        <li>
          <strong>inv_code:</strong> set when you ask for a sign-in code. It remembers which email the code was sent to so the code can be checked, and it expires after a few minutes or as soon as you sign in.
        </li>
        <li>
          <strong>inv_session:</strong> keeps you signed in for 30 days. Signing out deletes it.
        </li>
      </ul>

      <h2>Storage on your device</h2>
      <p>These are kept in your browser&apos;s local storage, not sent to anyone, and removed when you clear your browser data:</p>
      <ul>
        <li>the invitation you are drafting, so it is still there if you close the page;</li>
        <li>the links and private edit keys of invitations you published from that browser, so you can edit them without an account;</li>
        <li>on an invitation with RSVP or wishes, a note that you have already replied;</li>
        <li>if you add ?dwm-ignore=1 to an address here, a note not to count your own visits in the analytics.</li>
      </ul>

      <h2>Analytics without cookies</h2>
      <p>
        Page views are counted without cookies and without storing anything on your device. Each visitor is counted once a day using a scrambled ID made from the IP address and browser details, which is kept for up to two days. The <Link href="/privacy">Privacy Policy</Link> says exactly what is recorded.
      </p>

      <h2>Cookies from other services</h2>
      <ul>
        <li>
          <strong>Google Maps:</strong> when an invitation shows a map, the map is loaded from Google, which may set its own cookies.
        </li>
        <li>
          <strong>YouTube:</strong> a few invitations play a song through YouTube&apos;s privacy-enhanced player, which may store data in your browser once playback starts.
        </li>
        <li>
          <strong>Lemon Squeezy:</strong> if you pay for unlimited visits, the checkout page belongs to Lemon Squeezy and uses the cookies it needs to take the payment and prevent fraud.
        </li>
      </ul>

      <h2>Your choices</h2>
      <p>
        You can block or delete cookies in your browser&apos;s settings. The site still works without them, except that you can&apos;t stay signed in. Clearing local storage removes your draft and the edit keys saved on that device, so keep your private edit link somewhere safe.
      </p>

      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${site.email}`}>{site.email}</a>. See also the <Link href="/privacy">Privacy Policy</Link> and the <Link href="/terms">Terms of Use</Link>.
      </p>
    </LegalPage>
  );
}
