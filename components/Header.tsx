"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Flag from "./Flag";

const NAV = [
  { href: "/", label: "Home", key: "home" },
  { href: "/events/", label: "Events", key: "events" },
  { href: "/learn/", label: "Learn", key: "learn" },
  { href: "/about/", label: "Who we are", key: "about" },
];

/** Which menu item lights up on each page. */
function menuFor(path: string): string {
  if (path.startsWith("/learn")) return "learn";
  if (path.startsWith("/events") || path.startsWith("/past-events")) return "events";
  if (path.startsWith("/about")) return "about";
  return "home"; // home page and the National March page
}

export default function Header() {
  const current = menuFor(usePathname() || "/");
  return (
    <header className="bar">
      <div className="wrap">
        <Link className="brand" href="/">
          <Flag />
          Friends of Palestine · Reading
        </Link>
        <nav aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.key} href={item.href} aria-current={item.key === current ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
