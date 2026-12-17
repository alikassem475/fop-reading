"use client";

// Small page behaviours that work on any page, set up once for the whole site:
// - buttons with data-jump="some-id" scroll to that part of the page (timeline eras, glossary letters…)
// - "Open all" / "Close all" buttons (data-openall="list-id") on the question lists
// - the glossary search box
// - the tabs in the home page's news section
// - Friends of Al-Aqsa events hide themselves after their date (data-end="2027-01-09")
// - the sub-menu scrolls so the current page is visible, and a linked section flashes when you arrive

import { useEffect } from "react";
import { usePathname } from "next/navigation";

function syncOpenAll(b: HTMLElement) {
  const list = document.getElementById(b.getAttribute("data-openall") || "");
  if (!list) return;
  const items = Array.from(list.querySelectorAll("details"));
  b.textContent = items.every((d) => d.open) ? "Close all" : "Open all";
}

function selectTab(t: HTMLElement, focus: boolean) {
  const bar = t.closest(".ptabs") as HTMLElement | null;
  if (!bar) return;
  bar.querySelectorAll<HTMLElement>('[role="tab"]').forEach((x) => {
    const on = x === t;
    x.setAttribute("aria-selected", on ? "true" : "false");
    x.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(x.getAttribute("aria-controls") || "");
    if (panel) panel.hidden = !on;
  });
  if (focus) t.focus();
  if (t.offsetLeft < bar.scrollLeft || t.offsetLeft + t.offsetWidth > bar.scrollLeft + bar.clientWidth) {
    bar.scrollLeft = t.offsetLeft - 16;
  }
}

function glossarySearch(q: HTMLInputElement) {
  const term = q.value.trim().toLowerCase();
  const groups = document.querySelectorAll<HTMLElement>(".gl-group");
  const total = document.querySelectorAll(".gl .term").length;
  let shown = 0;
  groups.forEach((g) => {
    let inGroup = 0;
    g.querySelectorAll<HTMLElement>(".term").forEach((t) => {
      const hit = !term || (t.textContent || "").toLowerCase().includes(term);
      t.hidden = !hit;
      if (hit) inGroup++;
    });
    g.hidden = inGroup === 0;
    shown += inGroup;
    const btn = document.querySelector<HTMLButtonElement>(
      `.gl-letters [data-letter="${g.id.replace("gl-", "")}"]`,
    );
    if (btn) btn.disabled = inGroup === 0;
  });
  const none = document.getElementById("gl-none");
  const count = document.getElementById("gl-count");
  if (none) none.hidden = shown > 0;
  if (count) count.textContent = term ? `${shown} of ${total} terms` : `${total} terms`;
}

export default function Behaviors() {
  const path = usePathname();

  // set up once
  useEffect(() => {
    let timer: number | undefined;
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const jump = el.closest<HTMLElement>("[data-jump]");
      if (jump) {
        document
          .getElementById(jump.getAttribute("data-jump") || "")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      const all = el.closest<HTMLElement>("[data-openall]");
      if (all) {
        const list = document.getElementById(all.getAttribute("data-openall") || "");
        const open = all.textContent === "Open all";
        list?.querySelectorAll("details").forEach((d) => (d.open = open));
        syncOpenAll(all);
        return;
      }
      const tab = el.closest<HTMLElement>('.ptabs [role="tab"]');
      if (tab) selectTab(tab, false);
    };
    const onKey = (e: KeyboardEvent) => {
      const tab = (e.target as HTMLElement).closest?.<HTMLElement>('.ptabs [role="tab"]');
      if (!tab) return;
      const tabs = Array.from(tab.closest(".ptabs")!.querySelectorAll<HTMLElement>('[role="tab"]'));
      const i = tabs.indexOf(tab);
      let j: number | null = null;
      if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = tabs.length - 1;
      if (j !== null) {
        e.preventDefault();
        selectTab(tabs[j], true);
      }
    };
    const onToggle = (e: Event) => {
      if (!(e.target instanceof HTMLDetailsElement)) return;
      document.querySelectorAll<HTMLElement>("[data-openall]").forEach(syncOpenAll);
    };
    const onInput = (e: Event) => {
      const q = e.target as HTMLInputElement;
      if (q.id !== "gl-q") return;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => glossarySearch(q), e.type === "search" ? 0 : 120);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    document.addEventListener("toggle", onToggle, true);
    document.addEventListener("input", onInput);
    document.addEventListener("search", onInput, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener("input", onInput);
      document.removeEventListener("search", onInput, true);
    };
  }, []);

  // after every page change
  useEffect(() => {
    // Friends of Al-Aqsa events drop off after their date
    const list = document.getElementById("foa-events");
    if (list) {
      const t = new Date();
      const today = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
      let live = 0;
      list.querySelectorAll<HTMLElement>("[data-end]").forEach((li) => {
        li.hidden = (li.getAttribute("data-end") || "") < today;
        if (!li.hidden) live++;
      });
      const none = document.getElementById("foa-none");
      if (none) none.hidden = live > 0;
    }
    // keep the current page visible in the menus on narrow screens
    for (const sel of ["header nav", ".subnav"]) {
      const nav = document.querySelector<HTMLElement>(sel);
      const cur = nav?.querySelector<HTMLElement>('[aria-current="page"]');
      if (nav && cur && nav.scrollWidth > nav.clientWidth) {
        nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
      }
    }
    document.querySelectorAll<HTMLElement>("[data-openall]").forEach(syncOpenAll);
    // arriving at a linked section (e.g. /learn/#issues): open it if it's a question, then flash it
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id ? document.getElementById(id) : null;
    if (target) {
      if (target instanceof HTMLDetailsElement) target.open = true;
      target.scrollIntoView({ block: "start" });
      target.classList.add("flash");
      const t = window.setTimeout(() => target.classList.remove("flash"), 1800);
      return () => window.clearTimeout(t);
    }
  }, [path]);

  return null;
}
