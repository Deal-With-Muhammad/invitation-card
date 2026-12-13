"use client";

import { useEffect } from "react";

import type { Resolved } from "@/invite/resolve";
import { Countdown } from "@/invite/runtime/client-bits";
import { Invitation } from "@/invite/runtime/invitation";
import { Names } from "@/invite/runtime/sections";
import { nacre } from "@/invite/templates/nacre";
import { Scratch } from "@/invite/templates/nacre/scratch";
import { Initials } from "@/invite/templates/painted/kit";
import type { CoverProps, HeroProps, Template } from "@/invite/templates/types";
import type { InviteData } from "@/invite/types";

import "./invite.css";

// Custom invitation: the wedding of Iqra & Waqar, Lahore, on the Nacre design. The client
// liked Nacre as it is and asked for it with their own wording, in two links:
//
//   /iqra-and-waqar   for family: the Barat on 2 January and the Walima on 3 January 2027
//   /iqra-weds-waqar  for relatives and friends invited to the Barat only
//
// The two are the same page except for the date behind the pearl medallion, the Walima
// page (family only) and the line under the closing seal. Everything Nacre draws itself
// (envelope film, card, countdown, venue, programme, contacts) comes from DATA below; the
// sections written here are the ones whose wording Nacre's own could not carry.

const A = "/art/nacre";

const WALIMA = {
  day: "Sunday, 3 January 2027",
  time: "1:00 PM – 4:00 PM",
  venue: "Qasar-e-Noor",
  address: "Khursheed Alam Road, near Polo Ground, Cantt, Lahore",
  maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Qasar-e-Noor, Khursheed Alam Road, Cantt, Lahore"),
};

const DATA: InviteData = {
  v: 1,
  template: "nacre",
  occasion: "wedding",
  look: { palette: "main", colors: null, namesFont: "", opening: true },
  lang: "en",
  langs: ["en"],
  bismillah: "none",
  salam: false,
  title: null,
  hosts: "Mr. & Mrs. Toqeer",
  inviteLine: "warmly invite you and your family to celebrate the wedding of their youngest daughter",
  people: [
    { name: "Iqra", full: "Iqra", relation: "none", parents: "" },
    { name: "Waqar", full: "Waqar", relation: "none", parents: "" },
  ],
  milestone: "",
  message: "With hearts full of gratitude, we would be honoured to have you with us as two families become one. Please join us for an afternoon of love, laughter and blessings.",
  events: [
    {
      id: "barat",
      title: "",
      date: "2027-01-02",
      start: "12:30",
      end: "15:30",
      venue: "Viceroy by Mughal-e-Azam",
      address: "adjacent KIA Motors, near DHA EME, Lahore",
      mapUrl: "https://maps.app.goo.gl/LzHAVvgpGd6pfb7B9",
      note: "",
    },
  ],
  timeZone: "Asia/Karachi",
  schedule: [
    { time: "12:30 PM", title: "Welcome" },
    { time: "1:00 PM", title: "Nikkah Ceremony" },
    { time: "2:00 PM", title: "Lunch" },
    { time: "3:30 PM", title: "Rukhsati" },
  ],
  dress: { title: null, note: null, colors: [] },
  contacts: [
    { name: "Arslan Toqeer", phone: "+92 345 4151985" },
    { name: "Usman Mumtaz", phone: "+92 333 4168727" },
  ],
  prayer: { text: null, arabic: null },
  gifts: { title: null, note: null },
  details: [],
  closing: null,
  show: { countdown: true, calendar: true, map: true, schedule: true, dress: false, contacts: true, prayer: false, gifts: true, hijri: false, rsvp: false, wishes: false },
  music: { on: true, track: "piano" },
  autoScroll: { on: false, speed: 2 },
};

// The card itself says only "Viceroy" under the time; the venue page gives the full name.
const short = (r: Resolved): Resolved => (r.main ? { ...r, main: { ...r.main, venue: "VICEROY" } } : r);
const NacreHero = nacre.Hero;
const NacreCover = nacre.Cover!;
const Hero = (p: HeroProps) => <NacreHero {...p} r={short(p.r)} />;
const Cover = (p: CoverProps) => <NacreCover {...p} r={short(p.r)} />;

/** Nacre's countdown and pearl medallion; the family card's medallion hides both days. */
function countdown(both: boolean) {
  return function CountdownSec({ r }: { r: Resolved }) {
    const e = r.main;
    if (!e?.start) return null;
    return (
      <>
        <section className="inv-sec nc-count" data-sec="countdown">
          <h2 className="nc-serif rv">{r.t.countdownTitle}</h2>
          <div className="nc-plaque rv">
            <Countdown target={e.start} t={r.t} />
          </div>
          <p className="nc-script nc-count-note rv">{r.t.saveTheDate}</p>
        </section>
        <section className="inv-sec nc-shell" aria-label={r.t.saveTheDate}>
          <Scratch label="Scratch to reveal">
            <span className="nc-sc-sm">{both ? "Sat & Sun" : e.weekday}</span>
            <strong className={`nc-sc-day${both ? " iw-two" : ""}`}>{both ? "2 – 3" : e.day}</strong>
            <span className="nc-sc-sm">{e.month}</span>
            <span className="nc-sc-yr">{e.year}</span>
          </Scratch>
        </section>
      </>
    );
  };
}

/** Family card only: the Walima, in the carved leaf frame. */
function WalimaSec() {
  return (
    <section className="inv-sec nc-stay iw-walima" data-sec="details">
      <h2 className="nc-script nc-float-h rv">Walima Ceremony</h2>
      <div className="nc-leaf rv">
        <p className="nc-when">
          {WALIMA.day}
          <span>{WALIMA.time}</span>
        </p>
        <h3 className="nc-serif iw-venue">{WALIMA.venue}</h3>
        <p className="nc-caps iw-addr">{WALIMA.address}</p>
      </div>
      <div className="inv-actions rv">
        <a className="inv-btn" href={WALIMA.maps} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M12 21s-7-6.3-7-11.5A7 7 0 0 1 19 9.5C19 14.7 12 21 12 21Z" />
            <circle cx="12" cy="9.5" r="2.5" />
          </svg>
          Google Maps
        </a>
      </div>
    </section>
  );
}

function closing(both: boolean) {
  return function ClosingSec({ r }: { r: Resolved }) {
    return (
      <footer className="inv-sec nc-close" data-sec="closing">
        <span className="nc-close-seal rv" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${A}/seal.webp`} alt="" loading="lazy" draggable={false} />
          <Initials r={r} />
        </span>
        {r.closing && <p className="nc-note nc-close-text rv">{r.closing}</p>}
        <Names r={r} as="p" className="nc-script nc-close-names rv" />
        <p className="nc-caps nc-close-meta rv">{both ? "2 & 3 January 2027 · Lahore" : "2 January 2027 · Viceroy, Lahore"}</p>
      </footer>
    );
  };
}

const design = (both: boolean): Template => ({
  ...nacre,
  Hero,
  Cover,
  sections: { ...nacre.sections, countdown: countdown(both), details: WalimaSec, closing: closing(both) },
  order: ["countdown", "invite", "events", "schedule", "details", "gifts", "contacts", "closing"],
});

const FAMILY = design(true);
const BARAT = design(false);
// The Walima page shows when the invitation has a details block.
const FAMILY_DATA: InviteData = { ...DATA, details: [{ title: "Walima Ceremony", text: WALIMA.day, mapUrl: "" }] };

// Slugs already counted in this page load (a remount must not count twice).
const counted = new Set<string>();

function Card({ slug, both }: { slug: string; both: boolean }) {
  useEffect(() => {
    if (counted.has(slug)) return;
    counted.add(slug);
    fetch(`/api/invites/${slug}/view`, {
      method: "POST",
      keepalive: true,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ref: document.referrer }),
    }).catch(() => {});
  }, [slug]);
  return <Invitation data={both ? FAMILY_DATA : DATA} template={both ? FAMILY : BARAT} />;
}

/** Barat and Walima, for family. */
export const Family = () => <Card slug="iqra-and-waqar" both />;
/** Barat only, for relatives and friends. */
export const Barat = () => <Card slug="iqra-weds-waqar" both={false} />;
