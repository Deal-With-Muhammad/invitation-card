import { CATALOG } from "@/invite/templates/catalog";
import { LANGS } from "@/invite/types";

// Single source of truth for this site's copy. Every claim must match what the
// product does today (RSVP and wishes on premium designs only; photos on Heirloom only).

const DESIGNS = CATALOG.length;
const LANG_COUNT = LANGS.length;

export const site = {
  /** The analytics id (kept from before the rename, so the numbers carry on). */
  id: "invite",
  name: "Enveloved",
  url: "https://enveloved.com",
  host: "enveloved.com",
  /** The address before December 2026. Its links still open (see next.config.ts and /api/handoff). */
  legacyHost: "invite.dealwithmuhammad.com",
  email: "info@enveloved.com",
  whatsapp: "https://wa.me/601139865270",
  title: "Enveloved: Free Wedding Invitation Cards & Online Invitation Maker",
  description: `Make a free wedding invitation card online that opens like a film. Choose from ${DESIGNS} animated designs, add your names, date and venue, and share one link. Birthdays, engagements and parties too. No sign-up.`,
  tagline: "Invitations you send as a link",
  answer: `Enveloved is an online invitation maker for weddings and every other celebration. Choose one of ${DESIGNS} animated designs, type your names, dates and venue, pick your colours and language, and get one link to send by WhatsApp, text or email. Guests tap it and the invitation opens like a letter, with a countdown, the map and every event, and a button to add it to their calendar. No app, and no sign-up needed to start.`,
  appDescription: `A web app for making animated digital invitations for weddings, engagements, receptions, save the dates, birthdays, baby showers, graduations, housewarmings, anniversaries and parties, as well as nikah, walima, mehndi and aqiqah. Hosts choose from ${DESIGNS} designs, each with its own tap-to-open animation and several colour palettes or their own colours, then edit every word: names, parents, hosts, the message, and any number of days or events with their own date, time and venue. Optional extras include a countdown, Google Maps and Waze directions, add to calendar, a programme, a dress code with colour swatches, WhatsApp and call buttons, soft background music and auto-scroll, plus RSVP and a wishes wall on premium designs. The wording follows the tradition the host chooses, Christian, Hindu or Muslim, with its own blessing at the top and a verse or prayer, or stays free of religious wording. Invitations can be shown in ${LANG_COUNT} languages including Spanish, French, Arabic, Urdu and Malay. Publishing gives a short link and a QR code, plus a private link to edit it later.`,
  color: "#1c5652",
  keywords: [
    "free wedding invitation card",
    "wedding invitation card",
    "digital wedding invitation",
    "free invitation cards",
    "free birthday invitation card",
    "online wedding invitation",
    "wedding invitation maker",
    "wedding invitation",
    "animated wedding invitation",
    "wedding invitation with RSVP",
    "online invitation maker",
    "digital invitation card",
    "save the date online",
    "engagement invitation",
    "birthday invitation maker",
    "baby shower invitation",
    "e-invite",
    "nikah invitation card",
    "wedding invitation link",
  ],
  featureList: [
    `${DESIGNS} designs, each with its own tap-to-open animation`,
    "Every word is editable: names, parents, hosts, message and closing",
    "Add as many days or events as you need, each with its own venue",
    "Choose a colour palette or your own colours, and the font for the names",
    `${LANG_COUNT} languages including Spanish, French, Arabic, Urdu and Malay; guests can switch`,
    "Countdown, Google Maps and Waze, and add to calendar",
    "RSVP and a wishes wall on premium designs",
    "Programme, dress code with colours, WhatsApp and call buttons",
    "Auto-scroll, optional",
    "Wording for any tradition: Christian, Hindu or Muslim blessings, or none at all",
    "Your own song from a YouTube link, or one of 18 pieces of background music",
    "A short link and a QR code to share, and a private link to edit it later",
    "Free to make and share, no sign-up, no ads",
  ],
  howTo: {
    name: "How to make an online invitation",
    description: "Make a digital invitation and share it as a link.",
    steps: [
      {
        name: "Pick a design",
        text: "Browse the designs and filter by occasion: wedding, engagement, birthday, baby shower and more. Open any of them to see the full animated invitation.",
      },
      {
        name: "Add your details",
        text: "Type the names, date, time and venue. Add more days for a welcome dinner, the ceremony or the reception, choose colours and language, and turn on the extras you want. The preview updates as you type.",
      },
      {
        name: "Publish and share the link",
        text: "Choose your link, publish, and send it by WhatsApp, text, email or anywhere else. Keep the private edit link to change details later; guests always see the latest version.",
      },
    ],
  },
  faqs: [
    {
      q: "Is Enveloved free?",
      a: "Yes. Making, publishing and sharing an invitation is free, with no sign-up and no ads. Each invitation includes 100 visits (80 for premium designs). If you need more, unlimited visits for that invitation are a one-time US$6 (US$8 for a premium design): message us on WhatsApp and we switch them on. A small “Made with Enveloved” line sits at the very bottom of each invitation.",
    },
    {
      q: "How do guests open the invitation?",
      a: "You send them your link by WhatsApp, text, Instagram or email. They tap it and the invitation opens in their phone's browser with its opening animation. Nobody needs to install an app.",
    },
    {
      q: "Can I change the details after I've shared it?",
      a: "Yes. When you publish you get a private edit link (it's also saved on your device). Open it, change anything, save, and everyone who has your link sees the update straight away.",
    },
    {
      q: "Can one invitation cover several events?",
      a: "Yes. Add each one as its own day with a date, time, venue and map: a welcome dinner, the ceremony and the reception, or the mehndi, nikah and walima. The invitation lists them all, shows the date range on the first screen and counts down to the first one.",
    },
    {
      q: "Can guests RSVP?",
      a: "Yes, on premium designs. Turn on RSVP and guests say whether they're coming, to which events and how many; the replies are on a private page only you can open. Premium designs also have a wall for guests' wishes. On the other designs, guests can message or call the contacts you add, straight from the invitation.",
    },
    {
      q: "Which languages can the invitation be in?",
      a: `${LANG_COUNT}: English, Spanish, French, Portuguese, Arabic, Turkish, Persian, Urdu, Hindi, Bengali, Bahasa Melayu and Bahasa Indonesia. Pick the main language and which ones guests can switch to. Words you write yourself stay as you typed them.`,
    },
    {
      q: "Can I add my own photo?",
      a: "On Heirloom, yes: your portrait appears inside its gilded frame. The other designs come with their own artwork, and you can change their colours and fonts.",
    },
    {
      q: "Does it suit Christian, Hindu and Muslim weddings?",
      a: "Yes, and weddings with no religious wording at all. In the editor, choose your tradition: Christian adds a line such as “By the grace of God” and a Bible verse, Hindu adds ॥ श्री गणेशाय नमः ॥ and a blessing, and Muslim adds the Bismillah, the salam, a dua and the Hijri date. Every line can be changed or switched off.",
    },
    {
      q: "Can I use my own song?",
      a: "Yes. Paste a YouTube link in the editor and choose where the song starts; guests hear it when they open the invitation, played through YouTube's own player. Or pick one of the 18 pieces of music that come with the site.",
    },
    {
      q: "Can you make a custom design for us?",
      a: "Yes. If you want your own artwork, colours or a design that isn't in the gallery, send a request from the Custom design page and we'll reply by WhatsApp or email.",
    },
    {
      q: "Who is behind Enveloved?",
      a: "Enveloved is a small independent business that designs and builds online invitations. It runs entirely online and serves hosts in any country. You can reach us at info@enveloved.com.",
    },
  ],
  updated: { iso: "2026-12-03", label: "December 2026" },
};

export type Site = typeof site;
