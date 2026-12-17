import Link from "next/link";
import type { Metadata } from "next";
import { asset } from "@/lib/basePath";
import { AboutTeaser, PastEvents, UpcomingEvents } from "@/components/SheetContent";

export const metadata: Metadata = {};

export default function HomePage() {
  return (
    <div className="view on" id="view-home">
      <section className="hero" aria-label="Welcome">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div className="copy">
            <div className="kicker">University of Reading Students' Union society</div>
            <h1>
              Friends of <em>Palestine</em> Society
            </h1>
            <p className="lead">
              A student-led society at the University of Reading. We run talks, film nights, fundraisers and
              cultural events, and we welcome anyone who wants to learn, listen and take part.
            </p>
            <div className="actions">
              <Link className="btn" href="/events/">
                See upcoming events
              </Link>{" "}
              <Link className="btn ghost" href="/about/">
                Who we are
              </Link>
            </div>
          </div>
          <svg className="flag big-flag" viewBox="0 0 6 3" role="img" aria-label="Flag of Palestine">
            <rect width="6" height="1" fill="#000" />
            <rect y="1" width="6" height="1" fill="#fff" />
            <rect y="2" width="6" height="1" fill="#007A3D" />
            <path d="M0 0L2 1.5 0 3z" fill="#CE1126" />
          </svg>
        </div>
      </section>
      <div className="tri" aria-hidden="true" />
      <div className="marquee" aria-hidden="true">
        <div className="track">
          <div className="group">
            <span>Educate</span>
            <span>Celebrate</span>
            <span>Fundraise</span>
            <span>Connect</span>
            <span>Stand together</span>
          </div>
          <div className="group">
            <span>Educate</span>
            <span>Celebrate</span>
            <span>Fundraise</span>
            <span>Connect</span>
            <span>Stand together</span>
          </div>
        </div>
      </div>
      <section className="s" aria-label="Upcoming events">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="sec">Coming up</h2>
              <p>The next events on our calendar.</p>
            </div>
            <Link className="more" href="/events/">
              All upcoming events →
            </Link>
          </div>
          <UpcomingEvents id="home-events" limit={4} />
        </div>
      </section>
      <section className="s band-dark" aria-label="Past events">
        <div className="pat" aria-hidden="true" style={{ color: "var(--band-fg)", opacity: "0.05" }} />
        <div className="wrap" style={{ position: "relative" }}>
          <span className="stitch acc" aria-hidden="true" style={{ marginBottom: "2.5rem" }} />
          <div className="sec-head">
            <div>
              <h2 className="sec">Looking back</h2>
              <p>Highlights from events we have held.</p>
            </div>
            <Link className="more" href="/past-events/">
              All past events →
            </Link>
          </div>
          <PastEvents id="home-past" limit={4} />
        </div>
      </section>
      <section className="s" aria-label="About the society">
        <div className="wrap teaser">
          <AboutTeaser />
          <div style={{ display: "grid", gap: "1.1rem", justifyItems: "start" }}>
            <p style={{ color: "var(--muted)" }}>
              You do not need any prior knowledge to join us. If you are curious, you are welcome.
            </p>
            <Link className="btn" href="/about/">
              Who we are
            </Link>
          </div>
        </div>
      </section>
      <section className="s pulse" id="pulse" aria-labelledby="pulse-h">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="sec" id="pulse-h">
                Stay informed
              </h2>
              <p>What's on, and what's happening in Palestine.</p>
            </div>
          </div>
          <div className="ptabs" role="tablist" aria-label="Stay informed">
            <button
              type="button"
              role="tab"
              id="pt-events"
              aria-controls="pp-events"
              aria-selected="true"
              tabIndex={0}
            >
              Events
            </button>
            <button
              type="button"
              role="tab"
              id="pt-latest"
              aria-controls="pp-latest"
              aria-selected="false"
              tabIndex={-1}
            >
              Latest
            </button>
            <button
              type="button"
              role="tab"
              id="pt-illustrated"
              aria-controls="pp-illustrated"
              aria-selected="false"
              tabIndex={-1}
            >
              Injustice illustrated
            </button>
          </div>
          <div className="ppanel" id="pp-events" role="tabpanel" aria-labelledby="pt-events" tabIndex={0}>
            <div className="fgrid" id="foa-events">
              <article className="fcard" data-end="2027-01-09">
                <div
                  className="fcard-img fi-aqsa"
                  role="img"
                  aria-label="Jerusalem's Old City, with the Dome of the Rock"
                />
                <div className="fcard-body">
                  <h3>Aqsa Week 2027</h3>
                  <p className="fcard-when">1 to 9 January 2027 · Events near you and online · Free</p>
                  <p>
                    A global week of events and awareness for Masjid Al-Aqsa. At a time when the Palestinian
                    people are facing a genocide, Al-Aqsa stands as a symbol of unity, heritage and
                    resistance.
                  </p>
                </div>
                <a className="fbtn" href="https://aqsaweek.org.uk/" target="_blank" rel="noopener">
                  Read more<span className="vh"> about Aqsa Week 2027</span> ↗
                </a>
              </article>
              <article className="fcard" data-end="2026-12-21">
                <div className="fcard-img">
                  <svg
                    preserveAspectRatio="xMidYMid slice"
                    viewBox="0 0 400 225"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <rect width="400" height="225" fill="#0d0d0d" />
                    <rect x="18" y="18" width="88" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="18" y="36" width="109" height="6" rx="3" fill="#f4f1e8" opacity="0.24" />
                    <rect x="18" y="54" width="88" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="18" y="72" width="97" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="18" y="90" width="71" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="18" y="108" width="90" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="18" y="126" width="99" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="18" y="144" width="66" height="6" rx="3" fill="#f4f1e8" opacity="0.24" />
                    <rect x="18" y="162" width="79" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="18" y="180" width="65" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="18" y="198" width="104" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="150" y="18" width="62" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="150" y="36" width="85" height="6" rx="3" fill="#f4f1e8" opacity="0.24" />
                    <rect x="150" y="54" width="101" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="150" y="72" width="99" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="150" y="90" width="70" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="150" y="108" width="60" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="150" y="126" width="64" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="150" y="144" width="62" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="150" y="162" width="75" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="150" y="180" width="61" height="6" rx="3" fill="#f4f1e8" opacity="0.24" />
                    <rect x="150" y="198" width="80" height="6" rx="3" fill="#f4f1e8" opacity="0.24" />
                    <rect x="282" y="18" width="97" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="282" y="36" width="93" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="282" y="54" width="100" height="6" rx="3" fill="#f4f1e8" opacity="0.24" />
                    <rect x="282" y="72" width="91" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="282" y="90" width="102" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="282" y="108" width="89" height="6" rx="3" fill="#f4f1e8" opacity="0.30" />
                    <rect x="282" y="126" width="77" height="6" rx="3" fill="#f4f1e8" opacity="0.24" />
                    <rect x="282" y="144" width="95" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="282" y="162" width="105" height="6" rx="3" fill="#f4f1e8" opacity="0.24" />
                    <rect x="282" y="180" width="80" height="6" rx="3" fill="#f4f1e8" opacity="0.18" />
                    <rect x="282" y="198" width="92" height="6" rx="3" fill="#f4f1e8" opacity="0.24" />
                    <radialGradient id="glow">
                      <stop offset="0" stopColor="#f6c453" stopOpacity=".55" />
                      <stop offset="1" stopColor="#f6c453" stopOpacity="0" />
                    </radialGradient>
                    <circle cx="200" cy="120" r="70" fill="url(#glow)" />
                    <rect x="186" y="126" width="28" height="70" rx="3" fill="#f4f1e8" />
                    <rect x="198" y="114" width="4" height="12" fill="#333" />
                    <path
                      d="M200 82 C 186 100, 190 112, 200 116 C 210 112, 214 100, 200 82 Z"
                      fill="#f6c453"
                    />
                    <path
                      d="M200 96 C 194 104, 196 110, 200 112 C 204 110, 206 104, 200 96 Z"
                      fill="#ce1126"
                    />
                    <rect x="150" y="196" width="100" height="8" rx="2" fill="#3a3a3a" />
                  </svg>
                </div>
                <div className="fcard-body">
                  <h3>Know Their Names (London)</h3>
                  <p className="fcard-when">Mon 21 December 2026 · 12pm to 6pm · Hammersmith · Free</p>
                  <p>
                    Friends of Al-Aqsa reopens its Know Their Names exhibition for a public reading of the
                    names of those killed in Gaza.
                  </p>
                </div>
                <a
                  className="fbtn"
                  href="https://www.foa.org.uk/events/ktnlondon"
                  target="_blank"
                  rel="noopener"
                >
                  Read more<span className="vh"> about Know Their Names (London)</span> ↗
                </a>
              </article>
              <article className="fcard" data-end="2027-02-06">
                <div className="fcard-img">
                  <img
                    src={asset("/images/marchers-with-flags.svg")}
                    alt="Illustration of marchers with Palestinian flags"
                  />
                </div>
                <div className="fcard-body">
                  <h3>National March for Palestine (London)</h3>
                  <p className="fcard-when">Sat 6 February 2027 · 12pm · Central London · Free</p>
                  <p>
                    The first national march of the new year, held just before Ramadan, calling for an end to
                    UK support for Israel and for justice and freedom for Palestinians.
                  </p>
                </div>
                <Link className="fbtn" href="/national-march/">
                  Read more<span className="vh"> about National March for Palestine (London)</span>
                </Link>
              </article>
            </div>
            <p className="fev-none" id="foa-none" hidden>
              No upcoming events listed right now.
            </p>
            <div className="fev-foot">
              <a className="more" href="https://www.foa.org.uk/events" target="_blank" rel="noopener">
                All Friends of Al-Aqsa events ↗
              </a>{" "}
              <Link className="more" href="/events/">
                Our own upcoming events →
              </Link>
            </div>
          </div>
          <div
            className="ppanel"
            id="pp-latest"
            role="tabpanel"
            aria-labelledby="pt-latest"
            tabIndex={0}
            hidden
          >
            <div className="pgrid">
              <a
                className="pc pc-report"
                href="https://www.foa.org.uk/resources/reports/alaqsareport-exclusive"
                target="_blank"
                rel="noopener"
              >
                <span className="pc-top pc-img">
                  <svg
                    preserveAspectRatio="xMidYMid slice"
                    viewBox="0 0 400 225"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <rect width="400" height="225" fill="#14213d" />
                    <circle cx="320" cy="50" r="18" fill="#f4f1e8" />
                    <circle cx="328" cy="44" r="16" fill="#14213d" />
                    <rect x="0" y="190" width="400" height="35" fill="#cdbb8f" />
                    <rect x="0" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="42" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="84" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="126" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="168" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="210" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="252" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="294" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="336" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="378" y="182" width="36" height="10" fill="#b8a473" />
                    <rect x="110" y="128" width="180" height="62" fill="#2a6f97" />
                    <path d="M122 186 v-36 a10 10 0 0 1 20 0 v36 z" fill="#f4f1e8" opacity=".85" />
                    <path d="M150 186 v-36 a10 10 0 0 1 20 0 v36 z" fill="#f4f1e8" opacity=".85" />
                    <path d="M178 186 v-36 a10 10 0 0 1 20 0 v36 z" fill="#f4f1e8" opacity=".85" />
                    <path d="M206 186 v-36 a10 10 0 0 1 20 0 v36 z" fill="#f4f1e8" opacity=".85" />
                    <path d="M234 186 v-36 a10 10 0 0 1 20 0 v36 z" fill="#f4f1e8" opacity=".85" />
                    <path d="M262 186 v-36 a10 10 0 0 1 20 0 v36 z" fill="#f4f1e8" opacity=".85" />
                    <rect x="150" y="112" width="100" height="18" fill="#1f5476" />
                    <path d="M146 114 a54 54 0 0 1 108 0 z" fill="#e1b43a" />
                    <path
                      d="M160 100 a40 40 0 0 1 30 -36"
                      fill="none"
                      stroke="#f7d774"
                      strokeWidth="5"
                      strokeLinecap="round"
                      opacity=".7"
                    />
                    <rect x="198" y="48" width="4" height="14" fill="#e1b43a" />
                    <circle cx="200" cy="46" r="5" fill="#e1b43a" />
                  </svg>
                </span>{" "}
                <span className="pc-body">
                  <span className="pc-kicker">Report · Friends of Al-Aqsa</span>
                  <h3>Masjid Al-Aqsa: Sacred Site in Jerusalem Under Siege</h3>
                  <span className="pc-text">
                    An exclusive report, edited by Dr Ismail Patel, on the religious, historical, legal and
                    political significance of Al-Aqsa and the threats to its status. Free to download.
                  </span>{" "}
                  <span className="pc-go">Read the report ↗</span>
                </span>
              </a>{" "}
              <Link className="pc pc-figure" href="/learn/timeline/#toll-box">
                <span className="pc-top">
                  <span className="pat" aria-hidden="true" />
                  <b id="pulse-gk">74,561</b>
                  <span>killed in Gaza</span>
                </span>{" "}
                <span className="pc-body">
                  <span className="pc-kicker">Figures · updated daily</span>
                  <h3>The human cost in Gaza</h3>
                  <span className="pc-text">
                    Palestinians killed in Gaza since October 2023, according to Gaza's Ministry of Health, as
                    of <span id="pulse-gd">27 October 2026</span>.
                  </span>{" "}
                  <span className="pc-go">See all the figures →</span>
                </span>
              </Link>
            </div>
          </div>
          <div
            className="ppanel"
            id="pp-illustrated"
            role="tabpanel"
            aria-labelledby="pt-illustrated"
            tabIndex={0}
            hidden
          >
            <p className="pp-intro">
              Short visual explainers. Each figure comes from the source shown, and each card links to more on
              our Learn pages.
            </p>
            <div className="pgrid ill-grid">
              <Link className="ill" href="/learn/key-questions/#kq-3">
                <span className="ill-art">
                  <svg viewBox="0 0 400 225" aria-hidden="true" focusable="false">
                    <rect width="400" height="225" fill="#111111" />
                    <path
                      d="M0 30 q 12 -8 24 0 t 24 0 t 24 0 t 24 0"
                      fill="none"
                      stroke="#007a3d"
                      strokeWidth="3"
                      opacity=".55"
                    />
                    <path
                      d="M0 56 q 12 -8 24 0 t 24 0 t 24 0 t 24 0"
                      fill="none"
                      stroke="#007a3d"
                      strokeWidth="3"
                      opacity=".55"
                    />
                    <path
                      d="M0 82 q 12 -8 24 0 t 24 0 t 24 0 t 24 0"
                      fill="none"
                      stroke="#007a3d"
                      strokeWidth="3"
                      opacity=".55"
                    />
                    <path
                      d="M0 108 q 12 -8 24 0 t 24 0 t 24 0 t 24 0"
                      fill="none"
                      stroke="#007a3d"
                      strokeWidth="3"
                      opacity=".55"
                    />
                    <path
                      d="M0 134 q 12 -8 24 0 t 24 0 t 24 0 t 24 0"
                      fill="none"
                      stroke="#007a3d"
                      strokeWidth="3"
                      opacity=".55"
                    />
                    <path
                      d="M0 160 q 12 -8 24 0 t 24 0 t 24 0 t 24 0"
                      fill="none"
                      stroke="#007a3d"
                      strokeWidth="3"
                      opacity=".55"
                    />
                    <path
                      d="M0 186 q 12 -8 24 0 t 24 0 t 24 0 t 24 0"
                      fill="none"
                      stroke="#007a3d"
                      strokeWidth="3"
                      opacity=".55"
                    />
                    <path d="M120 10 L200 10 L250 215 L160 215 Z" fill="#f4f1e8" />
                    <rect x="150" y="40" width="18" height="14" fill="#bdb6a3" />
                    <rect x="172" y="60" width="14" height="12" fill="#bdb6a3" />
                    <rect x="160" y="90" width="20" height="16" fill="#bdb6a3" />
                    <rect x="185" y="120" width="16" height="14" fill="#bdb6a3" />
                    <rect x="175" y="150" width="22" height="16" fill="#bdb6a3" />
                    <rect x="200" y="175" width="18" height="14" fill="#bdb6a3" />
                    <rect x="190" y="195" width="14" height="10" fill="#bdb6a3" />
                    <rect x="140" y="60" width="12" height="10" fill="#bdb6a3" />
                    <rect x="205" y="140" width="14" height="12" fill="#bdb6a3" />
                    <path d="M205 8 L258 218" stroke="#ce1126" strokeWidth="5" strokeDasharray="10 6" />
                    <path d="M110 8 L110 218" stroke="#ce1126" strokeWidth="4" strokeDasharray="3 7" />
                    <path d="M40 120 h40 l-8 12 h-24 z" fill="#f4f1e8" />
                    <path d="M60 120 v-26 l14 22 z" fill="#ffffff" />
                    <g transform="translate(300 80)">
                      <path
                        d="M18 40 v-14 a22 22 0 0 1 44 0 v14"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="9"
                      />
                      <rect x="6" y="38" width="68" height="54" rx="6" fill="#ce1126" />
                      <circle cx="40" cy="60" r="7" fill="#111111" />
                      <rect x="37" y="62" width="6" height="16" fill="#111111" />
                    </g>
                  </svg>
                </span>{" "}
                <span className="ill-body">
                  <span className="ill-fig">2007</span>
                  <span className="ill-figl">the year the blockade began</span>
                  <h3>The blockade of Gaza</h3>
                  <span className="ill-text">
                    Israel has enforced a land, sea and air blockade on Gaza since 2007, restricting the
                    movement of people and goods. Egypt has also restricted the Rafah crossing.
                  </span>{" "}
                  <span className="ill-src">Source: UN OCHA</span> <span className="pc-go">Read more →</span>
                </span>
              </Link>
              <Link className="ill" href="/learn/key-questions/#kq-2">
                <span className="ill-art">
                  <svg viewBox="0 0 400 225" aria-hidden="true" focusable="false">
                    <rect width="400" height="225" fill="#007a3d" />
                    <path d="M0 150 Q 120 40 230 70 T 400 60 V225 H0 Z" fill="#0b5e31" />
                    <rect x="160" y="64" width="22" height="18" fill="#ffffff" />
                    <path d="M158 64 l13 -11 l13 11 z" fill="#ce1126" />
                    <rect x="190" y="61" width="22" height="18" fill="#ffffff" />
                    <path d="M188 61 l13 -11 l13 11 z" fill="#ce1126" />
                    <rect x="220" y="58" width="22" height="18" fill="#ffffff" />
                    <path d="M218 58 l13 -11 l13 11 z" fill="#ce1126" />
                    <rect x="250" y="61" width="22" height="18" fill="#ffffff" />
                    <path d="M248 61 l13 -11 l13 11 z" fill="#ce1126" />
                    <rect x="280" y="64" width="22" height="18" fill="#ffffff" />
                    <path d="M278 64 l13 -11 l13 11 z" fill="#ce1126" />
                    <rect x="310" y="67" width="22" height="18" fill="#ffffff" />
                    <path d="M308 67 l13 -11 l13 11 z" fill="#ce1126" />
                    <rect x="340" y="70" width="22" height="18" fill="#ffffff" />
                    <path d="M338 70 l13 -11 l13 11 z" fill="#ce1126" />
                    <path
                      d="M120 112 Q 250 92 400 100"
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="3"
                      strokeDasharray="2 5"
                    />
                    <rect x="30" y="170" width="24" height="20" fill="#f4f1e8" />
                    <rect x="58" y="178" width="24" height="20" fill="#f4f1e8" />
                    <rect x="86" y="168" width="24" height="20" fill="#f4f1e8" />
                    <rect x="44" y="192" width="24" height="20" fill="#f4f1e8" />
                    <rect x="148" y="175" width="5" height="18" fill="#5a4630" />
                    <ellipse cx="150" cy="171" rx="18" ry="12" fill="#8aa866" />
                    <rect x="198" y="160" width="5" height="18" fill="#5a4630" />
                    <ellipse cx="200" cy="156" rx="18" ry="12" fill="#8aa866" />
                    <rect x="248" y="180" width="5" height="18" fill="#5a4630" />
                    <ellipse cx="250" cy="176" rx="18" ry="12" fill="#8aa866" />
                    <rect x="298" y="165" width="5" height="18" fill="#5a4630" />
                    <ellipse cx="300" cy="161" rx="18" ry="12" fill="#8aa866" />
                    <rect x="348" y="185" width="5" height="18" fill="#5a4630" />
                    <ellipse cx="350" cy="181" rx="18" ry="12" fill="#8aa866" />
                  </svg>
                </span>{" "}
                <span className="ill-body">
                  <span className="ill-fig">737,000</span>
                  <span className="ill-figl">settlers in the West Bank, including East Jerusalem</span>
                  <h3>Settlements</h3>
                  <span className="ill-text">
                    Israeli settlements are built on land occupied in 1967. The UN Security Council says they
                    have no legal validity; Israel disputes this.
                  </span>{" "}
                  <span className="ill-src">Source: UN human rights office, 2025</span>{" "}
                  <span className="pc-go">Read more →</span>
                </span>
              </Link>
              <Link className="ill" href="/learn/glossary/#term-checkpoint">
                <span className="ill-art">
                  <svg viewBox="0 0 400 225" aria-hidden="true" focusable="false">
                    <rect width="400" height="225" fill="#ce1126" />
                    <path d="M150 225 L185 95 H215 L250 225 Z" fill="#9e0d1e" />
                    <path d="M200 225 V100" stroke="#f4f1e8" strokeWidth="3" strokeDasharray="12 10" />
                    <rect x="276" y="40" width="10" height="110" fill="#111111" />
                    <rect x="314" y="40" width="10" height="110" fill="#111111" />
                    <rect x="266" y="22" width="68" height="34" fill="#111111" />
                    <rect x="276" y="30" width="48" height="12" fill="#ce1126" />
                    <rect x="120" y="128" width="10" height="40" fill="#111111" />
                    <rect x="130" y="122" width="16" height="10" fill="#ffffff" />
                    <rect x="146" y="122" width="16" height="10" fill="#111111" />
                    <rect x="162" y="122" width="16" height="10" fill="#ffffff" />
                    <rect x="178" y="122" width="16" height="10" fill="#111111" />
                    <rect x="194" y="122" width="16" height="10" fill="#ffffff" />
                    <rect x="210" y="122" width="16" height="10" fill="#111111" />
                    <rect x="226" y="122" width="16" height="10" fill="#ffffff" />
                    <rect x="242" y="122" width="16" height="10" fill="#111111" />
                    <rect x="258" y="122" width="16" height="10" fill="#ffffff" />
                    <rect x="274" y="122" width="16" height="10" fill="#111111" />
                    <circle cx="150.0" cy="178.0" r="6.3" fill="#ffffff" />
                    <path d="M141.0 205.0 v-12.6 a9.0 9.0 0 0 1 18.0 0 v12.6 z" fill="#ffffff" />
                    <circle cx="168.0" cy="175.5" r="6.0" fill="#f4f1e8" />
                    <path d="M159.5 201.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="186.0" cy="173.0" r="5.6" fill="#ffffff" />
                    <path d="M178.0 197.0 v-11.2 a8.0 8.0 0 0 1 16.0 0 v11.2 z" fill="#ffffff" />
                    <circle cx="204.0" cy="170.5" r="5.2" fill="#f4f1e8" />
                    <path d="M196.5 193.0 v-10.5 a7.5 7.5 0 0 1 15.0 0 v10.5 z" fill="#f4f1e8" />
                    <circle cx="222.0" cy="168.0" r="4.9" fill="#ffffff" />
                    <path d="M215.0 189.0 v-9.8 a7.0 7.0 0 0 1 14.0 0 v9.8 z" fill="#ffffff" />
                    <rect x="20" y="168" width="34" height="30" fill="#e7e1d3" />
                    <rect x="60" y="168" width="34" height="30" fill="#e7e1d3" />
                    <rect x="330" y="168" width="34" height="30" fill="#e7e1d3" />
                    <rect x="362" y="168" width="34" height="30" fill="#e7e1d3" />
                  </svg>
                </span>{" "}
                <span className="ill-body">
                  <span className="ill-fig">925</span>
                  <span className="ill-figl">checkpoints, gates and roadblocks</span>
                  <h3>Checkpoints</h3>
                  <span className="ill-text">
                    In December 2025 the UN counted 925 obstacles restricting Palestinian movement in the West
                    Bank.
                  </span>{" "}
                  <span className="ill-src">Source: UN OCHA</span> <span className="pc-go">Read more →</span>
                </span>
              </Link>
              <Link className="ill" href="/learn/glossary/#term-administrative-detention">
                <span className="ill-art">
                  <svg viewBox="0 0 400 225" aria-hidden="true" focusable="false">
                    <rect width="400" height="225" fill="#111111" />
                    <rect x="40" y="30" width="150" height="165" fill="#1d2a3a" />
                    <circle cx="150" cy="70" r="16" fill="#f4f1e8" />
                    <rect x="52" y="30" width="8" height="165" fill="#8a8f94" />
                    <rect x="82" y="30" width="8" height="165" fill="#8a8f94" />
                    <rect x="112" y="30" width="8" height="165" fill="#8a8f94" />
                    <rect x="142" y="30" width="8" height="165" fill="#8a8f94" />
                    <rect x="172" y="30" width="8" height="165" fill="#8a8f94" />
                    <rect x="34" y="24" width="162" height="10" fill="#8a8f94" />
                    <rect x="34" y="190" width="162" height="10" fill="#8a8f94" />
                    <rect x="235" y="50" width="120" height="120" fill="#ffffff" />
                    <rect x="235" y="50" width="120" height="30" fill="#ce1126" />
                    <rect x="247" y="90" width="18" height="18" fill="#d9d4c7" />
                    <rect x="273" y="90" width="18" height="18" fill="#d9d4c7" />
                    <rect x="299" y="90" width="18" height="18" fill="#d9d4c7" />
                    <rect x="325" y="90" width="18" height="18" fill="#d9d4c7" />
                    <rect x="247" y="114" width="18" height="18" fill="#d9d4c7" />
                    <rect x="273" y="114" width="18" height="18" fill="#d9d4c7" />
                    <rect x="299" y="114" width="18" height="18" fill="#d9d4c7" />
                    <rect x="325" y="114" width="18" height="18" fill="#d9d4c7" />
                    <rect x="247" y="138" width="18" height="18" fill="#d9d4c7" />
                    <rect x="273" y="138" width="18" height="18" fill="#d9d4c7" />
                    <rect x="299" y="138" width="18" height="18" fill="#d9d4c7" />
                    <rect x="325" y="138" width="18" height="18" fill="#d9d4c7" />
                    <path d="M370 110 a 78 78 0 0 1 -60 100" fill="none" stroke="#ce1126" strokeWidth="6" />
                    <path d="M300 200 l16 18 l6 -22 z" fill="#ce1126" />
                    <path d="M222 120 a 78 78 0 0 1 60 -100" fill="none" stroke="#007a3d" strokeWidth="6" />
                    <path d="M292 16 l-18 -12 l-2 22 z" fill="#007a3d" />
                  </svg>
                </span>{" "}
                <span className="ill-body">
                  <span className="ill-fig">3,198</span>
                  <span className="ill-figl">Palestinians held without charge</span>
                  <h3>Administrative detention</h3>
                  <span className="ill-text">
                    Orders last up to six months and can be renewed without limit. B'Tselem counted 3,198
                    people held this way at the end of June 2026.
                  </span>{" "}
                  <span className="ill-src">Source: B'Tselem</span> <span className="pc-go">Read more →</span>
                </span>
              </Link>
              <Link className="ill" href="/learn/glossary/#term-settler-violence">
                <span className="ill-art">
                  <svg viewBox="0 0 400 225" aria-hidden="true" focusable="false">
                    <rect width="400" height="225" fill="#f4f1e8" />
                    <rect y="180" width="400" height="45" fill="#c9b48a" />
                    <path
                      d="M90 182 C 95 150, 80 130, 92 110"
                      stroke="#5a4630"
                      strokeWidth="12"
                      fill="none"
                    />
                    <ellipse cx="92" cy="92" rx="48" ry="30" fill="#7f9c58" />
                    <ellipse cx="62" cy="108" rx="26" ry="18" fill="#7f9c58" />
                    <ellipse cx="122" cy="104" rx="26" ry="18" fill="#7f9c58" />
                    <rect x="250" y="160" width="24" height="22" fill="#5a4630" />
                    <ellipse cx="262" cy="160" rx="12" ry="5" fill="#c9a56b" />
                    <path d="M285 178 L380 150" stroke="#5a4630" strokeWidth="10" />
                    <ellipse
                      cx="350"
                      cy="140"
                      rx="22"
                      ry="12"
                      fill="#a3a36b"
                      transform="rotate(-15 350 140)"
                    />
                    <ellipse
                      cx="375"
                      cy="150"
                      rx="22"
                      ry="12"
                      fill="#a3a36b"
                      transform="rotate(-15 375 150)"
                    />
                    <ellipse
                      cx="330"
                      cy="152"
                      rx="22"
                      ry="12"
                      fill="#a3a36b"
                      transform="rotate(-15 330 152)"
                    />
                    <path
                      d="M190.0 182 c -18.0 -20, 4.0 -30, 0 -60.0 c 4.0 22, 18.0 30, 0 60.0 z"
                      fill="#ce1126"
                    />
                    <path
                      d="M190.0 182 c -9.0 -10, 2.0 -16, 0 -30.0 c 2.0 12, 9.0 16, 0 30.0 z"
                      fill="#f2a23a"
                    />
                    <path
                      d="M215.0 182 c -12.6 -20, 2.8 -30, 0 -42.0 c 2.8 22, 12.6 30, 0 42.0 z"
                      fill="#ce1126"
                    />
                    <path
                      d="M215.0 182 c -6.3 -10, 1.4 -16, 0 -21.0 c 1.4 12, 6.3 16, 0 21.0 z"
                      fill="#f2a23a"
                    />
                    <path
                      d="M165.0 182 c -10.8 -20, 2.4 -30, 0 -36.0 c 2.4 22, 10.8 30, 0 36.0 z"
                      fill="#ce1126"
                    />
                    <path
                      d="M165.0 182 c -5.4 -10, 1.2 -16, 0 -18.0 c 1.2 12, 5.4 16, 0 18.0 z"
                      fill="#f2a23a"
                    />
                    <rect y="0" width="400" height="8" fill="#111111" />
                  </svg>
                </span>{" "}
                <span className="ill-body">
                  <span className="ill-fig">1,835</span>
                  <span className="ill-figl">settler attacks in 2025</span>
                  <h3>Settler violence</h3>
                  <span className="ill-text">
                    Attacks by Israeli settlers on Palestinians and their homes, olive trees and livestock
                    have risen every year since 2023.
                  </span>{" "}
                  <span className="ill-src">Source: United Nations</span>{" "}
                  <span className="pc-go">Read more →</span>
                </span>
              </Link>
              <Link className="ill" href="/learn/glossary/#term-collective-punishment">
                <span className="ill-art">
                  <svg viewBox="0 0 400 225" aria-hidden="true" focusable="false">
                    <rect width="400" height="225" fill="#0b3d22" />
                    <circle cx="34.0" cy="52.5" r="6.0" fill="#f4f1e8" />
                    <path d="M25.5 78.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="76.0" cy="52.5" r="6.0" fill="#f4f1e8" />
                    <path d="M67.5 78.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="118.0" cy="52.5" r="6.0" fill="#f4f1e8" />
                    <path d="M109.5 78.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="160.0" cy="52.5" r="6.0" fill="#f4f1e8" />
                    <path d="M151.5 78.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="202.0" cy="52.5" r="6.0" fill="#f4f1e8" />
                    <path d="M193.5 78.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="244.0" cy="52.5" r="6.0" fill="#f4f1e8" />
                    <path d="M235.5 78.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="286.0" cy="52.5" r="6.0" fill="#f4f1e8" />
                    <path d="M277.5 78.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="328.0" cy="52.5" r="6.0" fill="#f4f1e8" />
                    <path d="M319.5 78.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="370.0" cy="52.5" r="6.0" fill="#f4f1e8" />
                    <path d="M361.5 78.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="34.0" cy="114.5" r="6.0" fill="#f4f1e8" />
                    <path d="M25.5 140.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="76.0" cy="114.5" r="6.0" fill="#f4f1e8" />
                    <path d="M67.5 140.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="118.0" cy="114.5" r="6.0" fill="#f4f1e8" />
                    <path d="M109.5 140.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="160.0" cy="114.5" r="6.0" fill="#f4f1e8" />
                    <path d="M151.5 140.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="202.0" cy="114.5" r="6.0" fill="#f4f1e8" />
                    <path d="M193.5 140.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="244.0" cy="114.5" r="6.0" fill="#f4f1e8" />
                    <path d="M235.5 140.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="286.0" cy="114.5" r="6.0" fill="#f4f1e8" />
                    <path d="M277.5 140.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="328.0" cy="114.5" r="6.0" fill="#f4f1e8" />
                    <path d="M319.5 140.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="370.0" cy="114.5" r="6.0" fill="#f4f1e8" />
                    <path d="M361.5 140.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="34.0" cy="176.5" r="6.0" fill="#f4f1e8" />
                    <path d="M25.5 202.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="76.0" cy="176.5" r="6.0" fill="#f4f1e8" />
                    <path d="M67.5 202.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="118.0" cy="176.5" r="6.0" fill="#f4f1e8" />
                    <path d="M109.5 202.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="160.0" cy="176.5" r="6.0" fill="#f4f1e8" />
                    <path d="M151.5 202.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="202.0" cy="176.5" r="6.0" fill="#f4f1e8" />
                    <path d="M193.5 202.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="244.0" cy="176.5" r="6.0" fill="#f4f1e8" />
                    <path d="M235.5 202.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="286.0" cy="176.5" r="6.0" fill="#f4f1e8" />
                    <path d="M277.5 202.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="328.0" cy="176.5" r="6.0" fill="#f4f1e8" />
                    <path d="M319.5 202.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <circle cx="370.0" cy="176.5" r="6.0" fill="#f4f1e8" />
                    <path d="M361.5 202.0 v-11.9 a8.5 8.5 0 0 1 17.0 0 v11.9 z" fill="#f4f1e8" />
                    <path d="M0 0 H400 V225 H0 Z" fill="#ce1126" opacity=".0" />
                    <path d="M-20 150 L420 40 L420 110 L-20 225 Z" fill="#ce1126" opacity=".78" />
                    <rect x="0" y="0" width="400" height="10" fill="#111111" />
                  </svg>
                </span>{" "}
                <span className="ill-body">
                  <span className="ill-fig">Article 33</span>
                  <span className="ill-figl">of the Fourth Geneva Convention</span>
                  <h3>Collective punishment</h3>
                  <span className="ill-text">
                    International law bans punishing people for acts they did not personally commit. In 2010
                    the Red Cross called the closure of Gaza collective punishment.
                  </span>{" "}
                  <span className="ill-src">Source: Fourth Geneva Convention; ICRC</span>{" "}
                  <span className="pc-go">Read more →</span>
                </span>
              </Link>
            </div>
          </div>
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
      <div className="photo-credit">
        <div className="wrap">
          Home page photo:{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Jerusalem_Temple_Mount_view_from_Mount_of_Olives_(6035890417).jpg"
            target="_blank"
            rel="noopener"
          >
            Jerusalem from the Mount of Olives
          </a>{" "}
          by brionv,{" "}
          <a href="https://creativecommons.org/licenses/by-sa/2.0" target="_blank" rel="noopener">
            CC BY-SA 2.0
          </a>
          , via Wikimedia Commons (resized).
        </div>
      </div>
    </div>
  );
}
