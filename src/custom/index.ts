import type { Palette } from "@/invite/templates/types";

// Custom invitations: one-off pages designed for a client, at
// enveloved.com/<slug>. They aren't templates (never in the gallery or
// the editor) and have no visit limit. Each also has a row in the invites table
// (made by hand, max_views 2147483647) so the link is reserved, visits are counted
// and the admin lists it. Art and video live in public/custom/<slug>/. The page itself
// is loaded from ./pages.ts (kept apart so image and API routes don't pull in its CSS).

export type CustomInvite = {
  /** Page and link-preview title. */
  title: string;
  description: string;
  /** Browser bar colour. */
  themeColor: string;
  /** Thumbnail for the admin list. */
  poster: string;
  /** Link preview: colours, art (a 630px-tall JPEG) and the text beside it. */
  og: { p: Palette; art: string; title: string; names: string; date: string; venue: string };
};

export const CUSTOM: Record<string, CustomInvite> = {
  "siraj-and-shireen": {
    title: "Nikah & Walima · Siraj & Shireen",
    description: "2 & 4 December 2026 · Hyderabad — tap to open",
    themeColor: "#eee6db",
    poster: "/custom/siraj-and-shireen/poster.webp",
    og: {
      p: { id: "sage", name: "Sage", bg: "#eee6db", ink: "#3f4532", accent: "#7a8556", soft: "#d9d2bf" },
      art: "/custom/siraj-and-shireen/og.jpg",
      title: "Nikah & Walima",
      names: "Siraj & Shireen",
      date: "2 & 4 December 2026",
      venue: "Hyderabad",
    },
  },
  "shifa-and-arbaz": {
    title: "Wedding Celebrations · Shifa & Arbaz",
    description: "Nikah, Mehendi, Pithi & Mosaru and Daawat-e-Mehmani · 7–9 January 2027 · Vapi — tap to open",
    themeColor: "#4b1630",
    poster: "/custom/shifa-and-arbaz/poster.webp",
    og: {
      p: { id: "plum", name: "Plum", bg: "#f6efe2", ink: "#3b2630", accent: "#7a2a45", soft: "#e6d3a3" },
      art: "/custom/shifa-and-arbaz/og.jpg",
      title: "Wedding Celebrations",
      names: "Shifa & Arbaz",
      date: "7 – 9 January 2027",
      venue: "Vapi, Gujarat",
    },
  },
  "aathika-and-dilshad": {
    title: "Nikah · Aathika & Dilshad",
    description: "Friday 20 November 2026 · 4:30 PM · Vellore — tap to open",
    themeColor: "#ece3d4",
    poster: "/custom/aathika-and-dilshad/poster.webp",
    og: {
      p: { id: "ivory", name: "Ivory", bg: "#f3ece0", ink: "#4e3a28", accent: "#a98a5c", soft: "#e2d6c2" },
      art: "/custom/aathika-and-dilshad/og.jpg",
      title: "Nikah",
      names: "Aathika & Dilshad",
      date: "Friday 20 November 2026",
      venue: "Vellore",
    },
  },
  "shifa-and-arbaz-2": {
    title: "Wedding Celebrations · Shifa & Arbaz",
    description: "Nikah, Mehendi, Pithi & Mosaru and Daawat-e-Mehmani · 7–9 January 2027 · Vapi — tap to open",
    themeColor: "#ece3d4",
    poster: "/custom/shifa-and-arbaz-2/poster.webp",
    og: {
      p: { id: "ivory", name: "Ivory", bg: "#f3ece0", ink: "#4e3a28", accent: "#a98a5c", soft: "#e2d6c2" },
      art: "/custom/shifa-and-arbaz-2/og.jpg",
      title: "Wedding Celebrations",
      names: "Shifa & Arbaz",
      date: "7 – 9 January 2027",
      venue: "Vapi, Gujarat",
    },
  },
  "kagalwala-silver-jubilee": {
    title: "Silver Jubilee · Mr & Mrs Kagalwala",
    description: "25 years together · Sunday 27 December 2026 — tap to open",
    themeColor: "#eeeef0",
    poster: "/custom/kagalwala-silver-jubilee/poster.webp",
    og: {
      p: { id: "silver", name: "Silver", bg: "#f2f2f3", ink: "#2f343c", accent: "#7d838d", soft: "#d9dbdf" },
      art: "/custom/kagalwala-silver-jubilee/og.jpg",
      title: "Silver Jubilee",
      names: "Mr & Mrs Kagalwala",
      date: "Sunday 27 December 2026",
      venue: "25 years together",
    },
  },
  "akib-weds-riza": {
    title: "Nikah & Walima · Akib & Riza",
    description: "14 & 30 December 2026 · Jodhpur & Ahmednagar — tap to open",
    themeColor: "#e9cfca",
    poster: "/custom/akib-weds-riza/poster.webp",
    og: {
      p: { id: "blush", name: "Blush", bg: "#f7e9e6", ink: "#5a3f45", accent: "#8d5d63", soft: "#ead3d0" },
      art: "/custom/akib-weds-riza/og.jpg",
      title: "Nikah & Walima",
      names: "Akib & Riza",
      date: "14 & 30 December 2026",
      venue: "Jodhpur · Ahmednagar",
    },
  },
  "nazrul-weds-nagma": {
    title: "Walima · Nazrul & Nagma",
    description: "Thursday 31 December 2026 · 8:00 PM · Pearl Banquet, Mazgaon — tap to open",
    themeColor: "#f3e4e1",
    poster: "/custom/nazrul-weds-nagma/poster.webp",
    og: {
      p: { id: "blush", name: "Blush", bg: "#f3e4e1", ink: "#5a3a3d", accent: "#9c7a4a", soft: "#ecd3cf" },
      art: "/custom/nazrul-weds-nagma/og.jpg",
      title: "Walima",
      names: "Nazrul & Nagma",
      date: "Thursday 31 December 2026",
      venue: "Pearl Banquet, Mazgaon",
    },
  },
  "iqra-and-waqar": {
    title: "The Wedding of Iqra & Waqar",
    description: "Barat & Walima · 2 & 3 January 2027 · Lahore — tap to open",
    themeColor: "#d9bfca",
    poster: "/custom/iqra-and-waqar/poster.webp",
    og: {
      p: { id: "pearl", name: "Pearl", bg: "#f5eff1", ink: "#55424f", accent: "#96748a", soft: "#e3d1da" },
      art: "/custom/iqra-and-waqar/og.jpg",
      title: "The Wedding of",
      names: "Iqra & Waqar",
      date: "2 & 3 January 2027",
      venue: "Lahore",
    },
  },
  "iqra-weds-waqar": {
    title: "The Wedding of Iqra & Waqar",
    description: "Saturday 2 January 2027 · 12:30 PM · Viceroy by Mughal-e-Azam, Lahore — tap to open",
    themeColor: "#d9bfca",
    poster: "/custom/iqra-and-waqar/poster.webp",
    og: {
      p: { id: "pearl", name: "Pearl", bg: "#f5eff1", ink: "#55424f", accent: "#96748a", soft: "#e3d1da" },
      art: "/custom/iqra-and-waqar/og.jpg",
      title: "The Wedding of",
      names: "Iqra & Waqar",
      date: "Saturday 2 January 2027",
      venue: "Viceroy, Lahore",
    },
  },
};

export const customFor = (slug: string): CustomInvite | null => (Object.hasOwn(CUSTOM, slug) ? CUSTOM[slug] : null);

export const CUSTOM_SLUGS = Object.keys(CUSTOM);
