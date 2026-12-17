import type { PastEvent, UpcomingEvent } from "@/content/site";

export type Row = Record<string, string>;

export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const DAYS_L = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const MONTHS_L = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/** Splits CSV text into rows and cells, handling quoted cells with commas, quotes and line breaks. */
export function parseCSV(t: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let f = "";
  let q = false;
  for (let i = 0; i < t.length; i++) {
    const c = t.charAt(i);
    if (q) {
      if (c === '"') {
        if (t.charAt(i + 1) === '"') {
          f += '"';
          i++;
        } else {
          q = false;
        }
      } else {
        f += c;
      }
    } else if (c === '"') {
      q = true;
    } else if (c === ",") {
      row.push(f);
      f = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && t.charAt(i + 1) === "\n") {
        i++;
      }
      row.push(f);
      f = "";
      rows.push(row);
      row = [];
    } else {
      f += c;
    }
  }
  if (f !== "" || row.length) {
    row.push(f);
    rows.push(row);
  }
  return rows;
}

/** Turns CSV text into objects keyed by the header row (e.g. "Stat 1 number" → stat_1_number). */
export function toObjects(text: string): Row[] {
  const rows = parseCSV(text.replace(/^﻿/, ""));
  if (!rows.length) return [];
  const keys = rows[0].map((k) => k.trim().toLowerCase().replace(/\s+/g, "_"));
  return rows
    .slice(1)
    .filter((r) => r.some((v) => v.trim() !== ""))
    .map((r) => {
      const o: Row = {};
      keys.forEach((k, j) => {
        o[k] = (r[j] || "").trim();
      });
      return o;
    });
}

const cache = new Map<string, Promise<Row[] | null>>();

/** Loads one published sheet tab (once per visit). Returns null if it can't be loaded or isn't the expected sheet. */
export function getSheet(url: string, mustHave: string): Promise<Row[] | null> {
  const key = url + "|" + mustHave;
  if (!cache.has(key)) cache.set(key, loadSheet(url, mustHave));
  return cache.get(key) as Promise<Row[] | null>;
}

async function loadSheet(url: string, mustHave: string): Promise<Row[] | null> {
  if (!url) return null;
  try {
    const r = await fetch(url);
    if (!r.ok) return null;
    const t = await r.text();
    if (/^\s*</.test(t)) return null; // a web page came back instead of CSV
    const rows = toObjects(t);
    if (rows.length && !(mustHave in rows[0])) return null;
    return rows;
  } catch {
    return null;
  }
}

/** Reads 2026-11-19 or 19/11/2026 (UK order). */
export function parseDate(s?: string): Date | null {
  const v = s || "";
  let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(v);
  let d: Date | null = null;
  if (m) d = new Date(+m[1], +m[2] - 1, +m[3]);
  else {
    m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(v);
    if (m) d = new Date(+m[3], +m[2] - 1, +m[1]);
  }
  return d && !isNaN(d.getTime()) ? d : null;
}

export function longDate(s?: string): string {
  const p = parseDate(s);
  return p ? `${p.getDate()} ${MONTHS_L[p.getMonth()]} ${p.getFullYear()}` : s || "";
}

type DatedEvent = UpcomingEvent & { _d: Date | null };

function eventFromRow(o: Row): DatedEvent {
  const d = parseDate(o.date);
  const e: DatedEvent = {
    title: o.title || "",
    type: o.type || "Event",
    time: o.time || "",
    place: o.place || "",
    text: o.description || "",
    img: o.image || "",
    imgAlt: o.image_description || "",
    _d: d,
  };
  if (d) {
    e.d = String(d.getDate());
    e.day = DAYS[d.getDay()];
    e.m = MONTHS[d.getMonth()];
    e.y = String(d.getFullYear());
  } else {
    const p = (o.date || "Soon").split(/\s+/);
    e.big = p[0];
    e.small = (p.length > 1 ? p.slice(1).join(" ") + " · " : "") + "Date to be announced";
  }
  return e;
}

/** Upcoming tab → events: past dates are hidden, dated events first (soonest first), then undated ones. */
export function prepEvents(rows: Row[]): UpcomingEvent[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const list = rows
    .filter((r) => r.title)
    .map(eventFromRow)
    .filter((e) => !e._d || e._d >= today);
  const dated = list.filter((e) => e._d).sort((a, b) => (a._d as Date).getTime() - (b._d as Date).getTime());
  return [...dated, ...list.filter((e) => !e._d)];
}

/** Past tab → past events (kept in sheet order, newest on top). */
export function pastFromRows(rows: Row[]): PastEvent[] {
  return rows
    .filter((o) => o.title)
    .map((o) => {
      const d = parseDate(o.date);
      const hl: [string, string][] = [];
      (
        [
          ["stat_1_number", "stat_1_label"],
          ["stat_2_number", "stat_2_label"],
        ] as const
      ).forEach(([n, l]) => {
        if (o[n]) hl.push([o[n], o[l] || ""]);
      });
      return {
        title: o.title,
        when: d
          ? `${DAYS_L[d.getDay()]} ${d.getDate()} ${MONTHS_L[d.getMonth()]} ${d.getFullYear()}`
          : o.date || "",
        big: o.headline || "Event",
        text: o.description || "",
        img: o.image || "",
        imgAlt: o.image_description || "",
        hl,
      };
    });
}
