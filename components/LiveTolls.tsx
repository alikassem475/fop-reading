"use client";

// Live death tolls.
// Reads the daily figures published by Tech for Palestine (from the Gaza Ministry of Health).
// Death tolls only ever go up, so each figure shows whichever is higher: the live one or the built-in one
// below, with the matching source and date. If the feed can't be reached, the figures written in the pages stay.
// The figures are written into elements with these ids: toll-total, toll-total-note, toll-kids, toll-kids-note
// (Timeline), live-gk, live-gd, live-gi, live-gc, live-gcs, live-wk, live-wd, toll-live (Timeline),
// pulse-gk, pulse-gd (home page) and iss-gk, iss-gd (Gaza page).

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MONTHS_L, parseDate } from "@/lib/sheets";

const FALL = {
  gk: 74561,
  gkSrc: "Gaza Ministry of Health",
  gkDate: "27 October 2026",
  wk: 1160,
  wkSrc: "PCBS",
  wkDate: "April 2026",
  gc: 20413,
  gcSrc: "PCBS",
  gcDate: "April 2026",
};

type Summary = {
  gaza?: {
    killed?: { total?: number; children?: number };
    injured?: { total?: number };
    last_update?: string;
  };
  west_bank?: { killed?: { total?: number; children?: number }; last_update?: string };
};

const n = (x: number) => Number(x).toLocaleString("en-GB");
function d(s?: string) {
  const p = parseDate(s || "");
  return p ? `${p.getDate()} ${MONTHS_L[p.getMonth()]} ${p.getFullYear()}` : s || "";
}
function set(id: string, text: string) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function apply(j: Summary) {
  const g = j.gaza || {};
  const w = j.west_bank || {};
  const gk = g.killed?.total ?? 0;
  const gi = g.injured?.total ?? 0;
  const gc = g.killed?.children ?? 0;
  const wk = w.killed?.total ?? 0;
  const wc = w.killed?.children ?? 0;
  if (!(gk > 0)) return;
  const liveG = gk >= FALL.gk;
  const liveW = wk >= FALL.wk;
  const liveC = gc >= FALL.gc;
  const GK = liveG ? gk : FALL.gk;
  const GKs = liveG ? "Gaza Ministry of Health" : FALL.gkSrc;
  const GKd = liveG ? d(g.last_update) : FALL.gkDate;
  const WK = liveW ? wk : FALL.wk;
  const WKs = liveW ? "Tech for Palestine" : FALL.wkSrc;
  const WKd = liveW ? d(w.last_update) : FALL.wkDate;
  const GC = liveC ? gc : FALL.gc;
  const GCs = liveC ? "Gaza Ministry of Health" : FALL.gcSrc;
  const GCd = liveC ? d(g.last_update) : FALL.gcDate;
  set("toll-total", n(GK + WK));
  set("toll-total-note", `${n(GK)} in Gaza (${GKs}, ${GKd}) and ${n(WK)} in the West Bank (${WKs}, ${WKd}).`);
  set("toll-kids", n(GC + (wc > 0 ? wc : 0)));
  set(
    "toll-kids-note",
    `${n(GC)} in Gaza (${GCs}, ${GCd})` +
      (wc > 0 ? ` and ${n(wc)} in the West Bank (Tech for Palestine, ${d(w.last_update)})` : "") +
      ".",
  );
  set("live-gk", n(GK));
  set("pulse-gk", n(GK));
  set("iss-gk", n(GK));
  set("iss-gd", GKd);
  set("pulse-gd", GKd);
  set("live-gd", GKd);
  if (gi > 0) set("live-gi", n(gi));
  if (liveC) {
    set("live-gc", n(GC));
    set("live-gcs", "the Gaza Ministry of Health");
  }
  set("live-wk", n(WK));
  set("live-wd", WKd);
  const live = document.getElementById("toll-live");
  if (live) {
    live.textContent = `These figures update automatically each day. Latest report: ${d(g.last_update)}.`;
    live.hidden = false;
  }
}

export default function LiveTolls() {
  const path = usePathname();
  const [data, setData] = useState<Summary | null>(null);
  useEffect(() => {
    fetch("https://data.techforpalestine.org/api/v3/summary.min.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => j && setData(j))
      .catch(() => {});
  }, []);
  // write the figures into the page, again after moving to another page
  useEffect(() => {
    if (data) apply(data);
  }, [data, path]);
  return null;
}
