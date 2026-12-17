// The Learn sub-pages, in menu order. Each group has its own sub-menu and previous/next buttons.
// To rename a page or change the line under its title, edit it here.
// look: the page header style (photo = olive photo, issues = dark red, action = dark green, terms = plain dark).

export type Group = "explore" | "issues" | "action" | "terms";

export type LearnPage = {
  id: string;
  href: string;
  title: string;
  short: string; // label in the sub-menu
  group: Group;
  intro: string; // line under the page title
  look: "photo" | "issues" | "action" | "terms";
  tile?: string; // text on the Learn home tile (Injustice explained only)
};

export const GROUP_INFO: Record<Group, { menu: string; crumb?: { label: string; href: string } }> = {
  explore: { menu: "Explore pages" },
  issues: {
    menu: "Injustice explained pages",
    crumb: { label: "Injustice explained", href: "/learn/#issues" },
  },
  action: { menu: "Take action pages", crumb: { label: "Take action", href: "/learn/#take-action" } },
  terms: { menu: "Start here pages", crumb: { label: "Start here", href: "/learn/#start-here" } },
};

export const LEARN_PAGES: LearnPage[] = [
  {
    id: "learn-timeline",
    href: "/learn/timeline/",
    title: "Timeline",
    short: "Timeline",
    group: "explore",
    intro: "From Ottoman rule to today, in short summaries with a source for each.",
    look: "photo",
  },
  {
    id: "learn-culture",
    href: "/learn/culture/",
    title: "Culture",
    short: "Culture",
    group: "explore",
    intro: "Four ways into Palestinian culture: embroidery, archives, poetry and food.",
    look: "photo",
  },
  {
    id: "learn-watch",
    href: "/learn/watch/",
    title: "Watch and read",
    short: "Watch and read",
    group: "explore",
    intro: "Films and documentaries we recommend, and good places to read more.",
    look: "photo",
  },
  {
    id: "learn-jerusalem",
    href: "/learn/jerusalem/",
    title: "Jerusalem",
    short: "Jerusalem",
    group: "issues",
    intro: "A holy city under occupation, and the families being pushed out of it.",
    look: "issues",
    tile: "Occupied, annexed and slowly emptied of Palestinians.",
  },
  {
    id: "learn-aqsa",
    href: "/learn/al-aqsa/",
    title: "Al-Aqsa",
    short: "Al-Aqsa",
    group: "issues",
    intro: "The third holiest site in Islam, and a site under threat.",
    look: "photo",
    tile: "The third holiest site in Islam, and why it is under threat.",
  },
  {
    id: "learn-checkpoints",
    href: "/learn/checkpoints/",
    title: "Checkpoints",
    short: "Checkpoints",
    group: "issues",
    intro: "The gates, barriers and queues that control every journey in the West Bank.",
    look: "issues",
    tile: "Hundreds of gates and barriers that decide where Palestinians can go.",
  },
  {
    id: "learn-apartheid",
    href: "/learn/apartheid/",
    title: "Apartheid policies",
    short: "Apartheid",
    group: "issues",
    intro: "One set of rights for Israelis, another for Palestinians.",
    look: "issues",
    tile: "One system of rights for Israelis, another for Palestinians.",
  },
  {
    id: "learn-detention",
    href: "/learn/detention/",
    title: "Administrative detention",
    short: "Detention",
    group: "issues",
    intro: "Prison with no charge, no trial and secret evidence.",
    look: "issues",
    tile: "Jailed for months or years with no charge and no trial.",
  },
  {
    id: "learn-children",
    href: "/learn/children/",
    title: "Children in Palestine",
    short: "Children",
    group: "issues",
    intro: "Growing up under bombs, raids and military courts.",
    look: "issues",
    tile: "Killed, jailed and traumatised: growing up under occupation.",
  },
  {
    id: "learn-education",
    href: "/learn/education/",
    title: "Education",
    short: "Education",
    group: "issues",
    intro: "Schools bombed in Gaza, and checkpoints on the way to class.",
    look: "issues",
    tile: "Schools bombed in Gaza, checkpoints on the way to class in the West Bank.",
  },
  {
    id: "learn-water",
    href: "/learn/water/",
    title: "Denying water",
    short: "Water",
    group: "issues",
    intro: "Water taken in the West Bank, and used as a weapon in Gaza.",
    look: "issues",
    tile: "Water taken in the West Bank, and used as a weapon in Gaza.",
  },
  {
    id: "learn-healthcare",
    href: "/learn/healthcare/",
    title: "Healthcare",
    short: "Healthcare",
    group: "issues",
    intro: "Hospitals bombed, doctors killed and patients kept from care.",
    look: "issues",
    tile: "Hospitals bombed, doctors killed, patients kept from treatment.",
  },
  {
    id: "learn-christians",
    href: "/learn/christians/",
    title: "Christians in Palestine",
    short: "Christians",
    group: "issues",
    intro: "One of the oldest Christian communities, kept from its own holy places.",
    look: "issues",
    tile: "One of the world's oldest Christian communities, kept from its holy places.",
  },
  {
    id: "learn-collective-punishment",
    href: "/learn/collective-punishment/",
    title: "Collective punishment",
    short: "Collective punishment",
    group: "issues",
    intro: "Punishing a whole people for the acts of a few, which international law forbids.",
    look: "issues",
    tile: "Whole communities punished for the acts of a few. Banned by law.",
  },
  {
    id: "learn-gaza",
    href: "/learn/gaza/",
    title: "Gaza",
    short: "Gaza",
    group: "issues",
    intro: "Under siege since 2007, and the war since October 2023.",
    look: "issues",
    tile: "Under siege since 2007, and bombed again and again.",
  },
  {
    id: "learn-return",
    href: "/learn/return/",
    title: "Right of return",
    short: "Right of return",
    group: "issues",
    intro: "Millions of refugees, and a right Israel still refuses.",
    look: "issues",
    tile: "Millions of refugees, and a right Israel refuses.",
  },
  {
    id: "learn-nakba",
    href: "/learn/nakba/",
    title: "The Nakba",
    short: "Nakba",
    group: "issues",
    intro: "The catastrophe of 1948, and why Palestinians say it never ended.",
    look: "issues",
    tile: "The catastrophe of 1948, and why Palestinians say it never ended.",
  },
  {
    id: "learn-war-crimes",
    href: "/learn/war-crimes/",
    title: "War crimes",
    short: "War crimes",
    group: "issues",
    intro: "What a war crime is, and what UN inquiries, courts and rights groups have found.",
    look: "issues",
    tile: "Documented by UN inquiries, courts and rights groups.",
  },
  {
    id: "learn-bds",
    href: "/learn/bds/",
    title: "BDS",
    short: "BDS",
    group: "action",
    intro: "What the Boycott, Divestment and Sanctions movement is, and how it works.",
    look: "action",
  },
  {
    id: "learn-boycott",
    href: "/learn/boycott/",
    title: "Boycott list",
    short: "Boycott list",
    group: "action",
    intro: "The companies the BDS movement asks people to boycott, and why.",
    look: "action",
  },
  {
    id: "key-questions",
    href: "/learn/key-questions/",
    title: "Key questions",
    short: "Key questions",
    group: "terms",
    intro: "Short, sourced answers to the questions people ask most.",
    look: "terms",
  },
  {
    id: "misconceptions",
    href: "/learn/misconceptions/",
    title: "Misconceptions",
    short: "Misconceptions",
    group: "terms",
    intro: "Common myths about Palestine, and what the evidence shows.",
    look: "terms",
  },
  {
    id: "glossary",
    href: "/learn/glossary/",
    title: "Glossary",
    short: "Glossary",
    group: "terms",
    intro: "The words you will hear at our events and in the news, A to Z.",
    look: "terms",
  },
];

export function learnPage(id: string): LearnPage {
  const p = LEARN_PAGES.find((x) => x.id === id);
  if (!p) throw new Error("Unknown Learn page: " + id);
  return p;
}
