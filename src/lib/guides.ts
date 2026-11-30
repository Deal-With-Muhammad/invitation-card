import { UNLOCK_PRICE_CENTS, usd } from "./pricing";
import { site } from "./site";

// Articles under /guides. General advice about invitations, written for hosts in any
// country. Anything said about the product must match src/lib/site.ts.

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  /** Wording to copy. "card" is set like an invitation, "message" like a chat or email. */
  | { type: "example"; kind: "card" | "message"; label?: string; lines: string[] };

export type GuideSection = { id: string; heading: string; blocks: GuideBlock[] };

export type Guide = {
  slug: string;
  /** Short anchor text for links and breadcrumbs. */
  label: string;
  title: string;
  description: string;
  /** The answer, in the first paragraph. */
  intro: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  /** Landing-page slugs (src/lib/pages.ts) linked from the closing call to action. */
  related: string[];
  datePublished: string;
  dateModified: string;
};

const D = "2026-12-01";

const REG = usd(UNLOCK_PRICE_CENTS.regular);
const PREM = usd(UNLOCK_PRICE_CENTS.premium);

const p = (text: string): GuideBlock => ({ type: "p", text });
const ul = (...items: string[]): GuideBlock => ({ type: "list", items });
const ol = (...items: string[]): GuideBlock => ({ type: "list", items, ordered: true });
const card = (label: string, ...lines: string[]): GuideBlock => ({ type: "example", kind: "card", label, lines });
const message = (label: string, ...lines: string[]): GuideBlock => ({ type: "example", kind: "message", label, lines });

export const GUIDES: Record<string, Guide> = {
  "wedding-invitation-wording": {
    slug: "wedding-invitation-wording",
    label: "Wedding invitation wording",
    title: "Wedding Invitation Wording: Examples for Every Kind of Host",
    description: "How to word a wedding invitation, with examples you can copy: formal and casual, hosted by parents, by both families or by the couple.",
    intro:
      "Every wedding invitation answers the same five questions: who is inviting, who is getting married, when, where, and how to reply. The wording changes with who is hosting and how formal the day is. Below are the parts of an invitation in order, then examples you can copy and adapt.",
    sections: [
      {
        id: "parts",
        heading: "The parts of a wedding invitation, in order",
        blocks: [
          ol(
            "The host line: who is issuing the invitation.",
            "The request line: “request the pleasure of your company” or “invite you to celebrate”.",
            "The couple's names.",
            "The date and the time.",
            "The venue, with its town or city.",
            "What follows the ceremony: “Reception to follow” or “Dinner and dancing to follow”.",
            "How to reply, and by when.",
          ),
          p("On paper, the dress code and the reply details traditionally sat on separate cards. On a digital invitation they are simply further down the page."),
        ],
      },
      {
        id: "formal",
        heading: "Formal wording, hosted by one set of parents",
        blocks: [
          p("This is the traditional form in English. The parents invite, in the third person, and the date and time are written out in words."),
          card(
            "Formal, hosted by the bride's parents",
            "Mr and Mrs Jonathan Harper",
            "request the pleasure of your company",
            "at the marriage of their daughter",
            "Eleanor Rose",
            "to",
            "Mr Samuel Okafor",
            "on Saturday, the twelfth of June",
            "at three o'clock in the afternoon",
            "St Mary's Church, Bath",
            "and afterwards at Priory Gardens",
          ),
          p("By long convention, “request the honour of your presence” is used for a ceremony in a place of worship and “request the pleasure of your company” for anywhere else. Few guests will notice either way, so use the one that sounds like your family."),
        ],
      },
      {
        id: "both-families",
        heading: "Hosted by both families",
        blocks: [
          card(
            "Both families, names left out",
            "Together with their families",
            "Priya Nair",
            "and",
            "Thomas Lindqvist",
            "invite you to celebrate their marriage",
            "Saturday 12 June 2027 at 4 pm",
            "The Orangery, Gothenburg",
            "Dinner and dancing to follow",
          ),
          p("“Together with their families” is useful when both sets of parents are contributing, when parents are divorced or remarried, or when you would rather not list several names. If you do want to name everyone, give each family its own line."),
          card(
            "Both sets of parents named",
            "Mr and Mrs Rajan Nair",
            "and Mr and Mrs Erik Lindqvist",
            "request the pleasure of your company",
            "at the marriage of their children",
            "Priya and Thomas",
          ),
        ],
      },
      {
        id: "couple",
        heading: "The couple hosting",
        blocks: [
          p("When you are hosting your own wedding, your names take the place of the host line."),
          card(
            "Couple hosting, formal",
            "Camille Laurent",
            "and",
            "Daniel Reyes",
            "request the pleasure of your company",
            "at their wedding",
            "Saturday, the twelfth of June 2027",
            "at four o'clock",
            "Casa del Mar, Valencia",
          ),
          card(
            "Couple hosting, relaxed",
            "Camille and Daniel are getting married",
            "and would love you to be there",
            "Saturday 12 June 2027, 4 pm",
            "Casa del Mar, Valencia",
            "Dinner, drinks and dancing afterwards",
          ),
        ],
      },
      {
        id: "casual",
        heading: "Casual wording",
        blocks: [
          p("Casual does not mean vague. Keep the five facts and loosen everything around them: first names only, numerals for the date, and a sentence that sounds like you."),
          card("Casual", "We're getting married.", "Aisha & Ben", "12 June 2027, 4 pm", "The Old Boathouse, Lake Road", "Come for the vows, stay for the party."),
          card(
            "Casual, with a line of your own",
            "After eight years, two flats and one very patient dog,",
            "Mei and Jack are finally doing it.",
            "Join us on Saturday 12 June 2027 at 3 pm",
            "Fernhill Farm, Daylesford",
            "Food, music and a long evening to follow",
          ),
        ],
      },
      {
        id: "rules",
        heading: "Small rules that prevent confusion",
        blocks: [
          ul(
            "Write the day of the week as well as the date. It catches mistakes, both yours and your guests'.",
            "Give the year, and say am or pm unless the hour makes it obvious.",
            "Name the town or city with the venue, especially if guests are travelling.",
            "Spell out who is invited. On paper this is the envelope; with a link, say it in the message you send: “We would love you and Maria to join us.”",
            "If children are not invited, say it kindly and plainly: “We love your little ones, but this will be an adults-only celebration.”",
            "Use one style throughout. If the date is written in words, the time should be too.",
          ),
        ],
      },
      {
        id: "enveloved",
        heading: `Wording on ${site.name}`,
        blocks: [
          p(`Each design on ${site.name} comes with wording filled in for the occasion, and every line of it can be rewritten: the title on the first screen, the host line, the invitation line, your message and the closing. Paste in any of the examples above and the preview shows how it reads on the card.`),
        ],
      },
    ],
    faqs: [
      { q: "Whose name goes first on a wedding invitation?", a: "Traditionally the bride's name comes first when her parents are hosting. When the couple hosts there is no rule: use alphabetical order, or whichever order sounds better said aloud." },
      { q: "Should the date be written in words or numbers?", a: "Words for a formal invitation, numbers for a relaxed one. Either way, include the day of the week." },
      { q: "How do you word an invitation when parents are divorced?", a: "List each parent on a separate line, without “and” between them, or use “Together with their families” and leave individual names out." },
      { q: "How do you mention a parent who has died?", a: "Name them alongside their child rather than as a host, for example “Eleanor, daughter of Jonathan Harper and the late Margaret Harper”." },
    ],
    related: ["wedding-invitation-maker", "wedding-invitation-templates", "digital-wedding-invitation"],
    datePublished: D,
    dateModified: D,
  },

  "when-to-send-wedding-invitations": {
    slug: "when-to-send-wedding-invitations",
    label: "When to send wedding invitations",
    title: "When to Send Wedding Invitations and Save the Dates",
    description: "A timeline for save the dates, wedding invitations and RSVP deadlines, with different dates for local, destination and short-notice weddings.",
    intro:
      "Send save the dates six to eight months before the wedding and invitations two to three months before, with replies due three to four weeks before the day. Destination weddings and weddings on holiday weekends need longer. The reasoning behind each date is below, so you can adjust it to your own plans.",
    sections: [
      {
        id: "timeline",
        heading: "The timeline at a glance",
        blocks: [
          ul(
            "9 to 12 months before: save the dates for a destination wedding or a holiday weekend.",
            "6 to 8 months before: save the dates for a wedding close to home.",
            "4 to 6 months before: invitations for a destination wedding.",
            "2 to 3 months before: invitations for a wedding close to home.",
            "3 to 4 weeks before: the reply-by date.",
            "1 to 2 weeks before: final numbers to the venue and caterer. Ask yours for their exact date.",
          ),
        ],
      },
      {
        id: "save-the-dates",
        heading: "Save the dates",
        blocks: [
          p("A save the date exists so that guests keep the day free and start thinking about travel. You do not need a venue to send one: your names, the date and the city are enough."),
          p("Only send one to people you are certain to invite. A save the date is a promise that an invitation will follow, and it cannot be taken back politely."),
        ],
      },
      {
        id: "invitations",
        heading: "Invitations",
        blocks: [
          p("Send invitations once the details guests need are fixed: the start time, the venue and the events they are invited to. Two to three months gives people time to arrange travel, childcare and time off, without being so early that the invitation is forgotten."),
          p("If you did not send save the dates, lean towards the earlier end of that range."),
        ],
      },
      {
        id: "destination",
        heading: "Destination weddings and guests from abroad",
        blocks: [
          p("Flights and rooms are easier to find early, and some guests need a visa or have to book leave months ahead. Send save the dates nine to twelve months before and invitations four to six months before."),
          p("Include the dates of every event, not only the ceremony, so that guests know how many nights to book."),
        ],
      },
      {
        id: "rsvp-deadline",
        heading: "The RSVP deadline",
        blocks: [
          p("Work backwards from your venue. Ask the venue and the caterer when they need final numbers, then set your reply-by date one to two weeks before that. The gap is for chasing the people who have not answered, and there are always some. For most weddings this puts the deadline three to four weeks before the day."),
          message("Ways to say it", "Please reply by 15 May 2027.", "Kindly let us know by 15 May so we can save you a seat."),
        ],
      },
      {
        id: "short-notice",
        heading: "Short notice",
        blocks: [
          p("If the wedding is less than three months away, skip the save the date and send the invitation straight away. A digital invitation helps here, because it reaches guests the moment you send the link."),
          p("Six weeks' notice is workable for a local wedding. With less than that, call or message your most important guests personally before the invitation goes out."),
        ],
      },
      {
        id: "changes",
        heading: "If plans change after you send",
        blocks: [
          p(`Tell guests directly and quickly. With a paper invitation that means a second mailing or a round of phone calls. With an invitation made on ${site.name}, you edit it through your private edit link and the link guests already have shows the new details. Send a short message as well, so that nobody misses the change: the invitation does not notify guests by itself.`),
        ],
      },
    ],
    faqs: [
      { q: "Is three months too early to send wedding invitations?", a: "No. Three months is at the early end of normal and suits weddings where guests travel. Much earlier than that, it is better to send a save the date first and the invitation later." },
      { q: "Do you have to send save the dates?", a: "No. They are most useful when guests need to travel, when the date falls in a busy season, or when the wedding is more than six months away." },
      { q: "Can we send invitations in two rounds?", a: "Yes, if you leave enough time. If you plan to invite more people as others decline, send the first invitations about twelve weeks ahead with an early reply-by date, so that the second group still gets at least six weeks' notice." },
      { q: "When should the RSVP deadline be?", a: "For most couples, three to four weeks before the wedding: one to two weeks ahead of the date your venue or caterer needs final numbers." },
    ],
    related: ["save-the-date", "destination-wedding-invitation", "wedding-invitation-with-rsvp"],
    datePublished: D,
    dateModified: D,
  },

  "what-to-include-in-a-wedding-invitation": {
    slug: "what-to-include-in-a-wedding-invitation",
    label: "What to include in an invitation",
    title: "What to Include in a Wedding Invitation: A Checklist",
    description: "A checklist of what a wedding invitation must say, what is worth adding, what travelling guests need and what to leave out.",
    intro:
      "A wedding invitation has to give guests enough to turn up at the right place, on the right day, dressed for it, having told you they are coming. Everything else is optional. This checklist separates the essentials from the extras and says where each one belongs.",
    sections: [
      {
        id: "essentials",
        heading: "The essentials",
        blocks: [
          ul(
            "Who is hosting: the couple, one family or both.",
            "The couple's names, spelled the way you want them remembered.",
            "The date, with the day of the week and the year.",
            "The start time of the ceremony. If you want guests seated early, say so: “Guests are asked to be seated by 2.45 pm.”",
            "The venue and its town or city, with the full address for the map.",
            "How to reply, and by when.",
          ),
        ],
      },
      {
        id: "worth-adding",
        heading: "Usually worth adding",
        blocks: [
          ul(
            "What happens after the ceremony. “Dinner and dancing to follow” tells guests they will be fed and that it will be a late night.",
            "The dress code, in one line.",
            "Every event the guest is invited to, each with its own time and place.",
            "Whether children and partners are invited.",
            "A name and number for questions, ideally someone other than the couple.",
          ),
        ],
      },
      {
        id: "travel",
        heading: "For guests who are travelling",
        blocks: [
          ul(
            "The nearest airport or station, and how to get from there to the venue.",
            "Places to stay nearby, at more than one price.",
            "Transport between venues, and the time of the last ride back.",
            "Where to park.",
            "The local time zone, if guests are coming from abroad.",
          ),
        ],
      },
      {
        id: "care",
        heading: "Things to word with care",
        blocks: [
          p("Gifts. Traditional etiquette keeps gift lists off the invitation itself. Guests do want to know, though, so the usual compromise is a short, separate note, placed last."),
          message("A gifts note", "Your presence is the best gift. If you would like to give something, a contribution to our honeymoon would be warmly received."),
          p("An adults-only wedding. Say it once, kindly, and do not apologise at length."),
          message("Adults only", "To let everyone relax and enjoy the evening, we have chosen to make our day adults only."),
          p("Phones during the ceremony. If you would like guests to put them away, ask before the day."),
          message("An unplugged ceremony", "We invite you to be fully present with us. Please keep phones and cameras away during the ceremony."),
        ],
      },
      {
        id: "leave-out",
        heading: "What to leave out",
        blocks: [
          ul(
            "Anything that is not decided yet. A wrong detail is worse than a missing one.",
            "Long personal stories. A line or two in your message is enough.",
            "Events that only some guests are invited to. Give those guests a separate invitation.",
            "Abbreviations and in-jokes that older relatives will not follow.",
          ),
        ],
      },
      {
        id: "enveloved",
        heading: `Where each item goes on an ${site.name} invitation`,
        blocks: [
          ul(
            "Hosts, names and your message: the first part of the invitation, with every line editable.",
            "Events: each has its own date, time and venue, with a map and buttons for Google Maps and Waze.",
            "Timings: the programme section.",
            "Dress code: a note with up to six colour swatches.",
            "Travel, places to stay and parking: up to four extra blocks with your own titles.",
            "Gifts: an optional gifts note.",
            "Questions: contact buttons for WhatsApp and calls.",
            "Replies: an RSVP form on premium designs, and contact buttons on the others.",
          ),
        ],
      },
    ],
    faqs: [
      { q: "Do you put the venue's address on a wedding invitation?", a: "Give the venue name and its town at least. On a digital invitation, add the full address so the map button takes guests to the right door." },
      { q: "Should a wedding invitation mention gifts?", a: "Not in the main wording. If you want to say something, keep it to a short, separate note at the end, and make it clear that a gift is not expected." },
      { q: "Do you need to include an end time?", a: "Not traditionally, but it helps guests book transport and babysitters. “Carriages at midnight” is the classic British way to say it; “The evening ends at midnight” works anywhere." },
      { q: "How do you make clear who is invited?", a: "Name them. In the message you send with the link, write “We would love you and Marco to come” or “The invitation is for the four of you.” If only one person is invited, address the message to them alone." },
    ],
    related: ["wedding-invitation-maker", "digital-wedding-invitation", "destination-wedding-invitation"],
    datePublished: D,
    dateModified: D,
  },

  "digital-vs-paper-wedding-invitations": {
    slug: "digital-vs-paper-wedding-invitations",
    label: "Digital or paper invitations",
    title: "Digital vs Paper Wedding Invitations: A Fair Comparison",
    description: "Digital and paper wedding invitations compared on cost, time, changes, replies and keepsakes, including the weddings where paper is the better choice.",
    intro:
      "Digital invitations are faster, cheaper and easier to correct. Paper invitations are an object people keep, and they reach guests who do not live on their phones. Neither is more correct. We make digital invitations, so read this knowing which side we stand on; we have tried to be fair to paper, and there are weddings where it is the better choice.",
    sections: [
      {
        id: "cost",
        heading: "Cost",
        blocks: [
          p("Paper costs grow with the guest list: design, printing, envelopes and postage for every household, and more again for international post or for finishes such as foil and letterpress. A digital invitation costs about the same for twenty guests as for five hundred."),
          p(`On ${site.name}, making and sharing an invitation is free and includes 100 visits (80 on premium designs). Unlimited visits for one invitation are a one-time ${REG}, or ${PREM} for a premium design.`),
        ],
      },
      {
        id: "time",
        heading: "Time",
        blocks: [
          p("Paper needs lead time for proofs, printing, addressing and delivery, and longer still for guests overseas. A digital invitation can be made in an evening and arrives when you send it. That matters most for short engagements and for guests in other countries."),
        ],
      },
      {
        id: "changes",
        heading: "Changes and mistakes",
        blocks: [
          p("A typo or a change of venue on paper means a reprint or a correction slip. A digital invitation can be edited after it is sent, and the same link shows the new version. For many couples this is the largest practical difference, because plans do change between sending the invitation and the day."),
        ],
      },
      {
        id: "replies",
        heading: "Replies",
        blocks: [
          p("Paper invitations traditionally include a reply card and an addressed envelope, which guests fill in and post. Online replies are quicker for guests and arrive in one place."),
          p(`On ${site.name}, premium designs have an RSVP form and the other designs have contact buttons, so guests reply by message or call. Whichever format you choose, some guests will need chasing.`),
        ],
      },
      {
        id: "guests",
        heading: "What guests can do with it",
        blocks: [
          ul(
            "Digital: tap for directions, add the dates to a calendar, see a countdown, switch language, and watch the invitation open with an animation and music.",
            "Paper: stand it on a shelf, pin it to the fridge and keep it in an album. It needs no battery and no signal.",
          ),
        ],
      },
      {
        id: "paper-better",
        heading: "When paper is the better choice",
        blocks: [
          ul(
            "Many of your guests do not use smartphones or messaging apps.",
            "Your families expect a card delivered by hand. In many communities the visit matters as much as the card.",
            "The wedding is very formal and the stationery is part of the occasion.",
            "You want a keepsake, for yourselves or for parents and grandparents.",
            "You have postal addresses for your guests but no phone numbers or email addresses.",
          ),
        ],
      },
      {
        id: "digital-better",
        heading: "When digital is the better choice",
        blocks: [
          ul(
            "Guests are spread over several countries.",
            "The wedding is only a few months away.",
            "Details are likely to change.",
            "There are several events over several days, each with its own venue.",
            "The guest list is long or the budget is tight.",
          ),
        ],
      },
      {
        id: "both",
        heading: "Doing both",
        blocks: [
          p("Many couples do. Send the link to everyone, and have a small run of cards printed for grandparents, for the people who will keep one, and for hand delivery."),
          p(`Publishing on ${site.name} gives you a QR code as well as a link. Add the code to the paper card and it opens the invitation, with the map, the calendar button and any later changes. We do not print or post cards ourselves, so the paper side is with a printer of your choice.`),
        ],
      },
    ],
    faqs: [
      { q: "Is it rude to send a digital wedding invitation?", a: "No. It is now common, including for formal weddings. What guests notice is care: a clear invitation, sent personally, with their names in the message." },
      { q: "Are digital invitations cheaper than paper?", a: "Usually by a wide margin, because there is no printing or postage and the cost does not rise with each guest." },
      { q: "Will older guests manage a digital invitation?", a: "Many will, since it opens from a link with nothing to install. For those who will not, have a card printed, or ask a relative to show them the invitation and note the date." },
      { q: "Can we send digital save the dates and paper invitations?", a: "Yes, and it is a common split: the save the date is quick and informal, and the paper invitation follows as the formal one." },
    ],
    related: ["digital-wedding-invitation", "animated-wedding-invitation", "wedding-invitation-maker"],
    datePublished: D,
    dateModified: D,
  },

  "how-to-send-a-wedding-invitation-on-whatsapp": {
    slug: "how-to-send-a-wedding-invitation-on-whatsapp",
    label: "Sending invitations on WhatsApp",
    title: "How to Send a Wedding Invitation on WhatsApp, Text or Email",
    description: "How to send a wedding invitation by WhatsApp, text message or email: why a link works better than a file, what to write, and what to check first.",
    intro:
      "Send the invitation as a link, in a personal message to each guest or household, and not only as a post in a large group. A link opens straight away on any phone, shows a preview in the chat, and still works if you correct a detail later. The steps and the wording are below.",
    sections: [
      {
        id: "format",
        heading: "Link, image, PDF or video",
        blocks: [
          ul(
            "An image is simple, but nothing on it can be tapped, the text is small on a phone and it cannot be corrected once sent.",
            "A PDF opens in a separate viewer and is usually laid out for paper, which is awkward on a small screen.",
            "A video file is large, gets compressed by messaging apps and cannot hold a working map or calendar button.",
            "A link opens in the browser, shows a preview in the chat, and can carry a map, a calendar button and a way to reply.",
          ),
        ],
      },
      {
        id: "personal",
        heading: "Send it personally",
        blocks: [
          p("A wedding invitation dropped into a group of two hundred people reads like an announcement. Message each guest or household on their own and use their names. It takes an evening, and it also settles exactly who is invited."),
          message("To a couple", "Dear Maria and Paolo, we are getting married on 12 June and would love you both to be there. Everything is in our invitation: [link]. Please let us know by 15 May."),
          message("To a family", "Dear Aunt Grace, with great joy we invite you, Uncle Peter and the children to our wedding. The details are here: [link]"),
          message("To a close friend", "It's happening. 12 June, Valencia. Here is your invitation: [link]. Tell me you're coming."),
        ],
      },
      {
        id: "whatsapp",
        heading: "On WhatsApp, step by step",
        blocks: [
          ol(
            "Copy your invitation link.",
            "Open the chat with the guest and write your message, with the link on its own line at the end.",
            "Wait a moment for the preview to appear above the message, then send.",
            "For a long list, a broadcast list sends the same message to each person privately. WhatsApp only delivers a broadcast to people who have saved your number, so check with anyone who does not reply.",
            "After the personal messages, post the link in the family group and pin it, so people can find it again.",
          ),
        ],
      },
      {
        id: "text",
        heading: "By text message",
        blocks: [
          p("Keep it short, put the link last and sign it with your names, since not everyone has your number saved. Some phones show a preview for links in texts and some do not, so say in words what the link is."),
          message("A text message", "Hello Mr Tan, this is Wei Ling and Marcus. We would be honoured to have you at our wedding on 12 June. Our invitation: [link]"),
        ],
      },
      {
        id: "email",
        heading: "By email",
        blocks: [
          p("Use a subject line that guests can find again by searching, such as “Wedding invitation: Priya and Thomas, 12 June 2027”. Put the key facts in the body as well as the link, so that the email is useful even before the link is opened."),
          p("If you write to several people at once, put their addresses in Bcc so that you do not share everyone's email address. Sending one email per household is better."),
        ],
      },
      {
        id: "checks",
        heading: "Before you send",
        blocks: [
          ul(
            "Open the link on a phone and read every line, especially names, dates and times.",
            "Tap the map button and check that it leads to the right entrance.",
            "Send it to one trusted person first and ask what was unclear.",
            "Decide your reply-by date and put it in the message.",
            "Keep your own list of who has been sent the link and who has replied.",
          ),
        ],
      },
      {
        id: "enveloved",
        heading: `Sending an ${site.name} invitation`,
        blocks: [
          p(`Publishing gives you a short link and a QR code. Paste the link into any chat, text or email. Guests do not need an app or an account to open it. We do not send messages to your guests for you, and we do not keep a guest list, so the sending and the list stay with you.`),
          p(`Each invitation includes 100 visits (80 on premium designs), and every opening of the link counts as one. If your list is long, unlimited visits for that invitation are a one-time ${REG}, or ${PREM} for a premium design.`),
        ],
      },
    ],
    faqs: [
      { q: "Is it acceptable to send a wedding invitation on WhatsApp?", a: "Yes, where your guests use it day to day. Send it as a personal message with the guest's name, not only as a post in a group." },
      { q: "Why does my link not show a preview?", a: "Chat apps fetch the preview when you paste the link. Paste it, wait a moment for the preview to appear, then send. If you send at once, the app may skip it." },
      { q: "Should I send the invitation in a group chat?", a: "As a second step, yes. Invite people personally first, then post the link in the group so that it is easy to find later." },
      { q: "How do I invite guests who do not use WhatsApp?", a: "Send the same link by text or email. For guests without a smartphone, call them and follow up with a printed card." },
    ],
    related: ["digital-wedding-invitation", "wedding-invitation-maker", "wedding-invitation-with-rsvp"],
    datePublished: D,
    dateModified: D,
  },

  "save-the-date-wording": {
    slug: "save-the-date-wording",
    label: "Save the date wording",
    title: "Save the Date Wording: Examples to Copy",
    description: "What to write on a save the date, with wording for formal, casual, destination and changed-date announcements, and what to leave for the invitation.",
    intro:
      "A save the date says three things: who is getting married, on what date and in which place. It also promises that an invitation will follow. It should be readable at a glance. Here is what to include, with wording for formal, casual, destination and changed-date announcements.",
    sections: [
      {
        id: "needs",
        heading: "What a save the date needs",
        blocks: [
          ul("Your names.", "The date, or the first and last day if the celebrations run over several days.", "The town or city, and the country if guests will travel.", "A line saying that an invitation will follow."),
          p("Leave the rest for the invitation: the venue and the start time, the dress code, anything about gifts, and any request for a reply."),
        ],
      },
      {
        id: "classic",
        heading: "Classic wording",
        blocks: [
          card("Classic", "Save the date", "Eleanor Harper and Samuel Okafor", "are getting married", "Saturday 12 June 2027", "Bath, England", "Formal invitation to follow"),
          card("Classic, shorter", "Please save the date", "for the wedding of", "Priya Nair and Thomas Lindqvist", "12 June 2027", "Gothenburg, Sweden", "Invitation to follow"),
        ],
      },
      {
        id: "casual",
        heading: "Casual wording",
        blocks: [
          card("Casual", "We're getting married.", "Aisha & Ben", "12 June 2027, Cape Town", "Keep the day free. Invitation to follow."),
          card("Casual, playful", "Mark your calendar", "Mei and Jack are finally doing it", "12 June 2027, Melbourne", "More to come"),
        ],
      },
      {
        id: "destination",
        heading: "Destination and multi-day weddings",
        blocks: [
          p("Tell guests that travel is involved and how many days to set aside. This is the information they need earliest."),
          card("Destination", "Save the dates", "Camille and Daniel", "10 to 13 June 2027", "Valencia, Spain", "Invitation and travel details to follow"),
          p("If you can, add one line of practical help, such as the nearest airport or “We suggest arriving on Thursday”."),
        ],
      },
      {
        id: "unknowns",
        heading: "Without a venue, or without an exact date",
        blocks: [
          p("A save the date without a venue is normal: the city is enough. A save the date without a date is not much use. If you only know the month, it is usually better to wait until the day is fixed than to send “June 2027, date to follow” and ask guests to hold a whole month."),
        ],
      },
      {
        id: "changed",
        heading: "If the date changes",
        blocks: [
          p("Send the correction as soon as you know, to everyone who received the first one, and say plainly what has changed."),
          card("Change of date", "Change of date", "The wedding of Eleanor and Samuel", "will now take place on", "Saturday 18 September 2027", "We are sorry for the change and hope you can still join us."),
        ],
      },
      {
        id: "who",
        heading: "Who should get one",
        blocks: [
          p("Only the people you will certainly invite. Address it the way you will address the invitation: if a guest's partner is invited, name them now, so that nobody plans around the wrong assumption."),
        ],
      },
      {
        id: "enveloved",
        heading: "Sending a save the date as a link",
        blocks: [
          p(`On ${site.name} there is no separate save the date product. Any design can serve as one, because every word is editable: change the title on the first screen to “Save the date”, add your names, the date and the city, and share the link. Guests can add the day to their calendar from it.`),
          p("When the details are settled you can edit the same invitation into the full one, and the link you already sent shows the new version."),
        ],
      },
    ],
    faqs: [
      { q: "Do you put the venue on a save the date?", a: "You do not need to. The city or region is enough for guests to plan around; the venue goes on the invitation." },
      { q: "Do guests reply to a save the date?", a: "No. It asks for nothing except that they keep the day free. Replies are for the invitation." },
      { q: "How early should a save the date go out?", a: "Six to eight months before the wedding, or nine to twelve months if guests will travel or the date falls in a busy holiday season." },
      { q: "Does the save the date have to match the invitation?", a: "No. A matching style is a nice touch, but guests will not compare the two." },
    ],
    related: ["save-the-date", "destination-wedding-invitation", "wedding-invitation-templates"],
    datePublished: D,
    dateModified: D,
  },

  "wedding-rsvp-wording": {
    slug: "wedding-rsvp-wording",
    label: "RSVP wording",
    title: "Wedding RSVP Wording, Deadlines and What to Ask",
    description: "How to ask wedding guests to reply: RSVP wording from formal to casual, how to set the deadline, which questions to ask and how to follow up.",
    intro:
      "A good RSVP request tells guests three things: how to reply, by when, and what you need to know. Ask for less than you think you need, because every extra question lowers the number of people who answer on time.",
    sections: [
      {
        id: "meaning",
        heading: "What RSVP means",
        blocks: [
          p("RSVP stands for the French “répondez s'il vous plaît”, which means “please reply”. Because the “please” is built in, “Please RSVP” says it twice; “RSVP by 15 May” or “Please reply by 15 May” is cleaner. Plain words are always acceptable, and clearer for guests who do not know the abbreviation."),
        ],
      },
      {
        id: "wording",
        heading: "Wording for the request",
        blocks: [
          message("Formal", "The favour of a reply is requested by 15 May 2027."),
          message("Standard", "Please reply by 15 May 2027."),
          message("Warm", "Kindly let us know by 15 May so we can save you a seat."),
          message("Casual", "Tell us you're coming by 15 May."),
          message("Replying online", "Please reply using the form on our invitation by 15 May."),
          message("Replying by message", "Please reply to Sara by WhatsApp or phone by 15 May."),
        ],
      },
      {
        id: "deadline",
        heading: "Setting the deadline",
        blocks: [
          p("Ask your venue and caterer when they need final numbers, and set the reply-by date one to two weeks before that. For most weddings this is three to four weeks before the day. For a destination wedding, ask for replies six to eight weeks ahead, because rooms and transport have to be confirmed earlier."),
          p("Give a specific date. “As soon as possible” means something different to every guest."),
        ],
      },
      {
        id: "ask",
        heading: "What to ask",
        blocks: [
          ul(
            "The name of each person replying.",
            "Whether they are coming.",
            "How many people are in their party.",
            "Which events they will attend, if there is more than one.",
            "Allergies and dietary requirements, if you are serving a meal.",
          ),
          p("Add a choice of dishes only if your caterer needs it in advance, and a question about transport only if you are arranging it. Leave out anything you will not act on."),
        ],
      },
      {
        id: "choices",
        heading: "Wording for the two answers",
        blocks: [
          message("Formal", "Joyfully accepts", "Regretfully declines"),
          message("Warm", "Will be there", "Will be there in spirit"),
          message("Plain", "Yes, we're coming", "Sorry, we can't make it"),
        ],
      },
      {
        id: "numbers",
        heading: "Keeping numbers under control, politely",
        blocks: [
          p("The clearest way to control numbers is to name the people who are invited. Paper reply cards often say “We have reserved __ seats in your honour”. In a message, write the names."),
          message("Naming the guests", "We have saved two places, for you and Marco."),
          p("If partners or children are not invited, say so directly instead of hoping guests will guess."),
        ],
      },
      {
        id: "follow-up",
        heading: "Following up",
        blocks: [
          p("Expect to chase some of your guests. Wait until the day after the deadline, then message or call. If there is still no answer after a couple of days, count them as not attending and tell them kindly that you have done so."),
          message("A follow-up message", "Hello Sam, we are confirming numbers with our venue this week. Will you be able to join us on 12 June? We would love to have you there."),
        ],
      },
      {
        id: "enveloved",
        heading: `RSVP on ${site.name}`,
        blocks: [
          p(`Premium designs on ${site.name} have an RSVP form. Guests give their name, say whether they are coming, choose the events they will attend and the number of people, and can leave a phone number and a note. The note is the place to ask for dietary requirements. You read the replies on a private page.`),
          p("The form does not enforce a deadline, limit the size of a party or send reminders, so put the reply-by date in your message and follow up yourself. On the other designs, add a contact button and ask guests to reply by message or call."),
        ],
      },
    ],
    faqs: [
      { q: "How do you politely ask guests to RSVP?", a: "Give a date and a reason: “Kindly let us know by 15 May so we can confirm numbers with our venue.” A reason makes the deadline feel like a favour, not an order." },
      { q: "What is a reasonable RSVP deadline for a wedding?", a: "Three to four weeks before the wedding, or six to eight weeks for a destination wedding." },
      { q: "What do you do when guests do not reply?", a: "Message or call them the day after the deadline. If you still hear nothing, count them as not attending and let them know." },
      { q: "Should you ask about dietary requirements?", a: "Yes, if you are serving a meal. Ask for allergies and dietary requirements in one open question; a list of options always misses something." },
    ],
    related: ["wedding-invitation-with-rsvp", "wedding-invitation-maker", "digital-wedding-invitation"],
    datePublished: D,
    dateModified: D,
  },

  "wedding-dress-code-wording": {
    slug: "wedding-dress-code-wording",
    label: "Dress code wording",
    title: "Wedding Dress Code Wording, with Examples",
    description: "How to word the dress code on a wedding invitation: what each dress code means, example wording, colour palettes and what to avoid.",
    intro:
      "State the dress code in one short line, using a term guests will recognise, and add a sentence of plain explanation if the term could be misread. Guests want to be told. A clear line saves them from guessing, and saves you from thirty messages asking what to wear.",
    sections: [
      {
        id: "codes",
        heading: "The common dress codes, from most to least formal",
        blocks: [
          ul(
            "White tie: the most formal. Tailcoats and full-length evening gowns. Rare at weddings.",
            "Black tie: dinner jackets and full-length or very formal dresses, for an evening wedding.",
            "Black tie optional, or formal: a dinner jacket is welcome and a dark suit and tie is just as good. Long or formal midi dresses.",
            "Cocktail: a suit and tie, or a knee-length or midi dress, an elegant jumpsuit or dressy separates.",
            "Semi-formal or smart casual: a jacket with the tie optional, or a dress, skirt or smart trousers.",
            "Casual: neat everyday clothes. Say what that includes, since guests read “casual” very differently.",
            "Beach or garden: light fabrics and shoes that cope with sand or grass.",
            "Traditional dress: clothing from the couple's or the guests' own culture.",
          ),
        ],
      },
      {
        id: "wording",
        heading: "How to word it",
        blocks: [
          message("Black tie", "Dress code: black tie."),
          message("Black tie optional", "Black tie optional. Dinner jackets are welcome, and dark suits are just as good."),
          message("Formal", "Formal attire. Suits and ties, long or midi dresses."),
          message("Garden", "Garden party attire. The ceremony is on grass, so block heels or flats are a good idea."),
          message("Beach", "Beach formal. Light suits and summer dresses; the ceremony is on the sand."),
          message("Traditional", "Traditional dress from any culture is warmly welcomed."),
          message("Casual", "Come as you are comfortable. Jeans are fine."),
        ],
      },
      {
        id: "colours",
        heading: "Asking for a colour palette",
        blocks: [
          p("A colour request should read as an invitation, not an order, unless the palette is central to the day. Give three to six colours and show them as swatches where you can: “sage” means different things to different people."),
          message("A palette", "We would love to see you in shades of green, terracotta and cream."),
          message("Colours to avoid", "Please leave white and ivory to the bride."),
          message("When the bride is not in white", "The bride will be wearing red, so we ask guests to choose other colours."),
        ],
      },
      {
        id: "practical",
        heading: "Practical notes worth one line",
        blocks: [
          ul(
            "The ground: grass, sand, gravel or cobbles.",
            "The temperature: “Evenings are cool, so bring a wrap or a jacket.”",
            "A place of worship: “Shoulders and knees should be covered” or “Please bring a head covering.”",
            "Shoes: say so if guests will be asked to take them off.",
            "Several events: give each one its own line if the dress codes differ.",
          ),
        ],
      },
      {
        id: "avoid",
        heading: "Wording to avoid",
        blocks: [
          ul(
            "Invented terms with no explanation, which guests have to decode.",
            "“Dress to impress”, which gives no information.",
            "Contradictions such as “casual black tie”.",
            "Long lists of banned items. One line about what to wear works better than six about what not to.",
          ),
        ],
      },
      {
        id: "where",
        heading: "Where to put it",
        blocks: [
          p("On a paper invitation the dress code sits in a bottom corner or on a separate details card. On a digital invitation it gets its own section, below the events."),
          p(`On ${site.name} you can switch on a dress code section, give it a title, write a note and add up to six colour swatches, so guests see the exact shades.`),
        ],
      },
    ],
    faqs: [
      { q: "What does black tie optional mean?", a: "The hosts will be in formal evening dress and guests are welcome to match them, but a dark suit and tie or a formal dress is fully acceptable." },
      { q: "Is it rude to tell wedding guests what to wear?", a: "No. A dress code is information, and most guests are grateful for it. It becomes unreasonable only when it asks guests to buy something specific at short notice." },
      { q: "How do you ask guests not to wear white?", a: "Briefly and without apology: “Please leave white and ivory to the bride.”" },
      { q: "Do you need a dress code for a casual wedding?", a: "A line still helps, because “casual” covers everything from linen suits to shorts. Say what you will be wearing, or name one thing that is fine and one that is not." },
    ],
    related: ["wedding-invitation-maker", "wedding-reception-invitation", "destination-wedding-invitation"],
    datePublished: D,
    dateModified: D,
  },
};

export const GUIDE_LIST: Guide[] = Object.values(GUIDES);
