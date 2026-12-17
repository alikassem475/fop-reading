import type { Metadata } from "next";
import { AboutPillars, AboutProse } from "@/components/SheetContent";

export const metadata: Metadata = { title: "Who we are" };

export default function AboutPage() {
  return (
    <div className="view on" id="view-about">
      <section className="phead band-dark" aria-label="Who we are heading">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <div className="kicker">About the society</div>
            <h2>Who we are</h2>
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
      <section className="s">
        <div className="wrap about">
          <AboutProse />
          <AboutPillars />
        </div>
      </section>
      <section className="join" aria-label="Join us">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <h2>Join us</h2>
            <p>Follow us on Instagram for event announcements and updates.</p>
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
