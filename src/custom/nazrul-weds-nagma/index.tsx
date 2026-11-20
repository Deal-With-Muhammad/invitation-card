"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { FONT_VARS } from "@/invite/fonts";
import { YouTubeSong } from "@/invite/runtime/youtube-song";

import "./invite.css";

// Custom invitation for the Walima of Shaikh Nazrul Islam & Nagma Parveen
// (Thursday 31 December 2026, 8–11 pm, Pearl Banquet, Mazgaon, Mumbai), hosted by
// Mr. & Mrs. Mohd. Shamim Akhtar. Made to match a blush embossed-paper Nikah invite
// the client sent: a blush envelope of blind-embossed botanical paper with a rose-gold
// wax seal; the flap lifts, the letter rises and the page opens on a rose-and-chiffon
// garden arch, then the blessings, the couple, the Walima card, a countdown and the
// compliments. Both pictures are our own (Google Flow stills). The music is the
// "Tu Kuja Man Kuja" instrumental the reference plays, through YouTube's player.
// The "nwn-" class prefix keeps clear of ad-blocker rules.

const SLUG = "nazrul-weds-nagma";
const DIR = `/custom/${SLUG}`;

/** YouTube video played on repeat once the envelope is tapped. */
const SONG = { video: "8edyGrZSvJA" };

/** Walima start, India time. */
const STARTS = "2026-12-31T20:00:00+05:30";

const VENUE = {
  name: "Pearl Banquet",
  address: "Ground Floor, Plot 41/45, Sant Savata Mali Marg, Opp. Piramal Aranya, Mustafa Bazar, Mazgaon, Mumbai - 400 010",
  maps: "https://maps.app.goo.gl/EQTmtEEPys9UTck1A",
};

const CALENDAR =
  "https://calendar.google.com/calendar/render?action=TEMPLATE" +
  `&text=${encodeURIComponent("Walima — Nazrul & Nagma")}` +
  "&dates=20261231T143000Z%2F20261231T173000Z" +
  `&location=${encodeURIComponent(`${VENUE.name}, Mazgaon, Mumbai 400010`)}`;

const BLESSINGS = ["Mrs. & Mr. Shamim Akhtar", "Mrs. & Mr. Rafique Ansari"];

type Phase = "closed" | "opening" | "open";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Counted once per page load (React's dev double effect would count twice).
let counted = false;

export function Invite() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [muted, setMuted] = useState(false);
  const song = useRef<YouTubeSong | null>(null);
  const mutedRef = useRef(muted);
  const phaseRef = useRef(phase);
  useEffect(() => {
    mutedRef.current = muted;
    phaseRef.current = phase;
  }, [muted, phase]);

  useEffect(() => {
    if (counted) return;
    counted = true;
    fetch(`/api/invites/${SLUG}/view`, {
      method: "POST",
      keepalive: true,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ref: document.referrer }),
    }).catch(() => {});
  }, []);

  // The player loads with the page (buffering silently) so sound starts on the tap.
  useEffect(() => {
    const s = new YouTubeSong(SONG, "harp");
    song.current = s;
    const onVis = () => {
      if (document.hidden) s.pause();
      else if (!mutedRef.current && phaseRef.current !== "closed") void s.play();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      s.dispose();
      song.current = null;
    };
  }, []);

  // The sealed envelope holds the page still until it's opened.
  useEffect(() => {
    document.documentElement.classList.toggle("nwn-locked", phase !== "open");
    return () => document.documentElement.classList.remove("nwn-locked");
  }, [phase]);

  const open = useCallback(() => {
    if (phaseRef.current !== "closed") return;
    phaseRef.current = "opening";
    window.scrollTo(0, 0);
    void song.current?.play();
    if (reduced()) return setPhase("open");
    setPhase("opening");
    window.setTimeout(() => setPhase("open"), 2900);
  }, []);

  const toggle = () => {
    const next = !muted;
    setMuted(next);
    if (next) song.current?.pause();
    else void song.current?.play();
  };

  return (
    <div className={`nwn ${FONT_VARS}`} data-phase={phase}>
      {phase !== "closed" && <Page />}

      {phase !== "open" && <Envelope opening={phase === "opening"} onOpen={open} />}

      {phase !== "closed" && (
        <button type="button" className="nwn-music" onClick={toggle} aria-label={muted ? "Play music" : "Mute music"} aria-pressed={!muted}>
          {muted ? <VolumeOff /> : <VolumeOn />}
          {!muted && <span className="nwn-music-ring" aria-hidden />}
        </button>
      )}
    </div>
  );
}

function Envelope({ opening, onOpen }: { opening: boolean; onOpen: () => void }) {
  return (
    <div className={`nwn-env${opening ? " is-opening" : ""}`}>
      <button type="button" className="nwn-env-scene" onClick={onOpen} disabled={opening} aria-label="Open the Walima invitation">
        <span className="nwn-paper" aria-hidden>
          <span className="nwn-paper-shade" />
        </span>

        <span className="nwn-letter" aria-hidden>
          <span className="nwn-letter-bism" lang="ar" dir="rtl">
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </span>
          <span className="nwn-letter-kicker">Insha Allah Walima</span>
          <span className="nwn-letter-names">
            Nazrul<span className="nwn-amp">&amp;</span>Nagma
          </span>
        </span>

        <span className="nwn-pocket" aria-hidden>
          <span className="nwn-paper nwn-pocket-paper">
            <span className="nwn-pocket-shade" />
          </span>
        </span>

        <span className="nwn-pocket-text">
          <span className="nwn-script-line">Requests the pleasure</span>
          <span className="nwn-script-line">of your company</span>
          <span className="nwn-pocket-date">31 · December · 2026</span>
          <span className="nwn-tap">Tap to open</span>
        </span>

        <span className="nwn-flap" aria-hidden>
          <span className="nwn-paper nwn-flap-paper">
            <span className="nwn-flap-shade" />
          </span>
          <span className="nwn-flap-label">Walima Invitation</span>
        </span>

        <span className="nwn-seal" aria-hidden>
          <span className="nwn-seal-ring">
            <span className="nwn-seal-mono">
              N<small>&amp;</small>N
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}

function Page() {
  return (
    <main className="nwn-main">
      <section className="nwn-cover" aria-label="Invitation cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="nwn-cover-art" src={`${DIR}/arch.webp`} srcSet={`${DIR}/arch-720.webp 720w, ${DIR}/arch.webp 768w`} sizes="440px" alt="" />
        <div className="nwn-cover-fade" aria-hidden />
        <div className="nwn-cover-body">
          <div className="nwn-cover-panel">
            <p className="nwn-bism" lang="ar" dir="rtl">
              بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
            </p>
            <p className="nwn-cover-kicker">Insha Allah Walima</p>
            <h1 className="nwn-cover-names">
              Nazrul
              <span>&amp;</span>
              Nagma
            </h1>
            <p className="nwn-cover-date">31 · 12 · 2026</p>
          </div>
        </div>
        <div className="nwn-scroll" aria-hidden>
          <span>Scroll</span>
          <svg className="nwn-float" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </section>

      <div className="nwn-body">
        <Reveal>
          <Card>
            <p className="nwn-name-of-allah">
              In the name of ALLAH Subhanahu Wa Ta&apos;ala,
              <br />
              the Most Beneficent &amp; the Most Merciful
            </p>
            <Divider className="nwn-my" />
            <p className="nwn-label">With Blessings of</p>
            <ul className="nwn-blessings">
              {BLESSINGS.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="nwn-request">
              Request the pleasure of your company along with your family to grace the Walima reception of their beloved children
            </p>
          </Card>
        </Reveal>

        <Reveal className="nwn-couple">
          <h2 className="nwn-script-xl">Shaikh Nazrul Islam</h2>
          <p className="nwn-parent">(S/o. Al Haj Md. Shamim Akhtar)</p>
          <div className="nwn-weds" aria-hidden>
            <span />
            <b>weds</b>
            <span />
          </div>
          <p className="nwn-sr">weds</p>
          <h2 className="nwn-script-xl">Nagma Parveen</h2>
          <p className="nwn-parent">(D/o. Mr. Rafique Ansari)</p>
        </Reveal>

        <Reveal>
          <Card>
            <p className="nwn-label">Insha Allah</p>
            <h2 className="nwn-script-xl">Walima</h2>
            <div className="nwn-date">
              <span className="nwn-date-big">
                31<sup>st</sup>
              </span>
              <span className="nwn-date-mid">
                <span>December</span>
                <span>Thursday</span>
              </span>
              <span className="nwn-date-big">2026</span>
            </div>
            <p className="nwn-parent">(22nd Rajab 1448 Hijri)</p>
            <Divider className="nwn-my" />
            <p className="nwn-time">
              <Clock />
              8:00 pm to 11:00 pm
            </p>
            <p className="nwn-venue">At {VENUE.name}</p>
            <p className="nwn-address">{VENUE.address}</p>
            <div className="nwn-actions">
              <a className="nwn-btn" href={VENUE.maps} target="_blank" rel="noopener noreferrer">
                <Pin />
                Directions
              </a>
              <a className="nwn-btn" href={CALENDAR} target="_blank" rel="noopener noreferrer">
                <CalendarPlus />
                Save date
              </a>
            </div>
          </Card>
        </Reveal>

        <Reveal className="nwn-center">
          <p className="nwn-label">Counting down to the Walima</p>
          <Countdown />
        </Reveal>

        <Reveal className="nwn-closing">
          <Divider />
          <p className="nwn-label nwn-mt6">With Best Compliments From</p>
          <p className="nwn-script-lg">Mr. &amp; Mrs. Mohd. Shamim Akhtar</p>
          <p className="nwn-family">All Relatives &amp; Friends</p>
          <p className="nwn-dua" lang="ar" dir="rtl">
            بَارَكَ ٱللَّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="nwn-parent">May Allah bless you both, shower His blessings upon you and unite you in goodness</p>
        </Reveal>
      </div>
    </main>
  );
}

/** Fades and lifts its children in as they scroll into view. A scroll check backs up
 *  the observer (it has been slow to fire on some phones). */
function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add("is-in");
    if (reduced()) return show();
    const check = () => el.getBoundingClientRect().top < window.innerHeight * 0.92 && show();
    const io = new IntersectionObserver(([e]) => e.isIntersecting && show(), { threshold: 0.15 });
    io.observe(el);
    window.addEventListener("scroll", check, { passive: true });
    const t = window.setInterval(check, 700);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", check);
      window.clearInterval(t);
    };
  }, []);
  return (
    <div ref={ref} className={`nwn-reveal${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div className="nwn-card">
      <span className="nwn-card-line nwn-card-line-1" aria-hidden />
      <span className="nwn-card-line nwn-card-line-2" aria-hidden />
      <div className="nwn-card-body">{children}</div>
    </div>
  );
}

function Divider({ className }: { className?: string }) {
  return (
    <div className={`nwn-divider${className ? ` ${className}` : ""}`} aria-hidden>
      <span className="nwn-divider-l" />
      <span className="nwn-divider-gems">
        <i />
        <b />
        <i />
      </span>
      <span className="nwn-divider-r" />
    </div>
  );
}

const UNITS = ["Days", "Hours", "Minutes", "Seconds"] as const;

function left(at: number) {
  const t = Math.max(0, at - Date.now());
  return { Days: Math.floor(t / 864e5), Hours: Math.floor((t / 36e5) % 24), Minutes: Math.floor((t / 6e4) % 60), Seconds: Math.floor((t / 1e3) % 60) };
}

function Countdown() {
  const at = new Date(STARTS).getTime();
  // The page renders only in the browser (after the envelope is tapped), so this is safe.
  const [t, setT] = useState(() => left(at));
  useEffect(() => {
    const i = window.setInterval(() => setT(left(at)), 1000);
    return () => window.clearInterval(i);
  }, [at]);
  return (
    <div className="nwn-count" role="timer" aria-live="off">
      {UNITS.map((u) => (
        <div key={u} className="nwn-count-cell">
          <span className="nwn-count-num">{String(t[u]).padStart(2, "0")}</span>
          <span className="nwn-count-unit">{u}</span>
        </div>
      ))}
    </div>
  );
}

const Icon = ({ children, className = "nwn-icon" }: { children: ReactNode; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const Clock = () => (
  <Icon>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </Icon>
);

const Pin = () => (
  <Icon className="nwn-icon nwn-icon-sm">
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);

const CalendarPlus = () => (
  <Icon className="nwn-icon nwn-icon-sm">
    <path d="M16 19h6" />
    <path d="M16 2v4" />
    <path d="M19 16v6" />
    <path d="M21 12.598V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5" />
    <path d="M3 10h18" />
    <path d="M8 2v4" />
  </Icon>
);

const SPEAKER = "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z";

const VolumeOn = () => (
  <Icon className="nwn-icon nwn-icon-vol">
    <path d={SPEAKER} />
    <path d="M16 9a5 5 0 0 1 0 6" />
    <path d="M19.364 18.364a9 9 0 0 0 0-12.728" />
  </Icon>
);

const VolumeOff = () => (
  <Icon className="nwn-icon nwn-icon-vol">
    <path d={SPEAKER} />
    <line x1="22" x2="16" y1="9" y2="15" />
    <line x1="16" x2="22" y1="9" y2="15" />
  </Icon>
);
