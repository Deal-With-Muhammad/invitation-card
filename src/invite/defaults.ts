import { trackFor } from "./music-tracks";
import { isPremium } from "@/lib/groups";

import { INVOCATION } from "./resolve";
import { metaFor } from "./templates/catalog";
import { addDays, guessTimeZone, sampleDate } from "./time";
import type { EventItem, Faith, InviteData, Lang, Occasion, Person } from "./types";

// Sample details for each occasion, used when someone opens a template. They are
// realistic but made up, so the preview looks finished from the first second.

export const uid = () => Math.random().toString(36).slice(2, 9);

const person = (name: string, full = "", relation: Person["relation"] = "none", parents = ""): Person => ({
  name,
  full,
  relation,
  parents,
});

const ev = (p: Partial<EventItem>): EventItem => ({
  id: uid(),
  title: "",
  date: sampleDate(),
  start: "19:00",
  end: "22:30",
  venue: "The Grand Ballroom",
  address: "14 Garden Avenue",
  mapUrl: "",
  note: "",
  ...p,
});

type Sample = Pick<InviteData, "people" | "hosts" | "milestone" | "events" | "schedule" | "contacts"> & {
  bismillah: InviteData["bismillah"];
  salam: boolean;
  dressColors: string[];
  show?: Partial<InviteData["show"]>;
  music?: boolean;
};

const couple = (a: string, af: string, ap: string, b: string, bf: string, bp: string) => [
  person(a, af, "son", ap),
  person(b, bf, "daughter", bp),
];

export function sampleFor(occasion: Occasion): Sample {
  const d = sampleDate();
  const islamic = { bismillah: "calligraphy" as const, salam: true };
  const plain = { bismillah: "none" as const, salam: false };
  const contacts = [
    { name: "Hamid (family)", phone: "+1 555 010 0142" },
    { name: "Sara (family)", phone: "+1 555 010 0178" },
  ];
  switch (occasion) {
    case "wedding":
      return {
        ...islamic,
        people: couple("Ibrahim", "Ibrahim Siddiqui", "Mr & Mrs Tariq Siddiqui", "Zara", "Zara Malik", "Mr & Mrs Faisal Malik"),
        hosts: "Mr & Mrs Tariq Siddiqui\nMr & Mrs Faisal Malik",
        milestone: "",
        events: [
          ev({ title: "Mehndi", date: addDays(d, -1), start: "19:30", end: "23:30", venue: "Malik Residence", address: "5 Orchard Lane" }),
          ev({ title: "Nikah & Baraat", date: d, start: "11:00", end: "15:00", venue: "Central Mosque", address: "2 Mosque Road" }),
          ev({ title: "Walima", date: addDays(d, 1), start: "19:30", end: "23:00", venue: "The Grand Ballroom", address: "14 Garden Avenue" }),
        ],
        schedule: [],
        contacts,
        dressColors: ["#1f5c4a", "#b8893b", "#e9dcc3", "#8c2f39"],
      };
    case "nikah":
      return {
        ...islamic,
        people: couple("Yusuf", "Yusuf Rahman", "Mr & Mrs Abdul Rahman", "Maryam", "Maryam Iqbal", "Mr & Mrs Javed Iqbal"),
        hosts: "Mr & Mrs Abdul Rahman\nMr & Mrs Javed Iqbal",
        milestone: "",
        events: [ev({ start: "15:00", end: "17:00", venue: "Masjid As-Salam", address: "4 Mosque Road" })],
        schedule: [
          { time: "3:00 PM", title: "Arrival of guests" },
          { time: "3:30 PM", title: "Nikah ceremony" },
          { time: "4:15 PM", title: "Dua and hi-tea" },
        ],
        contacts,
        dressColors: ["#f3ecdf", "#c9b48a", "#7d8f7a"],
        music: false,
      };
    case "walima":
      return {
        ...islamic,
        people: couple("Omar", "Omar Farooq", "Mr & Mrs Khalid Farooq", "Hania", "Hania Qureshi", "Mr & Mrs Imran Qureshi"),
        hosts: "Mr & Mrs Khalid Farooq",
        milestone: "",
        events: [ev({ title: "Walima", start: "19:30", end: "23:00" })],
        schedule: [
          { time: "7:30 PM", title: "Guests arrive" },
          { time: "8:15 PM", title: "Arrival of the couple" },
          { time: "8:45 PM", title: "Dinner is served" },
        ],
        contacts,
        dressColors: ["#e9dcc3", "#c7a46b", "#5c6b5a", "#2f4b66"],
      };
    case "mehndi":
      return {
        ...plain,
        people: couple("Danish", "Danish Ali", "", "Aiza", "Aiza Sheikh", ""),
        hosts: "The Sheikh family",
        milestone: "",
        events: [ev({ title: "Mehndi Night", start: "20:00", end: "", venue: "Sheikh Residence", address: "8 Maple Close" })],
        schedule: [
          { time: "8:00 PM", title: "Dholki and songs" },
          { time: "9:00 PM", title: "Mehndi rasm" },
          { time: "10:00 PM", title: "Dance performances" },
        ],
        contacts,
        dressColors: ["#f2a11f", "#e2557a", "#2f8f5b", "#f4d35e"],
      };
    case "engagement":
      return {
        ...islamic,
        people: couple("Rayan", "Rayan Haider", "Mr & Mrs Asad Haider", "Noor", "Noor Fatima", "Mr & Mrs Nadeem Akhtar"),
        hosts: "",
        milestone: "",
        events: [ev({ title: "Engagement", start: "18:00", end: "21:00", venue: "Lakeside Garden Hall", address: "Persiaran Tasik, 62000 Putrajaya" })],
        schedule: [
          { time: "6:00 PM", title: "Ring ceremony" },
          { time: "7:00 PM", title: "Dinner" },
        ],
        contacts,
        dressColors: ["#d9c7b0", "#a7b8a0", "#6e7f9b"],
      };
    case "reception":
      return {
        ...plain,
        people: [person("Daniel", "Daniel Lim"), person("Sofia", "Sofia Tan")],
        hosts: "",
        milestone: "",
        events: [ev({ title: "Reception", start: "19:00", end: "23:00", venue: "Rooftop at The Linden", address: "21 Park Street" })],
        schedule: [
          { time: "7:00 PM", title: "Cocktails" },
          { time: "8:00 PM", title: "Dinner and speeches" },
          { time: "9:30 PM", title: "First dance" },
        ],
        contacts: [],
        dressColors: ["#1f3a5f", "#c9a35f", "#efe6d8"],
      };
    case "birthday":
      return {
        ...plain,
        people: [person("Hana")],
        hosts: "",
        milestone: "7",
        events: [ev({ title: "Birthday party", start: "15:00", end: "18:00", venue: "Our place", address: "12 Willow Road" })],
        schedule: [],
        contacts: [{ name: "Hana's mum", phone: "+1 555 010 0142" }],
        dressColors: [],
        show: { dress: false, gifts: false },
      };
    case "aqiqah":
      return {
        ...islamic,
        people: [person("Aleena", "Aleena Yusuf")],
        hosts: "Yusuf & Hira",
        milestone: "",
        events: [ev({ title: "Aqiqah", start: "12:30", end: "15:30", venue: "Our home", address: "24 Willow Road" })],
        schedule: [],
        contacts,
        dressColors: [],
        show: { dress: false },
        music: false,
      };
    case "babyshower":
      return {
        ...plain,
        people: [person("Sana", "Sana Bilal")],
        hosts: "Her sisters",
        milestone: "",
        events: [ev({ title: "Baby shower", start: "14:00", end: "17:00", venue: "The Tea Room", address: "3 Market Square" })],
        schedule: [],
        contacts: [{ name: "Amna", phone: "+1 555 010 0142" }],
        dressColors: ["#f4d9c6", "#bfd8d2", "#f6efe3"],
        show: { dress: false },
      };
    case "eid":
      return {
        ...islamic,
        bismillah: "none",
        people: [person("The Rahman family")],
        hosts: "",
        milestone: "",
        events: [ev({ title: "Eid lunch", start: "13:00", end: "17:00", venue: "Rahman House", address: "17 Hillside Drive" })],
        schedule: [],
        contacts: [],
        dressColors: [],
        show: { dress: false, gifts: false },
      };
    case "graduation":
      return {
        ...plain,
        people: [person("Ayaan", "Ayaan Malik")],
        hosts: "",
        milestone: "Class of 2026",
        events: [ev({ title: "Graduation party", start: "18:30", end: "22:00", venue: "The Courtyard", address: "9 Maple Close" })],
        schedule: [],
        contacts: [],
        dressColors: [],
        show: { dress: false, gifts: false },
      };
    case "housewarming":
      return {
        ...plain,
        people: [person("Faisal"), person("Hira")],
        hosts: "",
        milestone: "",
        events: [ev({ title: "Housewarming", start: "16:00", end: "21:00", venue: "Our new home", address: "8 Meadow Lane" })],
        schedule: [],
        contacts: [],
        dressColors: [],
        show: { dress: false, gifts: false },
      };
    case "anniversary":
      return {
        ...plain,
        people: [person("Kamran"), person("Nadia")],
        hosts: "Their children",
        milestone: "25 years",
        events: [ev({ title: "Anniversary dinner", start: "19:30", end: "22:30", venue: "Olive Tree Restaurant", address: "6 Market Square" })],
        schedule: [],
        contacts: [],
        dressColors: ["#c9a35f", "#efe6d8"],
      };
    case "party":
    default:
      return {
        ...plain,
        people: [person("Laila")],
        hosts: "",
        milestone: "",
        events: [ev({ title: "Dinner party", start: "19:30", end: "23:00", venue: "Laila's place", address: "12 Hillside Drive" })],
        schedule: [],
        contacts: [],
        dressColors: [],
        show: { dress: false, gifts: false },
      };
  }
}

/** Designs drawn for a Hindu wedding start with that wording. */
const HINDU_STYLE = ["mandap", "mor"];
/** South Asian in look, not tied to a faith. */
const DESI_STYLE = ["mangni", "aatishbazi", "shamiana"];

/** Occasions whose sample changes with the tradition. */
const FAITH_SAMPLES: Occasion[] = ["wedding", "engagement", "reception"];

/**
 * The sample couple, hosts and days for a tradition. Null leaves the occasion's own sample
 * (the Muslim one) as it is; "none" is a wedding with no religious wording.
 */
function faithSample(occasion: Occasion, faith: Faith | "none"): Partial<Sample> | null {
  if (faith === "muslim" || !FAITH_SAMPLES.includes(occasion)) return null;
  const d = sampleDate();
  const plain = { bismillah: "none" as const, salam: false };
  if (faith === "hindu") {
    const people = couple("Arjun", "Arjun Sharma", "Mr & Mrs Rajesh Sharma", "Priya", "Priya Mehta", "Mr & Mrs Anil Mehta");
    const hosts = "Mr & Mrs Rajesh Sharma\nMr & Mrs Anil Mehta";
    if (occasion === "engagement") return { ...plain, people, hosts, events: [ev({ title: "Sagai", start: "18:30", end: "22:00", venue: "The Courtyard", address: "30 Riverside Walk" })] };
    if (occasion === "reception") return { ...plain, people, hosts: "Mr & Mrs Rajesh Sharma", events: [ev({ title: "Reception", start: "19:30", end: "23:00", venue: "The Grand Ballroom", address: "14 Garden Avenue" })] };
    return {
      ...plain,
      people,
      hosts,
      events: [
        ev({ title: "Haldi", date: addDays(d, -2), start: "10:00", end: "13:00", venue: "Sharma Residence", address: "5 Orchard Lane" }),
        ev({ title: "Mehndi & Sangeet", date: addDays(d, -1), start: "18:30", end: "23:00", venue: "The Courtyard", address: "30 Riverside Walk" }),
        ev({ title: "Wedding", date: d, start: "19:00", end: "23:30", venue: "The Grand Pavilion", address: "14 Garden Avenue" }),
        ev({ title: "Reception", date: addDays(d, 1), start: "19:30", end: "23:00", venue: "The Grand Ballroom", address: "21 Park Street" }),
      ],
      schedule: [],
    };
  }
  const people = couple("Daniel", "Daniel Hayes", "Mr & Mrs Robert Hayes", "Sofia", "Sofia Rossi", "Mr & Mrs Antonio Rossi");
  const hosts = "Together with their families";
  if (occasion === "engagement") return { ...plain, people, hosts, events: [ev({ title: "Engagement party", start: "18:30", end: "22:00", venue: "The Olive Terrace", address: "30 Riverside Walk" })] };
  if (occasion === "reception") return { ...plain, people, hosts, events: [ev({ title: "Reception", start: "18:30", end: "23:30", venue: "The Grand Ballroom", address: "14 Garden Avenue" })] };
  return {
    ...plain,
    people,
    hosts,
    events: [
      ev({ title: "Ceremony", date: d, start: "15:00", end: "16:00", venue: faith === "christian" ? "St Mary’s Church" : "The Orchard Pavilion", address: faith === "christian" ? "2 Church Lane" : "5 Orchard Lane" }),
      ev({ title: "Reception", date: d, start: "18:00", end: "23:30", venue: "The Grand Ballroom", address: "14 Garden Avenue" }),
    ],
    schedule: [],
  };
}

/** The tradition an invitation follows: the one chosen, or Muslim for older invitations with the Bismillah or salam. */
export const faithOf = (data: InviteData): Faith | null => data.faith ?? (data.bismillah !== "none" || data.salam ? "muslim" : null);

const sameDays = (a: EventItem[], b: EventItem[]) => a.length === b.length && a.every((e, i) => e.title === b[i].title && e.venue === b[i].venue && e.address === b[i].address);

/**
 * Switches an invitation to another tradition (or to none): the blessings follow at once, and the
 * sample names and days follow too, but only where the host hasn't typed their own yet.
 */
export function applyFaith(data: InviteData, faith: Faith | null): InviteData {
  const was = faithOf(data);
  const before = { ...sampleFor(data.occasion), ...faithSample(data.occasion, was ?? "none") };
  const after = { ...sampleFor(data.occasion), ...faithSample(data.occasion, faith ?? "none") };
  const sampleNames = data.people.every((p) => SAMPLE_NAMES.includes(p.name)) && data.people.length === after.people.length;
  const sampleDays = sameDays(data.events, before.events);
  return {
    ...data,
    faith: faith ?? undefined,
    bismillah: faith === "muslim" ? (data.bismillah === "none" ? "calligraphy" : data.bismillah) : "none",
    salam: faith === "muslim",
    invocation: (faith && INVOCATION[faith]) || "",
    prayer: { text: null, arabic: null },
    ...(sampleNames ? { people: after.people, hosts: after.hosts } : {}),
    ...(sampleDays ? { events: after.events, schedule: after.schedule } : {}),
    show: {
      ...data.show,
      prayer: faith != null,
      hijri: faith === "muslim" ? data.show.hijri : false,
      schedule: sampleDays ? after.schedule.length > 0 : data.show.schedule,
    },
  };
}

const MUSIC_OFF: Occasion[] = ["nikah", "aqiqah"];

/** Special designs (every function in one link) start with all four functions. */
function allFunctions(): EventItem[] {
  const d = sampleDate();
  return [
    ev({ title: "Mayoun", date: addDays(d, -3), start: "16:00", end: "19:00", venue: "Malik Residence", address: "5 Orchard Lane" }),
    ev({ title: "Mehndi", date: addDays(d, -1), start: "19:30", end: "23:30", venue: "The Courtyard", address: "30 Riverside Walk" }),
    ev({ title: "Baraat", date: d, start: "18:00", end: "22:30", venue: "Grand Marquee", address: "14 Garden Avenue" }),
    ev({ title: "Walima", date: addDays(d, 1), start: "19:30", end: "23:00", venue: "The Grand Ballroom", address: "21 Park Street" }),
  ];
}

/** Yaadein (the 90s stage) reads like an old Urdu wedding card from the first second. */
function urduCard(): Pick<Sample, "people" | "hosts" | "events"> {
  const d = sampleDate();
  return {
    people: couple("ابراہیم", "محمد ابراہیم صدیقی", "جناب طارق صدیقی و بیگم", "زارا", "زارا ملک", "جناب فیصل ملک و بیگم"),
    hosts: "جناب طارق صدیقی و بیگم\nجناب فیصل ملک و بیگم",
    events: [
      ev({ title: "مہندی", date: addDays(d, -1), start: "19:30", end: "23:30", venue: "ملک ہاؤس", address: "گلبرگ، لاہور" }),
      ev({ title: "بارات", date: d, start: "19:00", end: "22:30", venue: "شالیمار ہال", address: "مال روڈ، لاہور" }),
      ev({ title: "ولیمہ", date: addDays(d, 1), start: "20:00", end: "23:00", venue: "پرل کانٹی نینٹل", address: "شاہراہِ قائدِ اعظم، لاہور" }),
    ],
  };
}

export function newInvite(template: string, occasion: Occasion, palette: string, lang: Lang = "en", faith?: Faith | "none"): InviteData {
  // Designs in an Islamic style, and Malay and Urdu cards, start as Muslim invitations; the rest
  // start with no religious wording. The host can ask for another tradition either way.
  const muslimStyle = metaFor(template).islamic !== false || lang === "ms" || lang === "ur";
  const tradition: Faith | "none" = faith ?? (muslimStyle ? "muslim" : HINDU_STYLE.includes(template) ? "hindu" : "none");
  // South Asian designs keep their long-standing sample (without the Bismillah) unless a tradition was asked for.
  const keep = faith == null && DESI_STYLE.includes(template);
  const base = { ...sampleFor(occasion), ...(keep ? null : faithSample(occasion, tradition)) };
  // Yaadein starts in Urdu (with Hindi and English to switch to) unless another language was asked for.
  const urdu = template === "yaadein" && lang === "en";
  if (urdu) lang = "ur";
  // Nacre's and Heirloom's sample wedding is one day with a programme, which their pages are made for.
  const oneDay =
    (template === "nacre" || template === "heirloom") && occasion === "wedding"
      ? {
          events: [ev({ start: "16:30", end: "22:30", venue: "The Grand Ballroom", address: "14 Garden Avenue" })],
          schedule: [
            { time: "4:30 PM", title: "Welcome" },
            { time: "5:00 PM", title: "Ceremony" },
            { time: "6:00 PM", title: "Photographs" },
            { time: "8:00 PM", title: "Dinner" },
            { time: "10:00 PM", title: "Farewell" },
          ],
        }
      : null;
  const sample = urdu ? { ...base, ...urduCard() } : metaFor(template).special ? { ...base, events: allFunctions() } : oneDay ? { ...base, ...oneDay } : base;
  // Only a Muslim invitation starts with the Bismillah; the host can add it to any other.
  const s = tradition === "muslim" ? sample : { ...sample, bismillah: "none" as const, salam: false };
  const chosen: Faith | null = tradition === "none" ? null : tradition === "muslim" ? (s.bismillah !== "none" ? "muslim" : null) : tradition;
  return {
    v: 1,
    template,
    occasion,
    look: { palette, colors: null, namesFont: "", opening: true },
    lang,
    langs: urdu ? ["ur", "hi", "en"] : lang !== "en" ? ["en", lang] : tradition === "muslim" || keep ? ["en", "ms", "ur"] : tradition === "hindu" ? ["en", "hi"] : ["en", "es", "fr"],
    ...(chosen ? { faith: chosen } : {}),
    bismillah: s.bismillah,
    salam: s.salam,
    ...(chosen && INVOCATION[chosen] ? { invocation: INVOCATION[chosen] } : {}),
    title: null,
    hosts: s.hosts,
    inviteLine: null,
    people: s.people,
    milestone: s.milestone,
    message: null,
    events: s.events,
    timeZone: typeof window === "undefined" ? "Asia/Kuala_Lumpur" : guessTimeZone(),
    schedule: s.schedule,
    dress: { title: null, note: null, colors: s.dressColors },
    contacts: s.contacts,
    prayer: { text: null, arabic: null },
    gifts: { title: null, note: null },
    // Nacre and Heirloom have their own surfaces for travel and where to stay: start with samples to edit.
    ...((template === "nacre" || template === "heirloom") && lang === "en"
      ? {
          details: [
            { title: "Getting there", text: "A coach leaves the city centre an hour before the ceremony and returns at the end of the evening. There is parking at the venue for anyone driving.", mapUrl: "" },
            { title: "Where to stay", text: "We have set aside rooms at a hotel close to the venue. Mention our names when you book for the wedding rate.", mapUrl: "" },
          ],
        }
      : {}),
    closing: null,
    show: {
      countdown: true,
      calendar: true,
      map: true,
      schedule: s.schedule.length > 0,
      dress: s.dressColors.length > 0,
      contacts: s.contacts.length > 0,
      prayer: chosen != null,
      gifts: true,
      hijri: false,
      // Premium designs start with guest replies on; the host can turn them off.
      ...(isPremium(template) ? { rsvp: true, wishes: true } : {}),
      ...s.show,
    },
    music: { on: s.music ?? !MUSIC_OFF.includes(occasion), track: trackFor(template) },
    autoScroll: { on: false, speed: 2 },
  };
}

/** Moves the main person first for occasions where that reads better, keeping the rest. */
export function retargetOccasion(data: InviteData, occasion: Occasion): InviteData {
  const s = sampleFor(occasion);
  const wantsTwo = s.people.length > 1;
  const people = [...data.people];
  if (wantsTwo && people.length < 2) people.push(...s.people.slice(people.length));
  if (!wantsTwo && people.length > 1) people.length = 1;
  return { ...data, occasion, people, milestone: data.milestone || s.milestone };
}

/** Sample names that should not go out on a real invitation by accident. */
export const SAMPLE_NAMES = [
  "Ibrahim", "Zara", "Yusuf", "Maryam", "Omar", "Hania", "Danish", "Aiza", "Rayan", "Noor",
  "Daniel", "Sofia", "Hana", "Aleena", "Sana", "The Rahman family", "Ayaan", "Faisal", "Hira",
  "Kamran", "Nadia", "Laila", "Arjun", "Priya",
];
