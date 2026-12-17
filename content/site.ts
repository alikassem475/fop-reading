// ===== EDIT YOUR CONTENT HERE =====
// The live site reads events and the "Who we are" text from the Google Sheet below.
// The lists in this file are the built-in backup, shown if the sheet can't be reached.

export const INSTAGRAM = {
  handle: "@uor_friendsofpalestine",
  url: "https://www.instagram.com/uor_friendsofpalestine/",
};

// Published Google Sheet links (File → Share → Publish to web → choose the tab → CSV).
// Leave a link as "" to use the built-in content instead.
const SHEET_BASE =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQIWfEUEJ7PhfCdw03Ic2wsxukNsiC_HKFkZsyrOqUD8-mcl5DpAeFDxDMV5uTSpNYKLfWO8PWX6y4O/pub?gid=";
export const SHEETS = {
  upcoming: `${SHEET_BASE}682445616&single=true&output=csv`,
  past: `${SHEET_BASE}2006371073&single=true&output=csv`,
  about: `${SHEET_BASE}715121592&single=true&output=csv`,
};

export type UpcomingEvent = {
  title: string;
  type: string;
  text: string;
  time?: string;
  place?: string;
  // a confirmed date shows as a big day number…
  d?: string;
  day?: string;
  m?: string;
  y?: string;
  // …otherwise a short label such as "Soon" or "Nov"
  big?: string;
  small?: string;
  // a photo (a web address, or the sheet's "Image" column) and its description
  img?: string;
  imgAlt?: string;
};

export type PastEvent = {
  title: string;
  when: string;
  big: string;
  text: string;
  hl: [string, string][];
  img?: string;
  imgAlt?: string;
};

export const UPCOMING: UpcomingEvent[] = [
  {
    big: "Soon",
    small: "2027 · Date to be announced",
    title: "Talk by a Speaker from Friends of Al-Aqsa",
    type: "Talk",
    text: "A speaker from Friends of Al-Aqsa will give a talk to students. Date and venue to be announced.",
  },
  {
    big: "Soon",
    small: "2027 · Date to be announced",
    title: "Games Night",
    type: "Social",
    text: "A night of games with the society. Date and venue to be announced.",
  },
  {
    big: "Soon",
    small: "2027 · Date to be announced",
    title: "Crochet Night",
    type: "Craft",
    text: "Come and crochet with the society. Date and venue to be announced.",
  },
  {
    big: "Soon",
    small: "2027 · Date to be announced",
    title: "Football Match",
    type: "Sport",
    text: "A friendly football match with the society. Date and venue to be announced.",
  },
];

export const PAST: PastEvent[] = [
  {
    title: "Movie Night: Palestine 36",
    when: "Tuesday 17 November 2026",
    big: "Film",
    text: "We watched Palestine 36, Annemarie Jacir's drama set during the 1936–39 revolt against British rule.",
    hl: [],
  },
  {
    title: "Paint and Sip",
    when: "Tuesday 27 October 2026",
    big: "Paint",
    text: "We drank boba tea and painted together.",
    hl: [],
  },
  {
    title: "National March for Palestine",
    when: "Saturday 10 October 2026",
    big: "March",
    text: "Took place in London, marking three years since the escalation of the conflict in Gaza.",
    hl: [],
  },
  {
    title: "First Meet and Greet",
    when: "Tuesday 6 October 2026",
    big: "Meet",
    text: "Our first meet and greet at the University of Reading.",
    hl: [],
  },
];

// Placeholder pictures for events, until real photos are added (files in public/images).
// A card uses the event's own picture if it has one; otherwise the placeholder with the same title.
// Delete an entry here once its photo is in.
export const PLACEHOLDER_IMAGES: Record<string, { src: string; alt: string }> = {
  "Talk by a Speaker from Friends of Al-Aqsa": {
    src: "/images/speaker-talk.svg",
    alt: "Illustration of a speaker at a lectern giving a talk",
  },
  "Games Night": {
    src: "/images/games-night.svg",
    alt: "Illustration of a board game, cards, dice and snacks on a table",
  },
  "Crochet Night": {
    src: "/images/crochet-night.svg",
    alt: "Illustration of balls of yarn, a crochet hook and a crochet square",
  },
  "Football Match": {
    src: "/images/football-match.svg",
    alt: "Illustration of two players and a football on a pitch",
  },
  "Movie Night: Palestine 36": {
    src: "/images/movie-night-palestine-36.svg",
    alt: "Illustration of an audience watching a film on a big screen, with a tub of popcorn",
  },
  "Paint and Sip": {
    src: "/images/paint-and-sip.svg",
    alt: "Illustration of a cup of boba tea beside a painting on an easel",
  },
  "National March for Palestine": {
    src: "/images/marchers-with-flags.svg",
    alt: "Illustration of a crowd marching with Palestinian flags and placards",
  },
  "First Meet and Greet": {
    src: "/images/first-meet-and-greet.svg",
    alt: "Cartoon of four students saying hello under flag-coloured bunting",
  },
};

// "Who we are" text, used until the sheet loads (and if it can't be reached).
export type AboutContent = {
  headline: string;
  paragraphs: string[];
  pillars: { title: string; text: string }[];
};

export const ABOUT: AboutContent = {
  headline:
    "We are students at the University of Reading standing in solidarity with the people of Palestine.",
  paragraphs: [
    "Friends of Palestine Society is a student-run society at the University of Reading. We bring students together to learn about Palestinian history, culture and current events, and to act on what we learn.",
    "Our events include talks and panel discussions, film screenings, cultural evenings, fundraisers and awareness campaigns. We work with other societies and with the Students' Union, and we aim to keep every event welcoming, respectful and open to people of all backgrounds and beliefs.",
    "You do not need any prior knowledge to join us. If you are curious, you are welcome.",
  ],
  pillars: [
    {
      title: "Educate",
      text: "Talks, discussions and speakers that give context and room for questions.",
    },
    {
      title: "Celebrate",
      text: "Food, music, art and film that share Palestinian culture.",
    },
    {
      title: "Fundraise",
      text: "Bake sales, collections and campaigns that support humanitarian causes.",
    },
    {
      title: "Connect",
      text: "Socials and joint events with other societies on campus.",
    },
  ],
};

// The line on the home page next to "Who we are".
export const HOME_TEASER =
  "Students at the University of Reading, standing in solidarity with the people of Palestine.";
