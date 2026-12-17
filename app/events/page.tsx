import Link from "next/link";
import type { Metadata } from "next";
import { UpcomingEvents } from "@/components/SheetContent";

export const metadata: Metadata = { title: "Upcoming events" };

export default function EventsPage() {
  return (
    <div className="view on" id="view-events">
      <section className="phead band-dark" aria-label="Upcoming events heading">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <div className="kicker">Calendar</div>
            <h2>Upcoming events</h2>
            <p>
              Everything we have planned. Events are open to all students and staff unless the listing says
              otherwise.
            </p>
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
          <Link href="/events/" aria-current="page">
            Upcoming
          </Link>
          <Link href="/past-events/">Past</Link>
        </nav>
      </div>
      <section className="s sub-first">
        <div className="wrap">
          <UpcomingEvents id="all-events" />
        </div>
      </section>
      <section className="join" aria-label="Stay updated">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <h2>Stay updated</h2>
            <p>Follow us on Instagram to hear about new events as soon as they are announced.</p>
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
