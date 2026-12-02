import { CATALOG, CATALOG_BY_ID } from "@/invite/templates/catalog";
import type { Faith, Occasion } from "@/invite/types";

import { PREMIUM_DESIGNS } from "./groups";
import { UNLOCK_PRICE_CENTS, usd } from "./pricing";
import { site } from "./site";

// Keyword landing pages. Each answers its search in the first paragraph, shows the
// designs for that occasion, and links into the editor with the occasion preset.
// Every claim must match what the product does today (see src/lib/site.ts).

export type LandingGroup = "wedding" | "celebration" | "tradition";

export type LandingPage = {
  slug: string;
  /** Short anchor text for links and breadcrumbs. */
  label: string;
  title: string;
  description: string;
  /** One line for the /invitations index. */
  blurb: string;
  answer: string;
  occasion: Occasion;
  /** The design shown first and opened by the main button. */
  featured: string;
  /** Gallery filter: templates that suit any of these. */
  occasions: Occasion[];
  /** Start invitations from this page in this tradition's wording. */
  faith?: Faith;
  /** Show exactly these designs instead of filtering by occasion. */
  designs?: string[];
  /** Heading above the gallery, when "Designs for this occasion" doesn't fit. */
  galleryHeading?: string;
  lang: "en" | "ms";
  /** `body` may hold several paragraphs, separated by a blank line. */
  sections: { id: string; heading: string; body?: string; items?: { term: string; text: string }[] }[];
  /** Section id holding the numbered steps (HowTo). */
  steps: string;
  faqs: { q: string; a: string }[];
  /** Which list it sits under on /invitations. */
  group: LandingGroup;
  /** Listed in the site footer and in the "other occasions" chips. */
  footer?: boolean;
  dateModified: string;
};

const D = "2026-12-01";

const REG = usd(UNLOCK_PRICE_CENTS.regular);
const PREM = usd(UNLOCK_PRICE_CENTS.premium);
const PREMIUM_NAMES = PREMIUM_DESIGNS.map((id) => CATALOG_BY_ID[id]?.name).filter(Boolean).join(", ");

const COST = `Making, publishing and sharing it is free, with no sign-up and no ads. Each invitation includes 100 visits (80 on premium designs), and every time the link is opened counts as one. If you expect more than that, unlimited visits for that invitation are a one-time ${REG}, or ${PREM} for a premium design.`;

const RSVP_SHORT =
  "Yes, on premium designs. Switch on RSVP and guests say whether they are coming, to which events and how many; you read the replies on a private page. On the other designs, add a contact button and guests can message or call you from the invitation.";

const stepsEn = (what: string, extra: string, heading = `How to make a ${what} online`) => ({
  id: "how",
  heading,
  items: [
    { term: "Choose a design", text: `Pick one of the designs on this page. Open any of them to see the whole animated ${what} before you start.` },
    { term: "Fill in your details", text: `Type the names, date, time and venue. ${extra} The preview updates as you type.` },
    { term: "Publish and share", text: "Choose your link, publish, and send it by WhatsApp, text or email. Keep the private edit link so you can change details later." },
  ],
});

export const PAGES: Record<string, LandingPage> = {
  // ── Weddings ──────────────────────────────────────────────────────────────
  "wedding-invitation-card": {
    slug: "wedding-invitation-card",
    featured: "rosestudy",
    label: "Free wedding invitation cards",
    title: "Free Wedding Invitation Cards, Made Online",
    description: `Make a free wedding invitation card online: choose from the designs, add your names, date and venue, and share it as a link. Maps, countdown and calendar included. No sign-up.`,
    blurb: "A wedding card you make for free and send as a link.",
    answer:
      "Make a wedding invitation card online for free. Choose a card design, type the couple's names, the families, the date and the venue, and publish it. You get one link to send to every guest; they tap it and the card opens on their phone, with directions, a countdown and a button to save the date.",
    occasion: "wedding",
    occasions: ["wedding", "reception", "nikah", "walima"],
    galleryHeading: "Wedding invitation card designs",
    lang: "en",
    sections: [
      stepsEn("wedding invitation card", "Add each event of the wedding as its own day if there is more than one."),
      {
        id: "card",
        heading: "What goes on a wedding invitation card",
        items: [
          { term: "Who is inviting", text: "The parents' names, both families, or “together with their families”. One line, written your way." },
          { term: "The couple", text: "Both names in large letters, with “son of” and “daughter of” lines if you want them." },
          { term: "Date, time and place", text: "The day and time of each event and its venue, with a map and Google Maps and Waze buttons." },
          { term: "The details guests ask about", text: "A programme, the dress code with colour swatches, and a family contact to call or message." },
        ],
      },
      {
        id: "free",
        heading: "What “free” includes",
        body: `${COST} It is not a subscription, and there is no charge to try any design.\n\nA small “Made with Enveloved” line sits at the bottom of each card. We do not print or post paper cards and the card is not a file to download: it is a page that opens from your link, which is why you can still change the venue or the time after you have sent it. If you are printing cards as well, add the QR code so guests can open the online card from the paper one.`,
      },
      {
        id: "kinds",
        heading: "A card for every kind of wedding",
        body: "The wording follows the tradition you choose. A Christian card can open with “By the grace of God” and carry a Bible verse; a Hindu card opens with ॥ श्री गणेशाय नमः ॥ and lists the haldi, sangeet, wedding and reception; a Muslim card has the Bismillah, the salam and a dua. Or keep it free of religious wording. The card can be in any of 12 languages, and guests can switch between the ones you allow.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "Is the wedding invitation card really free?", a: `Yes. Making, publishing and sharing a card costs nothing and needs no sign-up. Each card includes 100 visits, or 80 on a premium design; unlimited visits for one card are a one-time ${REG}, or ${PREM} on a premium design.` },
      { q: "Can I download or print the card?", a: "The card is made to be opened as a link, not printed, so there is no file to download. You do get a QR code, which you can put on printed cards or a sign at the venue." },
      { q: "Can I add our photo to the card?", a: "On the Heirloom design, yes: your portrait appears inside its gilded frame. The other designs use their own artwork." },
      { q: "How do I send the card to guests?", a: "Copy your link and send it by WhatsApp, text, email or any other app. The link shows a preview with your names, and it opens in the phone's browser with nothing to install." },
      { q: "Can I edit the card after sending it?", a: "Yes. Open your private edit link, change anything and save. Everyone who has the link sees the new version." },
    ],
    group: "wedding",
    footer: true,
    dateModified: "2026-12-03",
  },
  "wedding-invitation-maker": {
    slug: "wedding-invitation-maker",
    featured: "cypress",
    label: "Wedding invitation maker",
    title: "Free Online Wedding Invitation Maker",
    description: "Make an animated wedding invitation online and share it as one link by WhatsApp, text or email. Every event, maps, a countdown and calendar. Free to make, no sign-up.",
    blurb: "Pick a design, add your names and every event, and share one link.",
    answer:
      "Make a wedding invitation online in a few minutes: pick a design, type your names, add each event with its date and venue, and share one link. Guests tap to open it, see a countdown, get directions on Google Maps or Waze and save the dates to their calendar.",
    occasion: "wedding",
    occasions: ["wedding", "reception", "nikah", "walima"],
    lang: "en",
    sections: [
      stepsEn("wedding invitation", "Add the welcome dinner, ceremony and reception as separate days if you like."),
      {
        id: "included",
        heading: "What every wedding invitation includes",
        items: [
          { term: "A real opening", text: "Doors, curtains, an envelope or a veil of flowers that opens when guests tap." },
          { term: "Every event", text: "Each day with its own time, venue, map and calendar button." },
          { term: "Names your way", text: "The couple, the hosts and the parents, in the order and wording your families use." },
          { term: "Your language", text: "English, Spanish, French, Arabic and eight more, with a switch for guests." },
        ],
      },
      {
        id: "after",
        heading: "After you publish",
        body: "Publishing gives you a short link and a QR code. Paste the link into a message and it shows a preview with your names. If a time or a venue changes, open your private edit link, change it and save: the link you already sent shows the new details, so nobody is left holding an old version.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "How much does an online wedding invitation cost?", a: COST },
      { q: "How do I send the wedding invitation?", a: "Publishing gives you a short link. Paste it into WhatsApp, a text or an email and it shows a preview with the couple's names. There is also a QR code you can add to printed cards or a sign." },
      { q: "Can I change the date or venue later?", a: "Yes. Use your private edit link, save, and the same link shows the new details." },
      { q: "Can guests RSVP on the invitation?", a: RSVP_SHORT },
    ],
    group: "wedding",
    footer: true,
    dateModified: D,
  },
  "digital-wedding-invitation": {
    slug: "digital-wedding-invitation",
    featured: "gilded",
    label: "Digital wedding invitation",
    title: "Digital Wedding Invitations You Send as a Link",
    description: "A digital wedding invitation is a link guests open on their phone: an animated opening, every event, maps, a countdown and calendar. Free to make and share.",
    blurb: "What a digital wedding invitation is, what guests see and what it costs.",
    answer: `A digital wedding invitation is an invitation you send as a link instead of printing and posting it. With ${site.name} you pick one of ${CATALOG.length} animated designs, add your names, dates and venues, and share the link by WhatsApp, text or email. Guests tap it and it opens on their phone, with nothing to install.`,
    occasion: "wedding",
    occasions: ["wedding", "reception"],
    lang: "en",
    sections: [
      stepsEn("digital wedding invitation", "Add each event as its own day, and switch on the countdown, map and calendar buttons."),
      {
        id: "guests-see",
        heading: "What guests see when they open it",
        items: [
          { term: "The opening", text: "A cover with your names. They tap, and an envelope opens, doors swing or curtains part." },
          { term: "The invitation", text: "Your names, the hosts, your message and each event with its date, time and venue." },
          { term: "The practical parts", text: "A countdown, directions in Google Maps or Waze, and a button that saves the dates to their calendar." },
          { term: "Anything else you add", text: "A programme, a dress code with colour swatches, a note about gifts and contact buttons for questions." },
        ],
      },
      {
        id: "cost",
        heading: "What a digital wedding invitation costs",
        body: `Making, publishing and sharing one on ${site.name} is free, with no sign-up and no ads. Each invitation includes 100 visits, or 80 on premium designs, and every time the link is opened counts as one. If you expect more than that, unlimited visits for that invitation are a one-time ${REG}, or ${PREM} for a premium design. It is not a subscription.\n\nWe do not print or post paper cards. If you want both, send the link to most guests and add its QR code to the cards you have printed elsewhere for the people who would rather hold one.`,
      },
    ],
    steps: "how",
    faqs: [
      { q: "What is a digital wedding invitation?", a: "It is a web page made to look and behave like an invitation card. You send its link, guests open it in their phone's browser, and it shows your names, the events, the venue and the date. It can do things paper cannot, such as show a map, count down to the day and update when plans change." },
      { q: "Is it acceptable to send a wedding invitation digitally?", a: "For most weddings, yes: guests are used to receiving links. If some of your guests do not use a smartphone, or your families expect a printed card, send those few a paper card and everyone else the link." },
      { q: "Do guests need an app or an account?", a: "No. The invitation opens in the browser on any modern phone, tablet or computer." },
      { q: "Can I change the invitation after I have sent it?", a: "Yes. Publishing gives you a private edit link. Change anything, save, and everyone who has your link sees the new version." },
      { q: "Can guests reply on the invitation?", a: RSVP_SHORT },
    ],
    group: "wedding",
    footer: true,
    dateModified: D,
  },
  "wedding-invitation-templates": {
    slug: "wedding-invitation-templates",
    featured: "porcelain",
    label: "Wedding invitation templates",
    title: "Wedding Invitation Templates You Can Edit Online",
    description: "Browse wedding invitation templates in classic, floral, modern and destination styles. Open any of them to watch it, then add your names and share it as a link. Free to make.",
    blurb: "Classic, floral, modern and destination designs, ready to edit.",
    answer:
      "Every wedding invitation template here is a finished, animated design. Open one to watch it from the first tap to the last line, then replace the sample names, dates and venues with yours. You can change the colours, the font for the names and every word on the card.",
    occasion: "wedding",
    occasions: ["wedding"],
    galleryHeading: "Wedding invitation templates",
    lang: "en",
    sections: [
      stepsEn("wedding invitation", "Change the colours and the font for the names if you want a different look.", "How to use a template"),
      {
        id: "styles",
        heading: "Styles you will find",
        items: [
          { term: "Classic paper", text: "Letterpress, Gilded Wreath and Atelier Blanc: cotton envelopes, embossing and wax seals." },
          { term: "Floral", text: "Rose Study, Wildflower Lane, Peony Arch and Glasshouse, from one botanical rose to a conservatory of white flowers." },
          { term: "Modern", text: "Editorial is laid out like a magazine cover. Silk Ribbon and Blossom are light and quiet." },
          { term: "Destination", text: "Amalfi, Cypress Walk, Clifftop Aisle, Seaside and Boarding Pass, for weddings by the sea or abroad." },
          { term: "Evening and black tie", text: "Emerald Deco, Gatsby, Chandelier and Midnight Orchid, in deep colours with gold." },
          { term: "Wedding traditions", text: "Mandap, Lacquer Doors, Sakura, Songket, Hacienda and Majlis, each drawn around the setting of a particular tradition." },
        ],
      },
      {
        id: "change",
        heading: "What you can change in a template",
        items: [
          { term: "The words", text: "Every line, including the title on the first screen, the invitation line, your message and the closing." },
          { term: "Colours and fonts", text: "Choose a colour palette or set your own colours, and pick the font for the names." },
          { term: "The events", text: "Add as many days as you need, each with its own date, time, venue and map." },
          { term: "The sections", text: "Turn the countdown, programme, dress code, contacts, music and the rest on or off." },
        ],
      },
    ],
    steps: "how",
    faqs: [
      { q: "Are the wedding invitation templates free?", a: `Yes. Every template is free to use, publish and share, with no sign-up. Each invitation includes 100 visits (80 on premium designs); unlimited visits are a one-time ${REG}, or ${PREM} for a premium design.` },
      { q: "Can I see a template before I choose it?", a: "Yes. Open any design to watch its opening and scroll the whole invitation with sample details. In the editor the preview updates as you type, so you see your own version before you publish." },
      { q: "Can I switch to a different template later?", a: "Yes. You can change the design in the editor and your details carry over." },
      { q: "Which templates have RSVP?", a: "The premium designs, which have their own section at the top of the gallery. They also have a wall for guests' wishes." },
      { q: "Can I add my own photo to a template?", a: "On one design, Heirloom, your portrait appears inside its gilded frame. The other designs use their own artwork." },
    ],
    group: "wedding",
    footer: true,
    dateModified: D,
  },
  "animated-wedding-invitation": {
    slug: "animated-wedding-invitation",
    featured: "glasshouse",
    label: "Animated wedding invitation",
    title: "Animated Wedding Invitations That Open on Film",
    description: "Make an animated wedding invitation: an envelope unseals, doors open or curtains part, then your names appear. Add your details and share it as a link. Free to make.",
    blurb: "Envelopes, doors and curtains that open when guests tap.",
    answer:
      "An animated wedding invitation opens the way a card does in the hand. Guests see a cover with your names and tap it; an envelope unseals, a ribbon unties or a pair of doors swings open, and the invitation appears behind it. Most of our designs open with a short filmed sequence, and all of them show your names as real text that you can edit.",
    occasion: "wedding",
    occasions: ["wedding", "reception"],
    lang: "en",
    sections: [
      stepsEn("animated wedding invitation", "Leave the opening switched on, and add soft background music if you want it."),
      {
        id: "openings",
        heading: "The openings",
        items: [
          { term: "Envelopes and seals", text: "Gilded Blossom, Porcelain and Letterpress arrive in an envelope; it opens and the card rises out." },
          { term: "Doors and gates", text: "Glasshouse opens conservatory doors on a white garden. Hacienda swings iron gates onto a courtyard." },
          { term: "Curtains and screens", text: "Emerald Deco parts velvet curtains. Sakura slides shoji screens open on a blossom garden." },
          { term: "Ribbons and bows", text: "Silk Ribbon and Atelier Blanc untie themselves before the card appears." },
          { term: "A walk to the venue", text: "In Cypress Walk and Clifftop Aisle a couple walks away down the path while your names appear in the sky." },
          { term: "Drawn openings", text: "Seaside washes a wave over the sand, Boarding Pass stamps a passport page and Editorial turns a magazine cover." },
        ],
      },
      {
        id: "after-opening",
        heading: "After the opening",
        body: "The animation is the first few seconds. Behind it is the full invitation: your names, each event with its date, time and venue, a countdown, the map and a calendar button. You can add soft background music from a list of eighteen pieces and let the invitation scroll by itself, or leave both off.\n\nIt is a web page that you share as a link. That is why guests can tap for directions, save the date and see your changes if you edit it later.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "How do guests watch the animation?", a: "They tap your link and it opens in their phone's browser. The cover shows your names; one more tap plays the opening, and then they scroll the invitation." },
      { q: "How long is the opening?", a: "Most run for five or six seconds after the guest taps, and the longest is under ten." },
      { q: "Does the animation work on every phone?", a: "It opens in any modern phone browser on iPhone and Android, with no app to install." },
      { q: "Can I turn the opening or the music off?", a: "Yes. The opening cover, the music and auto-scroll are all switches in the editor." },
      { q: "What does an animated wedding invitation cost?", a: COST },
    ],
    group: "wedding",
    footer: true,
    dateModified: D,
  },
  "wedding-invitation-with-rsvp": {
    slug: "wedding-invitation-with-rsvp",
    featured: "nacre",
    label: "Wedding invitation with RSVP",
    title: "Wedding Invitations with Online RSVP",
    description: "Send a wedding invitation with RSVP built in. Guests say whether they are coming, to which events and how many, and you read the replies on a private page. On premium designs.",
    blurb: "Guests reply on the invitation; you read the answers on a private page.",
    answer:
      "On our premium designs you can switch on RSVP. Guests open your invitation, scroll to the reply section, and say whether they are coming, which events they will attend and how many people are in their party. Their replies arrive on a private page that only you can open.",
    occasion: "wedding",
    occasions: ["wedding", "reception"],
    designs: PREMIUM_DESIGNS,
    galleryHeading: "Designs with RSVP",
    lang: "en",
    sections: [
      stepsEn("wedding invitation with RSVP", "Switch on RSVP and, if you like, the wishes wall."),
      {
        id: "rsvp",
        heading: "How the RSVP works",
        items: [
          { term: "Guests reply on the invitation", text: "They give their name, say yes or no, pick the events they will attend and set the number of people." },
          { term: "A note for you", text: "There is room for a phone number and a short message." },
          { term: "A private replies page", text: "You read the replies on a page that only you can open." },
          { term: "No account for guests", text: "They reply in the browser, with nothing to install and nothing to sign up for." },
        ],
      },
      {
        id: "wishes",
        heading: "The wishes wall",
        body: "Premium designs also have a wishes wall. Guests leave a message for you on the invitation, and the messages appear together where everyone who opens it can read them. It is separate from RSVP, and you can switch on either, both or neither.",
      },
      {
        id: "limits",
        heading: "What the RSVP does not do",
        body: "It collects replies; it is not a guest list manager. It does not send reminders, limit how many people a household can bring, or assign seats. Put your reply-by date in the message on the invitation, and follow up yourself with anyone who has not answered.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "Which designs have RSVP?", a: `The premium designs: ${PREMIUM_NAMES}.` },
      { q: "Does RSVP cost extra?", a: `No. RSVP and the wishes wall are part of the premium designs. A premium invitation includes 80 visits; unlimited visits for it are a one-time ${PREM}.` },
      { q: "Can guests reply for more than one event?", a: "Yes. If your invitation lists several events, guests choose the ones they will attend." },
      { q: "Can guests RSVP on the other designs?", a: "Not with a form. On the other designs you can add contact buttons so guests can message or call you to reply." },
      { q: "Do guests need an account to RSVP?", a: "No. They reply on the invitation itself, in the browser." },
    ],
    group: "wedding",
    footer: true,
    dateModified: D,
  },
  "save-the-date": {
    slug: "save-the-date",
    featured: "envelope",
    label: "Save the date",
    title: "Save the Date Online: Send It as a Link",
    description: "Make a save the date online and send it as a link. Change the title to Save the Date, add your names, the date and the city, and guests can add it to their calendar. Free to make.",
    blurb: "Use any design as a save the date, then turn it into the invitation.",
    answer:
      "You can use any of our designs as a save the date. Every word is editable, including the title on the first screen, so change it to “Save the date”, add your names, the date and the city, and share the link. Guests see a countdown and can add the day to their calendar straight away.",
    occasion: "wedding",
    occasions: ["wedding", "engagement"],
    galleryHeading: "Designs you can use as a save the date",
    lang: "en",
    sections: [
      stepsEn("save the date", "Change the title on the first screen to “Save the date”, and give the city as the venue if the exact place is not booked yet."),
      {
        id: "what",
        heading: "What to put on a save the date",
        items: [
          { term: "Your names", text: "First names are enough at this stage." },
          { term: "The date", text: "One day, or the first and last day if the celebrations run over a weekend." },
          { term: "The place", text: "The city or region, so guests can look at travel. The exact venue can wait." },
          { term: "A line about what follows", text: "For example “Formal invitation to follow”, written as your message." },
        ],
      },
      {
        id: "later",
        heading: "Turn it into the invitation later",
        body: "When the details are settled, open your private edit link, change the title back, add the venue, the times and the other events, and save. The link you already sent now shows the full invitation, so nobody has to look for a new one.\n\nIf you would rather keep the two apart, make a second invitation and send it as its own link.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "Is there a separate save the date template?", a: "No. A save the date here is one of the invitation designs with fewer details on it and the title changed. That is also why it can become the full invitation later without a new link." },
      { q: "When should we send a save the date?", a: "Six to eight months before the wedding is usual, and nine to twelve months for a destination wedding or a date in a busy holiday season." },
      { q: "Can guests add the date to their calendar?", a: "Yes. Leave the calendar button on and guests can save the day to Google Calendar, Apple Calendar or Outlook." },
      { q: "Do opens of the save the date count as visits?", a: `Yes. If you reuse the same link for the full invitation, every open counts towards its 100 visits (80 on premium designs). A second invitation has its own count, and unlimited visits for one invitation are a one-time ${REG}, or ${PREM} for a premium design.` },
      { q: "What if the date changes?", a: "Edit the invitation and save, and the link shows the new date. Guests who already saved the old date to their calendar will need to change it themselves, so tell them." },
    ],
    group: "wedding",
    footer: true,
    dateModified: D,
  },
  "destination-wedding-invitation": {
    slug: "destination-wedding-invitation",
    featured: "amalfi",
    label: "Destination wedding invitation",
    title: "Destination Wedding Invitations for Guests Who Travel",
    description: "Make a destination wedding invitation with every day on one link: each event with its own venue and map, 12 languages with a switch for guests, and dates that go into their calendar.",
    blurb: "Several days, several venues and several languages on one link.",
    answer:
      "A destination wedding asks guests to plan a trip, so the invitation has to carry more than a date. Put every day on one link, from the welcome dinner to the farewell brunch, each with its own venue, map and time. Guests can switch the invitation to their own language and add the days to their calendar.",
    occasion: "wedding",
    occasions: ["wedding"],
    designs: ["amalfi", "aisle", "cypress", "seaside", "boarding", "hacienda", "sakura", "savanna"],
    galleryHeading: "Designs for a wedding away",
    lang: "en",
    sections: [
      stepsEn("destination wedding invitation", "Add each day as its own event with its venue, and set the time zone to where the wedding is."),
      {
        id: "days",
        heading: "Built for a wedding that lasts several days",
        items: [
          { term: "Every day on one link", text: "Welcome dinner, ceremony, reception and brunch, each with its own date, time, venue and map." },
          { term: "Directions that work abroad", text: "Google Maps and Waze buttons open the venue in the guest's own app." },
          { term: "12 languages", text: "English, Spanish, French, Portuguese, Arabic, Turkish, Persian, Urdu, Hindi, Bengali, Bahasa Melayu and Bahasa Indonesia. Choose which ones guests can switch between." },
          { term: "Dates in the calendar", text: "One button saves the days to Google Calendar, Apple Calendar or Outlook." },
        ],
      },
      {
        id: "plan",
        heading: "Tell guests what they need to plan",
        body: "You can add up to four extra blocks with your own titles, for example getting there, where to stay, airport transfers and what the weather is like. A programme shows what happens when, and the dress code section can carry a note such as “beach formal, flat shoes for the sand” with colour swatches.\n\nWe do not book travel or rooms, and the invitation does not send reminders. If flights or times change, edit the invitation and tell guests the link has been updated.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "When should destination wedding invitations go out?", a: "Send a save the date nine to twelve months ahead and the invitation four to six months ahead, so guests can book flights and time off." },
      { q: "Can the invitation be in two languages?", a: "Yes. Pick a main language and the others guests can switch to. The labels, dates and standard wording change with the language; anything you type yourself stays as you wrote it." },
      { q: "Which time zone do the times use?", a: "The one you set for the event. Guests abroad see the times as you wrote them, for the place where the wedding is, and the countdown is exact wherever they are." },
      { q: "Can guests RSVP?", a: "Yes, on premium designs, which include Amalfi, Cypress Walk, Clifftop Aisle, Hacienda, Sakura and Protea. Guests say whether they are coming, to which events and how many." },
      { q: "Can I send it as a save the date first?", a: "Yes. Start with the names, the dates and the place, share the link, and add the venues and the programme later. The same link shows the update." },
    ],
    group: "wedding",
    footer: true,
    dateModified: D,
  },
  "whatsapp-wedding-invitation": {
    slug: "whatsapp-wedding-invitation",
    featured: "silkribbon",
    label: "WhatsApp wedding invitation",
    title: "WhatsApp Wedding Invitation: A Card You Send as a Link",
    description: "Make a wedding invitation for WhatsApp: one link that opens as an animated card with your names, the date, a map and a calendar button. Free to make, nothing for guests to install.",
    blurb: "One link for WhatsApp that opens as an animated card.",
    answer:
      "A WhatsApp wedding invitation works best as a link, not a picture or a PDF. Make your card here, copy its link and paste it into WhatsApp. The message shows a preview with your names; guests tap it and the card opens in their browser with its opening animation, the venue map and a button to save the date.",
    occasion: "wedding",
    occasions: ["wedding", "nikah", "reception", "engagement"],
    galleryHeading: "Cards to send on WhatsApp",
    lang: "en",
    sections: [
      stepsEn("WhatsApp wedding invitation", "Add a family contact so guests can reply to you on WhatsApp from the card.", "How to make a wedding invitation for WhatsApp"),
      {
        id: "why",
        heading: "Why a link works better than a picture or a PDF",
        items: [
          { term: "It can change", text: "If the time or the venue changes, edit the card. The link you already sent shows the new details." },
          { term: "The buttons work", text: "Directions open in Google Maps or Waze, and one tap saves the date to the guest's calendar. A picture can do neither." },
          { term: "It stays sharp", text: "WhatsApp compresses photos and videos. A link opens the card at full quality every time." },
          { term: "Guests can reply", text: "Contact buttons on the card open a WhatsApp chat with the person you choose. Premium designs also have an RSVP form." },
        ],
      },
      {
        id: "send",
        heading: "Sending it",
        body: "Paste the link with a short personal line, for example “We would love you to join us” and your names. For a long guest list, a WhatsApp broadcast list sends it to each person privately, which feels more personal than a group and keeps replies out of everyone's notifications.\n\nEvery time the link is opened counts as one visit, and each invitation includes 100 visits, or 80 on a premium design. If your link will be forwarded widely, unlimited visits for that invitation are a one-time payment. We do not send the messages for you and the card does not send reminders.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "Does the link show a preview in WhatsApp?", a: "Yes. WhatsApp shows a small card with the couple's names and the date, made from your invitation." },
      { q: "Do guests need to install anything?", a: "No. The invitation opens in the phone's own browser. It works on iPhone and Android." },
      { q: "Can guests RSVP on WhatsApp?", a: "Add a contact to the card and guests can message that person on WhatsApp with one tap. On premium designs there is also an RSVP form, and you read the replies on a private page." },
      { q: "Is it free?", a: `Yes, making and sharing it is free. Each invitation includes 100 visits (80 on premium designs); unlimited visits are a one-time ${REG}, or ${PREM} on a premium design.` },
      { q: "Can I send it by text or email too?", a: "Yes. It is an ordinary link, so it works anywhere you can paste one." },
    ],
    group: "wedding",
    dateModified: "2026-12-03",
  },
  "wedding-reception-invitation": {
    slug: "wedding-reception-invitation",
    featured: "chandelier",
    label: "Wedding reception invitation",
    title: "Wedding Reception Invitations, Online",
    description: "Make a wedding reception invitation online for a dinner, an evening party or a celebration after a private ceremony. Programme, dress code, map and calendar. Free to make.",
    blurb: "For the dinner, the evening party or a celebration after a private ceremony.",
    answer:
      "Make an invitation for the reception alone: the dinner after the ceremony, an evening party, or a celebration held weeks after a private or overseas wedding. Add the hosts, the newlyweds' names, the time and the venue, and share one link. Guests see when to arrive, what to wear and how to get there.",
    occasion: "reception",
    occasions: ["reception"],
    lang: "en",
    sections: [
      stepsEn("wedding reception invitation", "Add a programme with arrival, dinner and dancing, and a dress code if there is one."),
      {
        id: "when",
        heading: "When a reception needs its own invitation",
        items: [
          { term: "After a private ceremony", text: "You married with a few witnesses, or abroad, and are celebrating with everyone later." },
          { term: "An evening guest list", text: "Some guests are invited to the party but not the ceremony, so they need a card that says only that." },
          { term: "A second celebration", text: "A reception in another city or country for the family who could not travel." },
        ],
      },
      {
        id: "what",
        heading: "What to put on it",
        items: [
          { term: "Who is hosting", text: "The couple, one family or both. The host line is yours to write." },
          { term: "The timings", text: "Arrival, dinner, speeches, the first dance and when the evening ends, as a programme." },
          { term: "What to wear", text: "A dress code note with up to six colour swatches." },
          { term: "How to get there", text: "The venue with Google Maps and Waze buttons, and a note on parking if it helps." },
        ],
      },
    ],
    steps: "how",
    faqs: [
      { q: "What should a reception-only invitation say?", a: "Make it clear that the ceremony has happened or is private, so nobody expects to attend it. For example: “Maya and Daniel were married in a private ceremony. Please join us to celebrate at a reception in their honour.” Then give the date, time and venue." },
      { q: "Can the reception be on the same invitation as the ceremony?", a: "Yes. If the same guests are invited to both, add the ceremony and the reception as two events on one invitation, each with its own time and venue." },
      { q: "Can guests RSVP?", a: "Yes, on premium designs such as Emerald Deco and Atelier Blanc. On the other designs, add a contact button and guests can message or call you from the invitation." },
      { q: "What does it cost?", a: COST },
    ],
    group: "wedding",
    dateModified: D,
  },
  "engagement-invitation-card": {
    slug: "engagement-invitation-card",
    featured: "atelier",
    label: "Engagement invitation card",
    title: "Engagement Invitation Card Maker, Online and Free",
    description: "Create an engagement party or ring ceremony invitation online and share it as a link. Starry, botanical and classic designs with maps and calendar. Free to make.",
    blurb: "For an engagement party or a ring ceremony.",
    answer:
      "Make an engagement invitation online: pick a design, add the couple, the families and the details of the party or ring ceremony, and send one link. Guests open it with an animation, see the countdown and venue, and add it to their calendar.",
    occasion: "engagement",
    occasions: ["engagement", "wedding", "nikah"],
    lang: "en",
    sections: [stepsEn("engagement invitation", "Add the ring ceremony and dinner to the programme.")],
    steps: "how",
    faqs: [
      { q: "Can I change the title, for example to “Ring ceremony” or “Mangni”?", a: "Yes. Every word is editable, including the title on the first screen." },
      { q: "What does it cost?", a: COST },
    ],
    group: "wedding",
    dateModified: D,
  },

  // ── Other celebrations ────────────────────────────────────────────────────
  "birthday-invitation-maker": {
    slug: "birthday-invitation-maker",
    featured: "confetti",
    label: "Birthday invitation maker",
    title: "Online Birthday Invitation Maker, Free",
    description: "Make a fun birthday invitation online with confetti, a gift box that pops open and the age in big numbers. Share it as a link by WhatsApp, text or email. Free to make.",
    blurb: "Kids' parties, milestone birthdays and surprise parties.",
    answer:
      "Make a birthday invitation online: pick a design, type the birthday person's name and age, the party time and place, and share the link. Kids' parties, milestone birthdays and surprise parties all work, with a countdown, directions and a calendar button.",
    occasion: "birthday",
    occasions: ["birthday", "party", "babyshower"],
    lang: "en",
    sections: [stepsEn("birthday invitation", "Put the age or a phrase like “turns 30” in the big number.")],
    steps: "how",
    faqs: [
      { q: "Can I make a kids' birthday invitation?", a: "Yes. Confetti Pop and Cloud Nine are made for kids' parties; add a parent's WhatsApp so other parents can reply." },
      { q: "Can I turn off the countdown?", a: "Yes. Every extra, including the countdown, map and music, can be switched off." },
    ],
    group: "celebration",
    footer: true,
    dateModified: D,
  },
  "birthday-invitation-card": {
    slug: "birthday-invitation-card",
    featured: "confetti",
    label: "Free birthday invitation cards",
    title: "Free Birthday Invitation Cards Online",
    description: "Make a free birthday invitation card online for a first birthday, a kids' party or a 30th, 40th or 50th. Add the name, age, time and place and share one link. No sign-up.",
    blurb: "Free cards for first birthdays, kids' parties and milestone years.",
    answer:
      "Make a birthday invitation card online for free. Choose a design, type the name and the age, add the time and place of the party, and share the link. It works for a first birthday, a children's party, an 18th or a 50th, and guests get directions, a countdown and a button to save the date.",
    occasion: "birthday",
    occasions: ["birthday", "party"],
    galleryHeading: "Birthday invitation card designs",
    lang: "en",
    sections: [
      stepsEn("birthday invitation card", "Put the age, or a phrase like “turns 5”, in the big number."),
      {
        id: "wording",
        heading: "What to write on a birthday invitation card",
        items: [
          { term: "First birthday", text: "“Our little one is turning one. Please join us to celebrate” with the child's name, the date, the time and the place." },
          { term: "Kids' party", text: "The child's name and age, the start and end time, and a parent's number so other parents can reply." },
          { term: "Milestone birthday", text: "“Join us to celebrate Sofia's 30th” with the venue, the dress code if there is one, and when dinner is served." },
          { term: "Surprise party", text: "Say that it is a surprise in the first line, and ask guests to arrive before the guest of honour." },
        ],
      },
      {
        id: "free",
        heading: "Free to make and to send",
        body: `${COST}\n\nThese are invitation cards for a party, not greeting cards to wish someone a happy birthday. The card opens from a link, so there is nothing to print unless you want to: a QR code is included if you would like to add it to a paper card.`,
      },
    ],
    steps: "how",
    faqs: [
      { q: "Are the birthday invitation cards free?", a: `Yes. Making and sharing a card is free, with no sign-up. Each card includes 100 visits; unlimited visits for one card are a one-time ${REG}.` },
      { q: "Is this for birthday greeting cards?", a: "No. Enveloved makes invitation cards, the kind you send to ask people to a party. It does not make cards for wishing someone a happy birthday." },
      { q: "Can I make a card for a first birthday?", a: "Yes. Cloud Nine and Confetti Pop suit a first birthday. Write the parents as the hosts and put “1” or “turns one” in the big number." },
      { q: "Can guests reply?", a: "Add a contact and guests can call or message that person from the card." },
    ],
    group: "celebration",
    dateModified: "2026-12-03",
  },
  "free-invitation-cards": {
    slug: "free-invitation-cards",
    featured: "envelope",
    label: "Free invitation cards",
    title: "Free Invitation Cards for Every Occasion",
    description: "Make free invitation cards online for weddings, engagements, birthdays, baby showers, graduations and parties. Pick a design, add your details and share one link. No sign-up, no ads.",
    blurb: "Every design, free to make and share, for any occasion.",
    answer:
      "Every invitation card on Enveloved is free to make and to share. Choose a design, pick the occasion, type your details and publish; you get a link to send to your guests. There is no sign-up, there are no ads, and every design is open to try, including the premium ones.",
    occasion: "party",
    occasions: [],
    galleryHeading: "All invitation card designs",
    lang: "en",
    sections: [
      stepsEn("free invitation card", "Choose the occasion and the wording changes to match."),
      {
        id: "free",
        heading: "What you get for free",
        items: [
          { term: "Every design", text: "All of them, including the premium designs with RSVP and a wishes wall." },
          { term: "Publishing and sharing", text: "A short link, a QR code, and a private link to edit the card later." },
          { term: "100 visits", text: "Each card can be opened 100 times, or 80 times on a premium design. That covers most gatherings." },
          { term: "No sign-up and no ads", text: "You can make and send a card without an account. A small “Made with Enveloved” line sits at the bottom." },
        ],
      },
      {
        id: "paid",
        heading: "The one thing that costs money",
        body: `If more people will open your card than the visits it includes, unlimited visits for that one card are a one-time ${REG}, or ${PREM} on a premium design. It is not a subscription. A design made only for you is quoted separately, before any work starts.`,
      },
      {
        id: "occasions",
        heading: "Cards for every occasion",
        items: [
          { term: "Weddings", text: "Wedding, engagement, reception, nikah, walima and mehndi cards, in the wording of your tradition." },
          { term: "Birthdays", text: "First birthdays, kids' parties and milestone years, with the age in big numbers." },
          { term: "Family occasions", text: "Baby showers, aqiqah, anniversaries, graduations and housewarmings." },
          { term: "Parties", text: "Dinner parties, reunions, festive lunches and anything else worth inviting people to." },
        ],
      },
    ],
    steps: "how",
    faqs: [
      { q: "Is it free with no catch?", a: `Making, publishing and sharing a card is free. Each card includes 100 visits (80 on premium designs). Only unlimited visits cost money: a one-time ${REG}, or ${PREM} on a premium design.` },
      { q: "Do I need to sign up?", a: "No. You can make and share a card without an account. Signing in with an emailed code is optional, and keeps your cards in one place." },
      { q: "Is there a watermark?", a: "There is no watermark over the card. A small “Made with Enveloved” line sits at the very bottom." },
      { q: "Can I print the cards?", a: "The cards are made to open from a link. We do not make printable files, but each card has a QR code you can add to something you print." },
    ],
    group: "celebration",
    footer: true,
    dateModified: "2026-12-03",
  },
  "baby-shower-invitation": {
    slug: "baby-shower-invitation",
    featured: "cloudnine",
    label: "Baby shower invitation",
    title: "Baby Shower Invitations to Send as a Link",
    description: "Make a baby shower invitation online with soft, playful designs. Add the parents-to-be, the date, the venue and a note about gifts, and share one link. Free to make.",
    blurb: "Soft, playful designs with a gifts note and a contact to reply to.",
    answer:
      "Make a baby shower invitation online: choose a design, add the name of the parent or parents-to-be, who is hosting, the date and the place, and send one link to the group. Guests get directions, a countdown and a calendar button, and a contact to reply to.",
    occasion: "babyshower",
    occasions: ["babyshower"],
    lang: "en",
    sections: [
      stepsEn("baby shower invitation", "Name the host and add a contact so guests know who to reply to."),
      {
        id: "designs",
        heading: "Designs for a baby shower",
        items: [
          { term: "Cloud Nine", text: "A watercolour mobile of clouds, a moon and gold stars that comes into focus as it opens." },
          { term: "Confetti Pop", text: "A wrapped gift whose lid flips up in a burst of confetti. Guests can tap to throw more." },
          { term: "Wildflower Lane", text: "Pressed meadow flowers on handmade paper, for a garden or afternoon-tea shower." },
        ],
      },
      {
        id: "details",
        heading: "Details guests ask about",
        items: [
          { term: "Gifts", text: "Switch on the gifts note and say what would be welcome, or that nothing is needed." },
          { term: "Is it a surprise", text: "Say so in your message, in plain words." },
          { term: "Who to reply to", text: "Add the host's WhatsApp or phone number as a contact button." },
          { term: "Theme or colours", text: "Use the dress code section for a colour theme, with swatches." },
        ],
      },
    ],
    steps: "how",
    faqs: [
      { q: "What should a baby shower invitation say?", a: "Who the shower is for, who is hosting, the date, time and place, how to reply and by when. If there is a theme or a note about gifts, add a line about it. For example: “Please join us for a baby shower honouring Amelia. Saturday 14 March, 2 pm, at Claire's house.”" },
      { q: "When should baby shower invitations go out?", a: "Four to six weeks before, so guests can keep the date free." },
      { q: "Can it be for both parents?", a: "Yes. Write both names and change the wording as you like; every line is editable." },
      { q: "Can guests RSVP on a baby shower invitation?", a: "The baby shower designs do not have a reply form. Add a contact button and guests can message or call the host from the invitation." },
    ],
    group: "celebration",
    dateModified: D,
  },
  "anniversary-invitation": {
    slug: "anniversary-invitation",
    featured: "scrapbook",
    label: "Anniversary invitation",
    title: "Wedding Anniversary Invitations, Online",
    description: "Make a wedding anniversary invitation online for a 25th, a 50th or any year. Add the couple, the number of years, the dinner details and a map, and share one link. Free to make.",
    blurb: "For a 25th, a 50th or any year, hosted by the couple or their family.",
    answer:
      "Make an anniversary invitation online: choose a design, add the couple's names and the number of years, who is hosting, and the time and place of the dinner or party. Share one link, and guests get the date in their calendar and directions to the venue.",
    occasion: "anniversary",
    occasions: ["anniversary"],
    lang: "en",
    sections: [
      stepsEn("anniversary invitation", "Put the number of years, such as “25 years”, in the big milestone line."),
      {
        id: "hosts",
        heading: "Who is inviting",
        items: [
          { term: "The couple", text: "“Together with our family, we invite you to celebrate our 30th wedding anniversary.”" },
          { term: "Their children", text: "“The children of Helen and Robert invite you to celebrate their parents' golden anniversary.”" },
          { term: "A surprise", text: "Write that it is a surprise in the message, and give an arrival time well before the couple's." },
        ],
      },
      {
        id: "designs",
        heading: "Designs that suit an anniversary",
        items: [
          { term: "Scrapbook", text: "A leather journal that opens on a kraft-paper page, with the invitation written in by hand." },
          { term: "Gilded Wreath", text: "A blind-embossed laurel wreath and a gold monogram, for a formal dinner." },
          { term: "Premiere", text: "Your names on an old cinema marquee, with the programme as a showtimes board." },
          { term: "Heirloom", text: "Shows your own photograph in a gilded frame, so you can use a portrait from the wedding day." },
        ],
      },
    ],
    steps: "how",
    faqs: [
      { q: "What do you write on an anniversary invitation?", a: "The couple's names, which anniversary it is, who is hosting, and the date, time and place. A line about how long they have been married, or where they married, makes it personal." },
      { q: "Can I add a photo of the couple?", a: "On Heirloom, yes: your photo appears inside its gilded frame. The other designs use their own artwork." },
      { q: "Can I use it for a vow renewal?", a: "Yes. Change the title on the first screen to “Renewal of vows” and add the ceremony and the dinner as two events." },
      { q: "Can I say that gifts are not expected?", a: "Yes. Switch on the gifts note and write, for example, “Your presence is the only gift we need.”" },
    ],
    group: "celebration",
    dateModified: D,
  },
  "graduation-invitation": {
    slug: "graduation-invitation",
    featured: "scroll",
    label: "Graduation invitation",
    title: "Graduation Party Invitations, Online",
    description: "Make a graduation invitation online for a party, a dinner or an open house. Add the graduate's name, the class year, the date and the venue, and share one link. Free to make.",
    blurb: "For the party or dinner after the ceremony.",
    answer:
      "Make a graduation invitation online: choose a design, add the graduate's name, the school or degree, the class year and the details of the party, and share one link with family and friends. Guests get a countdown, directions and a calendar button.",
    occasion: "graduation",
    occasions: ["graduation"],
    lang: "en",
    sections: [
      stepsEn("graduation invitation", "Put “Class of 2027” or the degree in the big milestone line."),
      {
        id: "designs",
        heading: "Designs for a graduation",
        items: [
          { term: "Scroll", text: "A parchment diploma that unrolls down the screen. Guests can tap it to toss graduation caps." },
          { term: "Confetti Pop", text: "A gift box that bursts into confetti, for a relaxed party." },
          { term: "Gatsby", text: "Brass lift doors opening on a navy sunburst, for an evening dinner." },
          { term: "Scrapbook", text: "A journal page with the invitation written in by hand." },
        ],
      },
      {
        id: "announcement",
        heading: "Invitation or announcement",
        body: "A graduation announcement tells people the news; an invitation asks them to come. The ceremony itself usually has a limited number of seats, so most families invite a wider circle to a party or a dinner afterwards. Say clearly which one this is: give the party's date, time and place, and leave the ceremony off unless the guest has a seat.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "What should a graduation invitation say?", a: "The graduate's name, what they are graduating from, the class year, and the party's date, time and place, plus who to reply to. For example: “Please join us to celebrate Sofia Marin, Class of 2027, at a garden party on Saturday 12 June at 4 pm.”" },
      { q: "When should graduation invitations go out?", a: "Three to four weeks before the party, or six weeks if guests have to travel." },
      { q: "Does it work for school, college and university?", a: "Yes. The wording is yours to write, so it suits a school leaving party, a university graduation or a professional qualification." },
      { q: "Can guests reply on the invitation?", a: "Add a contact button and guests can message or call you from the invitation. The graduation designs do not have a reply form." },
    ],
    group: "celebration",
    dateModified: D,
  },
  "housewarming-invitation": {
    slug: "housewarming-invitation",
    featured: "openhouse",
    label: "Housewarming invitation",
    title: "Housewarming Invitations with Your New Address",
    description: "Make a housewarming invitation online: a front door that opens, your new address with a map, and a time to drop by. Share one link. Free to make.",
    blurb: "A front door that opens, with your new address and a map.",
    answer:
      "Make a housewarming invitation online and send your new address with it. Add your names, the date, whether it is a sit-down meal or an open house with drop-in hours, and the address with a map. Guests tap for directions in Google Maps or Waze.",
    occasion: "housewarming",
    occasions: ["housewarming", "party"],
    lang: "en",
    sections: [
      stepsEn("housewarming invitation", "Give a start and an end time if guests can drop by when they like."),
      {
        id: "design",
        heading: "The Open House design",
        body: "Open House shows a teal front door with a brass knocker, your names on the brass plate and the day of the month as the house number. When guests tap, it knocks twice and swings open, and they walk through into a warm living room with your invitation below.",
      },
      {
        id: "tell",
        heading: "What to tell guests",
        items: [
          { term: "The address", text: "Written in full, with a map and directions buttons, since most guests have not been before." },
          { term: "Drop-in or sit-down", text: "“Drop by any time between 2 and 6” reads differently from “Lunch at 1”. Say which." },
          { term: "Parking and entry", text: "A short note on where to park, which bell to ring or which floor." },
          { term: "Gifts", text: "If you would rather not receive any, say so in the gifts note." },
        ],
      },
    ],
    steps: "how",
    faqs: [
      { q: "What do you write on a housewarming invitation?", a: "Your names, a line such as “We have moved. Come and see the new place”, the date and time, the address and how to reply." },
      { q: "When should you send housewarming invitations?", a: "Two to three weeks before is enough for most guests." },
      { q: "Can guests drop in at any time?", a: "Yes. Give the event a start and an end time, and say in your message that guests can come and go between them." },
      { q: "Can guests reply on the invitation?", a: "Add a contact button and guests can message or call you from the invitation. Open House does not have a reply form." },
    ],
    group: "celebration",
    dateModified: D,
  },
  "party-invitation": {
    slug: "party-invitation",
    featured: "velvet",
    label: "Party invitation",
    title: "Online Party Invitations for Any Reason",
    description: "Make a party invitation online for a dinner, a farewell, a retirement, a holiday party or no reason at all. Add the time, place and dress code, and share one link. Free to make.",
    blurb: "Dinner parties, farewells, retirements and themed nights.",
    answer:
      "Make a party invitation online for the occasions that do not have a card of their own: a dinner party, a farewell, a retirement, a holiday gathering or a get-together for no reason. Write your own title, add the time and place, and share one link in the group chat.",
    occasion: "party",
    occasions: ["party"],
    lang: "en",
    sections: [
      stepsEn("party invitation", "Change the title on the first screen to the name of your party."),
      {
        id: "kinds",
        heading: "Parties people make with it",
        items: [
          { term: "Dinner parties", text: "A time to arrive, a time to eat, and a line about what to bring." },
          { term: "Farewells and retirements", text: "Put the guest of honour's name in large type and the hosts above it." },
          { term: "Holiday and seasonal parties", text: "New Year's Eve, a summer barbecue or an end-of-year office party." },
          { term: "Themed nights", text: "Use the dress code section to set the theme and its colours." },
        ],
      },
      {
        id: "designs",
        heading: "Designs with some theatre",
        items: [
          { term: "Premiere", text: "Guests tear a cinema ticket and your names flip onto the marquee, one letter at a time." },
          { term: "Gatsby", text: "A lift dial swings to your date and brass doors slide open." },
          { term: "Confetti Pop", text: "A gift box flips its lid and throws confetti." },
          { term: "Emerald Deco", text: "Velvet curtains part on a gold arch, with RSVP and a wishes wall." },
        ],
      },
    ],
    steps: "how",
    faqs: [
      { q: "What should a party invitation include?", a: "What the party is for, who is hosting, the date, the start time and the place, how to reply, and anything guests need to know in advance, such as a dress code or whether they can bring someone." },
      { q: "How far ahead should I send it?", a: "Two to four weeks for a casual party, and six weeks or more for a big birthday, a holiday date or anything guests travel for." },
      { q: "Can I say whether guests can bring someone?", a: "Yes, in your message. The invitation does not limit how many people a guest brings, so say it in words." },
      { q: "Can guests RSVP?", a: "On Emerald Deco, yes: it is a premium design with a reply form. On the others, add a contact button and guests can message or call you." },
    ],
    group: "celebration",
    dateModified: D,
  },
  "digital-invitation-card": {
    slug: "digital-invitation-card",
    featured: "editorial",
    label: "Digital invitation card",
    title: "Digital Invitation Card Maker for Any Occasion",
    description: "Make a digital invitation card for any occasion: weddings, birthdays, graduations, housewarmings, anniversaries and parties. Share it as a link. Free to make.",
    blurb: "One maker for any occasion, shared as a link.",
    answer:
      "A digital invitation card is an invitation you send as a link instead of on paper. Make one here for any occasion: choose a design, add your details, and share the link by WhatsApp, text, Instagram or email. Guests open it on their phone, with directions, a countdown and a calendar button.",
    occasion: "party",
    occasions: ["party", "graduation", "housewarming", "anniversary", "birthday"],
    lang: "en",
    sections: [stepsEn("digital invitation", "Choose the occasion and the wording changes to match.")],
    steps: "how",
    faqs: [
      { q: "Is a digital invitation as nice as a printed one?", a: "It is different rather than lesser: it opens with an animation, plays soft music if you want, shows the map and can be corrected after it is sent. You also get a QR code if you print cards too." },
      { q: "Does it work on iPhone and Android?", a: "Yes. It opens in any modern phone browser, no app needed." },
    ],
    group: "celebration",
    dateModified: D,
  },

  // ── Nikah, walima and more ────────────────────────────────────────────────
  "indian-wedding-invitation": {
    slug: "indian-wedding-invitation",
    featured: "mor",
    label: "Indian wedding invitation",
    title: "Indian Wedding Invitation Cards, Made Online",
    description: "Make an Indian wedding invitation card online with every function on one link: haldi, mehndi, sangeet, the wedding and the reception. Hindi, Urdu, Bengali or English. Free to make.",
    blurb: "Every function on one link, in English, Hindi, Urdu or Bengali.",
    answer:
      "Make an Indian wedding invitation online and send every function on one link. Add the haldi, mehndi, sangeet, the wedding and the reception as separate days, each with its own time, venue and map. Choose the wording of your tradition, set the card in English, Hindi, Urdu or Bengali, and share it with family at home and abroad.",
    occasion: "wedding",
    occasions: ["wedding"],
    designs: ["mor", "mandap", "sheeshmahal", "haveli", "zardozi", "marigold", "doli", "aatishbazi", "shamiana", "jharokha", "gulab", "mangni"],
    galleryHeading: "Designs for an Indian wedding",
    lang: "en",
    sections: [
      stepsEn("Indian wedding invitation", "Add each function as its own day, and choose your tradition under Tradition & blessings."),
      {
        id: "functions",
        heading: "Every function, one link",
        body: "An Indian wedding is several events over several days, often in different places. Each function you add gets its own date, time, venue, directions and note, so a guest invited to everything sees the whole week, in order, with one button to save all of it to their calendar. Rename any function, add a muhurat or a dress code, or leave out the ones that are for family only.",
      },
      {
        id: "traditions",
        heading: "The wording of your tradition",
        items: [
          { term: "Hindu", text: "॥ श्री गणेशाय नमः ॥ at the top and a line asking guests to bless the couple." },
          { term: "Muslim", text: "The Bismillah in calligraphy, the salam, a dua for the couple and the Hijri date." },
          { term: "Christian", text: "A line such as “By the grace of God”, the church ceremony and a Bible verse." },
          { term: "Sikh and others", text: "The line at the top is yours to write, so ੴ or any other blessing can open the card." },
        ],
      },
      {
        id: "family",
        heading: "For family at home and abroad",
        body: "Relatives in another country open the same link. The times are shown for the place where the wedding is, the countdown is exact wherever they are, and they can switch the card to the language they read best. Grandparents who would rather hold a card can still have one: add the QR code to the cards you print.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "Can the card be in Hindi?", a: "Yes, and in Urdu or Bengali. Choose the main language, and let guests switch to English or another one. Anything you type yourself stays as you wrote it." },
      { q: "Can I put all the functions on one card?", a: "Yes. Add as many days as you need. The first screen shows the date range and the card counts down to the first function." },
      { q: "Is it free?", a: `Making and sharing the invitation is free and includes 100 visits, or 80 on a premium design. For a large wedding, unlimited visits for one invitation are a one-time ${REG}, or ${PREM} on a premium design.` },
      { q: "Can guests RSVP?", a: "On premium designs, such as Mandap, guests can say whether they are coming, to which functions and how many. On the other designs they can call or message the family contacts you add." },
      { q: "Can I play our own song?", a: "Yes. Paste a YouTube link in the editor and choose where the song starts. It plays through YouTube's own player when guests open the card." },
    ],
    group: "tradition",
    dateModified: "2026-12-03",
  },
  "hindu-wedding-invitation": {
    slug: "hindu-wedding-invitation",
    featured: "mandap",
    faith: "hindu",
    label: "Hindu wedding invitation",
    title: "Hindu Wedding Invitation Maker, Online",
    description: "Make a Hindu wedding invitation online with Shri Ganeshaya Namah at the top and the haldi, mehndi, sangeet, wedding and reception on one link. Free to make and share.",
    blurb: "Shri Ganeshaya Namah at the top, and every ceremony on one link.",
    answer:
      "Make a Hindu wedding invitation online: choose a design, pick Hindu as the tradition, and the card opens with ॥ श्री गणेशाय नमः ॥ above your names. Add the haldi, mehndi, sangeet, wedding and reception as separate days, each with its own time, venue and map, and send one link to every guest.",
    occasion: "wedding",
    occasions: ["wedding"],
    designs: ["mandap", "mor", "gilded", "marigold", "aatishbazi", "shamiana", "sheeshmahal", "emerald"],
    galleryHeading: "Designs for a Hindu wedding",
    lang: "en",
    sections: [
      stepsEn("Hindu wedding invitation", "Under Tradition & blessings choose Hindu, then add each ceremony as its own day."),
      {
        id: "wording",
        heading: "The wording a Hindu wedding card needs",
        items: [
          { term: "The invocation", text: "॥ श्री गणेशाय नमः ॥ at the top of the card. You can change it to another line, such as Shubh Vivah or your family's own." },
          { term: "Both families", text: "The hosts' names, then each of the couple as “son of” and “daughter of”, written the way your family writes them." },
          { term: "A blessing", text: "A line asking guests to bless the couple, with the blessings of Lord Ganesha and the elders. Replace it with a shloka or your own words." },
          { term: "English or Hindi", text: "Set the invitation in English or in Hindi, and let guests switch between the two." },
        ],
      },
      {
        id: "days",
        heading: "Every ceremony on one link",
        body: "A Hindu wedding is rarely one event. Add the haldi, the mehndi and sangeet, the wedding and the reception as separate days. Each shows its own date, time, venue and directions, the first screen shows the date range, and guests can save all of them to their calendar.\n\nThe Mandap and Mor designs start in this wording. Every other design can be switched to it in the editor, and nothing is fixed: rename a ceremony, remove one, or add a muhurat time in its note.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "Can I write the invitation in Hindi?", a: "Yes. Choose Hindi as the main language and the labels, dates and standard wording appear in Hindi. Anything you type yourself stays as you wrote it." },
      { q: "Can I add the muhurat?", a: "Yes. Put the muhurat time in the wedding's start time, or write it in the note under that day." },
      { q: "Can I change or remove Shri Ganeshaya Namah?", a: "Yes. The line at the top is a text field: change it, or clear it to leave the top of the card plain." },
      { q: "How much does it cost?", a: `Making and sharing the invitation is free and includes 100 visits, or 80 on a premium design. Unlimited visits for one invitation are a one-time ${REG}, or ${PREM} on a premium design.` },
      { q: "Can guests RSVP?", a: "On premium designs, such as Mandap, guests can say whether they are coming, to which ceremonies and how many. On the other designs they can call or message the family contacts you add." },
    ],
    group: "tradition",
    dateModified: "2026-12-01",
  },
  "christian-wedding-invitation": {
    slug: "christian-wedding-invitation",
    featured: "lace",
    faith: "christian",
    label: "Christian wedding invitation",
    title: "Christian Wedding Invitations, Made Online",
    description: "Make a Christian wedding invitation online with a Bible verse, the church ceremony and the reception on one link. Classic designs, directions and calendar. Free to make and share.",
    blurb: "A verse, the church ceremony and the reception on one link.",
    answer:
      "Make a Christian wedding invitation online: choose a design, pick Christian as the tradition, and add the church ceremony and the reception with their times and directions. The card can open with a short line such as “By the grace of God” and carry a Bible verse of your choice, and you send it to every guest as one link.",
    occasion: "wedding",
    occasions: ["wedding"],
    designs: ["lace", "filigree", "rosestudy", "wildflower", "botanica", "glasshouse", "atelier", "aisle"],
    galleryHeading: "Designs for a church wedding",
    lang: "en",
    sections: [
      stepsEn("Christian wedding invitation", "Under Tradition & blessings choose Christian, then add the ceremony and the reception."),
      {
        id: "wording",
        heading: "What a church wedding invitation says",
        items: [
          { term: "Who is inviting", text: "“Together with their families”, or the parents' names if they are hosting. Write it your way." },
          { term: "The ceremony", text: "The church, its address and the time the service starts, with a map and directions." },
          { term: "The reception", text: "Its own venue and time, so guests know where to go after the service." },
          { term: "A verse", text: "The card starts with 1 Corinthians 13:7–8. Replace it with the verse you have chosen, or leave it out." },
        ],
      },
      {
        id: "service",
        heading: "Ceremony and reception, each with its own details",
        body: "Many church weddings have the service in one place and the celebration in another. Add them as two events on the same day. Each has its own time, venue and Google Maps and Waze buttons, and guests can save both to their calendar. A programme can show the order of the day, from the service to the first dance.\n\nEvery design can be used with this wording. The line at the top is a text field, so a Nuptial Mass, a blessing or a civil ceremony followed by a church blessing can all be written exactly as you need.",
      },
    ],
    steps: "how",
    faqs: [
      { q: "Can I choose my own Bible verse?", a: "Yes. The verse is a text field. Type the verse and its reference, or switch the section off." },
      { q: "Can I write “Nuptial Mass” or “Holy Matrimony”?", a: "Yes. Every word is editable, including the title on the first screen, the invitation line and the name of each event." },
      { q: "Can the ceremony and the reception be at different places?", a: "Yes. Add them as two events. Each shows its own venue, time and directions." },
      { q: "How much does it cost?", a: `Making and sharing the invitation is free and includes 100 visits, or 80 on a premium design. Unlimited visits for one invitation are a one-time ${REG}, or ${PREM} on a premium design.` },
      { q: "Can guests RSVP?", a: "On premium designs, such as Glasshouse, Atelier Blanc and Clifftop Aisle, guests can say whether they are coming and how many. On the other designs they can call or message the contacts you add." },
    ],
    group: "tradition",
    dateModified: "2026-12-01",
  },
  "nikah-invitation-card": {
    slug: "nikah-invitation-card",
    featured: "majlis",
    label: "Nikah invitation card",
    title: "Nikah Invitation Card Maker, Free and Online",
    description: "Create a nikah invitation card online with Bismillah, salam and a dua for the couple. Share it on WhatsApp with maps and the Hijri date. Free.",
    blurb: "With Bismillah, the salam, a dua and the Hijri date, all optional.",
    answer:
      "Make a nikah invitation card online with Bismillah calligraphy, the salam and a dua for the couple, then share it as a link. Add the masjid or venue with directions, the time of the nikah, the Hijri date and the families' names. It's free and works on every phone.",
    occasion: "nikah",
    occasions: ["nikah", "walima", "wedding"],
    lang: "en",
    sections: [
      stepsEn("nikah invitation", "Turn on Bismillah, salam, the dua and the Hijri date if you want them."),
      {
        id: "touches",
        heading: "Islamic touches, all optional",
        items: [
          { term: "Bismillah", text: "As Nastaliq calligraphy or as Arabic text at the top of the card." },
          { term: "Salam", text: "Assalamu alaikum wa rahmatullahi wa barakatuh before the families' names." },
          { term: "Dua for the couple", text: "بَارَكَ اللَّهُ لَهُمَا with its meaning, or your own words." },
          { term: "Hijri date", text: "Shown under the date of each function." },
        ],
      },
    ],
    steps: "how",
    faqs: [
      { q: "Is music on by default for a nikah?", a: "No. For a nikah the background music starts off; you can turn it on if you want it." },
      { q: "Can I write the nikah card in Urdu?", a: "Yes. Choose Urdu as the main language and the card's wording, dates and labels appear in Urdu." },
      { q: "Can I add the walima on the same card?", a: "Yes. Add the walima as a second day with its own date, venue and map." },
    ],
    group: "tradition",
    dateModified: D,
  },
  "walima-invitation-card": {
    slug: "walima-invitation-card",
    featured: "kashi",
    label: "Walima invitation card",
    title: "Walima Invitation Card, Online and Free",
    description: "Design a walima invitation card online and share it as a WhatsApp link with the venue map, programme and dress code. Free, in English or Urdu.",
    blurb: "For the dinner after the nikah, with a programme and dress code.",
    answer:
      "Create a walima invitation card online: pick a design, add the couple's and hosts' names, the dinner time and venue, and send one link to everyone. Guests get directions, a countdown, the programme for the evening and a calendar button.",
    occasion: "walima",
    occasions: ["walima", "reception", "wedding", "nikah"],
    lang: "en",
    sections: [stepsEn("walima invitation", "Add a programme (arrival, dinner) and a dress code with colour swatches if you like.")],
    steps: "how",
    faqs: [
      { q: "What should a walima invitation say?", a: `Usually the hosts' names, a line such as “request the pleasure of your company at the Walima of”, the couple's names, then the date, time and venue. ${site.name} fills this in for you and you can rewrite any of it.` },
      { q: "Can I show the dress code?", a: "Yes. Turn on Dress code, write a note and add up to six colour swatches." },
    ],
    group: "tradition",
    dateModified: D,
  },
  "mehndi-invitation-card": {
    slug: "mehndi-invitation-card",
    featured: "marigold",
    label: "Mehndi invitation card",
    title: "Mehndi Invitation Card Maker: Colourful and Free",
    description: "Make a bright mehndi or dholki invitation online with marigold designs, a programme and music. Share it on WhatsApp in a minute. Free.",
    blurb: "Marigolds, music and the night's programme.",
    answer:
      "Make a mehndi invitation online with marigolds, paisleys and mehndi green, add the night's programme and the venue, and share it as a link. It opens as a curtain of marigold strings parts and can play soft music; guests can message the family on WhatsApp straight from the card.",
    occasion: "mehndi",
    occasions: ["mehndi", "wedding", "party"],
    lang: "en",
    sections: [stepsEn("mehndi invitation", "Add the dholki and mehndi rasm to the programme.")],
    steps: "how",
    faqs: [
      { q: "Can the mehndi be part of the wedding invitation?", a: "Yes. Either make a separate mehndi card or add the mehndi as one of the days on the main wedding invitation." },
      { q: "Can I change the colours?", a: "Yes. Choose a colour palette or set your own colours." },
    ],
    group: "tradition",
    dateModified: D,
  },
  "aqiqah-invitation-card": {
    slug: "aqiqah-invitation-card",
    featured: "cloudnine",
    label: "Aqiqah invitation card",
    title: "Aqiqah Invitation Card Maker, Free",
    description: "Make an aqiqah invitation card online with the baby's name, Bismillah and a dua, and share it on WhatsApp. Soft designs, maps and calendar. Free.",
    blurb: "The baby's name, the parents, Bismillah and a dua.",
    answer:
      "Make an aqiqah invitation online: add your baby's name, the parents, the date and the venue, turn on Bismillah and a dua for the child if you like, and share one link with family and friends. Gentle designs with clouds, moons and stars.",
    occasion: "aqiqah",
    occasions: ["aqiqah", "babyshower"],
    lang: "en",
    sections: [stepsEn("aqiqah invitation", "Write the parents as hosts, for example “Yusuf & Hira”.")],
    steps: "how",
    faqs: [
      { q: "What is written on an aqiqah card?", a: `Usually a line of thanks to Allah, the baby's name, the parents' names, and the date, time and place. ${site.name} fills in gentle wording you can change.` },
      { q: "Is there music?", a: "For aqiqah the music starts off; you can turn it on if you want it." },
    ],
    group: "tradition",
    dateModified: D,
  },
  "kad-kahwin-digital": {
    slug: "kad-kahwin-digital",
    featured: "songket",
    label: "Kad kahwin digital",
    title: "Kad Kahwin Digital Percuma",
    description: "Buat kad kahwin digital percuma dalam beberapa minit. Pilih reka bentuk, isi nama, tarikh dan lokasi, dan kongsi satu pautan di WhatsApp. Google Maps, Waze dan kalendar.",
    blurb: "A Malay wedding card, on a page written in Bahasa Melayu.",
    answer:
      "Buat kad kahwin digital secara percuma: pilih reka bentuk, isi nama pengantin dan ibu bapa, tarikh, masa dan lokasi majlis, kemudian kongsi satu pautan di WhatsApp. Tetamu boleh buka kad, lihat kiraan detik, dapatkan arah melalui Google Maps atau Waze dan simpan tarikh dalam kalendar.",
    occasion: "wedding",
    occasions: ["wedding", "nikah", "walima", "engagement"],
    lang: "ms",
    sections: [
      {
        id: "how",
        heading: "Cara buat kad kahwin digital",
        items: [
          { term: "Pilih reka bentuk", text: "Contohnya Songket dengan folder songket merah hati dan benang emas, atau mana-mana reka bentuk lain. Buka dahulu untuk melihat animasinya." },
          { term: "Isi maklumat majlis", text: "Nama pengantin, ibu bapa, tarikh, masa, lokasi dan aturcara majlis. Pilih Bahasa Melayu sebagai bahasa utama." },
          { term: "Terbitkan dan kongsi", text: "Pilih pautan anda, terbitkan, dan hantar di WhatsApp. Simpan pautan edit peribadi untuk ubah maklumat kemudian." },
        ],
      },
      {
        id: "ciri",
        heading: "Apa yang ada dalam setiap kad",
        items: [
          { term: "Animasi pembukaan", text: "Sampul surat dibuka dan kad diangkat keluar, pintu atau tirai." },
          { term: "Lokasi", text: "Butang Google Maps dan Waze, serta peta." },
          { term: "Tambah ke kalendar", text: "Google Calendar, Apple dan Outlook." },
          { term: "Hubungi", text: "Butang WhatsApp dan panggilan untuk wakil keluarga." },
        ],
      },
    ],
    steps: "how",
    faqs: [
      { q: "Adakah kad kahwin digital ini percuma?", a: `Ya. Membuat, menerbitkan dan berkongsi kad adalah percuma, tanpa pendaftaran dan tanpa iklan. Setiap kad termasuk 100 lawatan (80 untuk reka bentuk premium). Jika perlu lebih, lawatan tanpa had untuk kad itu ialah bayaran sekali sahaja sebanyak ${REG} (${PREM} untuk reka bentuk premium).` },
      { q: "Boleh ubah maklumat selepas kad dikongsi?", a: "Boleh. Gunakan pautan edit peribadi anda; tetamu akan nampak maklumat terkini pada pautan yang sama." },
      { q: "Boleh tetamu RSVP?", a: "Boleh, pada reka bentuk premium. Hidupkan RSVP dan tetamu boleh menyatakan sama ada mereka hadir, majlis yang mana dan berapa orang; jawapan ada pada halaman peribadi yang hanya anda boleh buka. Pada reka bentuk lain, tetamu boleh menghubungi wakil keluarga melalui WhatsApp terus dari kad." },
    ],
    group: "tradition",
    dateModified: D,
  },
};

export const PAGE_LIST = Object.values(PAGES);

/** The pages listed in the footer and the "other occasions" chips; the rest are on /invitations. */
export const FOOTER_PAGES = PAGE_LIST.filter((p) => p.footer);

export const pageFaqs = (page: LandingPage) => page.faqs;
