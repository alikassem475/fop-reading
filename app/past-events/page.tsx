import Link from "next/link";
import type { Metadata } from "next";
import { PastEvents } from "@/components/SheetContent";

export const metadata: Metadata = { title: "Past events" };

export default function PastPage() {
  return (
    <div className="view on" id="view-past">
      <section className="phead band-dark" aria-label="Past events heading">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <div className="kicker">Archive</div>
            <h2>Past events</h2>
            <p>A look at what we have done together.</p>
          </div>
          <svg className="flag" viewBox="0 0 6 3" role="img" aria-label="Flag of Palestine">
            <rect width="6" height="1" fill="#000" />
            <rect y="1" width="6" height="1" fill="#fff" />
            <rect y="2" width="6" height="1" fill="#007A3D" />
            <path d="M0 0L2 1.5 0 3z" fill="#CE1126" />
          </svg>
        </div>
      </section>
      <div className="tri" aria-hidden="true" />
      <div className="wrap">
        <nav className="jump subnav" aria-label="Events pages">
          <Link href="/events/">Upcoming</Link>
          <Link href="/past-events/" aria-current="page">
            Past
          </Link>
        </nav>
      </div>
      <section className="s sub-first">
        <div className="wrap">
          <PastEvents id="all-past" />
        </div>
      </section>
      <section className="join" aria-label="Join us">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <h2>Be at the next one</h2>
            <p>Follow us on Instagram for event announcements, photos and updates.</p>
          </div>
          <a
            className="btn light"
            href="https://www.instagram.com/uor_friendsofpalestine/"
            target="_blank"
            rel="noopener"
          >
            @uor_friendsofpalestine
          </a>
        </div>
      </section>
    </div>
  );
}
