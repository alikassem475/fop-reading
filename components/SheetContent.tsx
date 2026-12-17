"use client";

// Parts of the site that read from the Google Sheet in the visitor's browser.
// They show the built-in content from content/site.ts first, then swap in the sheet's content
// once it loads, so the page is never empty.

import { useEffect, useState } from "react";
import { ABOUT, HOME_TEASER, PAST, SHEETS, UPCOMING, type AboutContent } from "@/content/site";
import { getSheet, pastFromRows, prepEvents, type Row } from "@/lib/sheets";
import { EventCard, PastCard } from "./Cards";

function useSheet<T>(url: string, mustHave: string, fallback: T, transform: (rows: Row[]) => T): T {
  const [value, setValue] = useState<T>(fallback);
  useEffect(() => {
    let alive = true;
    getSheet(url, mustHave).then((rows) => {
      if (alive && rows) setValue(transform(rows));
    });
    return () => {
      alive = false;
    };
  }, [url, mustHave]); // transform is a fixed function, so it isn't a dependency
  return value;
}

export function UpcomingEvents({ id, limit }: { id: string; limit?: number }) {
  const list = useSheet(SHEETS.upcoming, "title", UPCOMING, prepEvents);
  const shown = limit ? list.slice(0, limit) : list;
  return (
    <div className="ev-grid" id={id}>
      {shown.length ? (
        shown.map((e, i) => <EventCard key={`${e.title}-${i}`} e={e} />)
      ) : (
        <p className="empty">No events announced yet. Follow us on Instagram for updates.</p>
      )}
    </div>
  );
}

export function PastEvents({ id, limit }: { id: string; limit?: number }) {
  const list = useSheet(SHEETS.past, "title", PAST, pastFromRows);
  const shown = limit ? list.slice(0, limit) : list;
  return (
    <div className="past" id={id}>
      {shown.length ? (
        shown.map((p, i) => <PastCard key={`${p.title}-${i}`} p={p} />)
      ) : (
        <p className="empty">Past events will appear here.</p>
      )}
    </div>
  );
}

function aboutFromRows(rows: Row[]): AboutContent {
  const kind = (k: string) => rows.filter((o) => (o.kind || "").toLowerCase() === k);
  const head = kind("headline")[0];
  const paras = kind("paragraph").map((p) => p.text);
  const pills = kind("pillar").map((p) => ({ title: p.title, text: p.text }));
  const hasProse = Boolean(head) || paras.length > 0;
  return {
    headline: hasProse ? (head ? head.text : "") : ABOUT.headline,
    paragraphs: hasProse ? paras : ABOUT.paragraphs,
    pillars: pills.length ? pills : ABOUT.pillars,
  };
}

/** Who we are: the main text. */
export function AboutProse() {
  const about = useSheet(SHEETS.about, "kind", ABOUT, aboutFromRows);
  return (
    <div className="prose" id="about-prose">
      {about.headline ? <p className="big">{about.headline}</p> : null}
      {about.paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

/** Who we are: the four "What we do" boxes. */
export function AboutPillars() {
  const about = useSheet(SHEETS.about, "kind", ABOUT, aboutFromRows);
  return (
    <div className="do" id="about-do" aria-label="What we do">
      {about.pillars.map((p) => (
        <div key={p.title}>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </div>
      ))}
    </div>
  );
}

/** The line next to "Who we are" on the home page. */
export function AboutTeaser() {
  const headline = useSheet(SHEETS.about, "kind", HOME_TEASER, (rows) => {
    const head = rows.find((o) => (o.kind || "").toLowerCase() === "headline");
    return head?.text || HOME_TEASER;
  });
  return (
    <p className="big" id="teaser-head">
      {headline}
    </p>
  );
}
