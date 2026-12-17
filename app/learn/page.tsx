import Link from "next/link";
import type { Metadata } from "next";
import { IssueTiles } from "@/components/LearnFrame";
import { LEARN_PAGES } from "@/content/pages";

export const metadata: Metadata = { title: "Learn" };

export default function LearnPage() {
  return (
    <div className="view on learn-view learn-photo" id="view-learn">
      <section className="phead band-dark" aria-label="Learn heading">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <div className="kicker">Educational hub</div>
            <h2>Learn</h2>
            <p>
              An introduction to Palestinian history and culture, chosen by the society. If you are new, begin
              with Start here, just below. Every entry links to where you can read more.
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
      <section className="s anchor start-top" id="start-here" aria-label="Start here">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">New to Palestine?</span>
              <h2 className="sec">Start here</h2>
              <p>
                Three short pages to begin with: the questions people ask, the myths you will hear, and the
                words in the news.
              </p>
            </div>
          </div>
          <div className="kgrid">
            <Link className="ktile" href="/learn/key-questions/">
              <span className="ktile-mark" aria-hidden="true">
                ?
              </span>
              <h3>Key questions</h3>
              <span className="ktile-desc">
                Short, sourced answers to the questions people ask most, from occupation to the two-state
                solution.
              </span>{" "}
              <span className="ktile-go">8 questions →</span>
            </Link>{" "}
            <Link className="ktile" href="/learn/misconceptions/">
              <span className="ktile-mark" aria-hidden="true">
                !
              </span>
              <h3>Misconceptions</h3>
              <span className="ktile-desc">
                Common myths about Palestine, and what the evidence shows.
              </span>{" "}
              <span className="ktile-go">8 myths →</span>
            </Link>{" "}
            <Link className="ktile" href="/learn/glossary/">
              <span className="ktile-mark" aria-hidden="true">
                A–Z
              </span>
              <h3>Glossary</h3>
              <span className="ktile-desc">
                The words you will hear at our events and in the news, from administrative detention to
                Zionism.
              </span>{" "}
              <span className="ktile-go">35 terms →</span>
            </Link>
          </div>
        </div>
      </section>
      <section className="s" aria-label="Explore">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="sec">Explore</h2>
              <p>
                Three topics, each on its own page: our history timeline, Palestinian culture, and films and
                books.
              </p>
            </div>
          </div>
          <div className="lgrid">
            <Link className="lcard" href="/learn/timeline/">
              <span className="lcard-top">
                <span className="pat" aria-hidden="true" />
                <span className="lcard-num" aria-hidden="true">
                  01
                </span>
                <span className="lcard-meta">16 entries</span>
              </span>{" "}
              <span className="lcard-body">
                <h3>Timeline</h3>
                <span className="lcard-desc">
                  From Ottoman rule to today in five eras, with a source for every entry and the human cost of
                  the war in Gaza.
                </span>
                <span className="lcard-go">Open the timeline →</span>
              </span>
            </Link>{" "}
            <Link className="lcard" href="/learn/culture/">
              <span className="lcard-top">
                <span className="pat" aria-hidden="true" />
                <span className="lcard-num" aria-hidden="true">
                  02
                </span>
                <span className="lcard-meta">4 topics</span>
              </span>{" "}
              <span className="lcard-body">
                <h3>Culture</h3>
                <span className="lcard-desc">
                  Embroidery, archives, poetry and food: where they come from and where to find them.
                </span>
                <span className="lcard-go">Explore culture →</span>
              </span>
            </Link>{" "}
            <Link className="lcard" href="/learn/watch/">
              <span className="lcard-top">
                <span className="pat" aria-hidden="true" />
                <span className="lcard-num" aria-hidden="true">
                  03
                </span>
                <span className="lcard-meta">Films &amp; reads</span>
              </span>{" "}
              <span className="lcard-body">
                <h3>Watch and read</h3>
                <span className="lcard-desc">
                  Films and documentaries we recommend, plus encyclopedias, archives and data to take you
                  further.
                </span>
                <span className="lcard-go">Watch and read →</span>
              </span>
            </Link>
          </div>
        </div>
      </section>
      <section className="s anchor issues" id="issues" aria-label="Injustice explained">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <span className="kicker">
                {LEARN_PAGES.filter((p) => p.group === "issues").length} short pages
              </span>
              <h2 className="sec">Injustice explained</h2>
              <p>
                What life under occupation means, one issue at a time: the key facts, who documented them, and
                what you can do.
              </p>
            </div>
          </div>
          <IssueTiles />
        </div>
      </section>
      <section className="s anchor take-action" id="take-action" aria-label="Take action">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2 className="sec">Take action</h2>
              <p>
                Boycott, divestment and sanctions: what they are, and which companies the movement asks you to
                boycott.
              </p>
            </div>
          </div>
          <div className="agrid">
            <Link className="atile" href="/learn/bds/">
              <span className="atile-mark" aria-hidden="true">
                BDS
              </span>{" "}
              <span className="atile-body">
                <h3>BDS</h3>
                <span className="lcard-desc">
                  Where the Boycott, Divestment and Sanctions movement came from, what it asks for and how it
                  works.
                </span>
                <span className="lcard-go">Read about BDS →</span>
              </span>
            </Link>{" "}
            <Link className="atile" href="/learn/boycott/">
              <span className="atile-mark" aria-hidden="true">
                26
              </span>{" "}
              <span className="atile-body">
                <h3>Boycott list</h3>
                <span className="lcard-desc">
                  The BDS movement's priority targets, with the reason it gives for each.
                </span>
                <span className="lcard-go">See the list →</span>
              </span>
            </Link>
          </div>
        </div>
      </section>
      <section className="join" aria-label="Join us">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <h2>Learn with us</h2>
            <p>Come to our talks, film nights and socials. Follow us on Instagram for the next one.</p>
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
          Learn page photo:{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Olives_Land_nablus_4.jpg"
            target="_blank"
            rel="noopener"
          >
            olive harvest near Nablus
          </a>{" "}
          by Oday Yaish,{" "}
          <a href="https://creativecommons.org/licenses/by-sa/4.0" target="_blank" rel="noopener">
            CC BY-SA 4.0
          </a>
          , via Wikimedia Commons (resized).
        </div>
      </div>
    </div>
  );
}
