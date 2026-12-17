import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { LearnHeader, Pager } from "@/components/LearnFrame";

export const metadata: Metadata = { title: "Watch and read" };

export default function LearnWatchPage() {
  return (
    <div className="view on learn-view learn-photo" id="view-learn-watch">
      <LearnHeader id="learn-watch" />
      <section className="s sub-first" aria-label="Watch and read">
        <div className="wrap">
          <div className="chips" role="group" aria-label="Jump to a section">
            <span className="kicker">Jump to</span>
            <button type="button" data-jump="watch-sec" style={{ "--sw": "var(--red)" } as CSSProperties}>
              Watch
            </button>
            <button type="button" data-jump="read-sec" style={{ "--sw": "var(--green)" } as CSSProperties}>
              Read
            </button>
          </div>
          <section className="bt-group wr-group anchor" id="watch-sec" aria-labelledby="watch-sec-h">
            <div className="bt-head">
              <span className="bt-count">8</span>
              <div>
                <h3 id="watch-sec-h">Watch</h3>
                <p>
                  Films and documentaries we recommend. Where each one is streaming changes often, so search
                  the title before you look for it.
                </p>
              </div>
            </div>
            <div className="ev-grid films">
              <article className="ev">
                <div className="ev-top">
                  <div className="pat" aria-hidden="true" />
                  <b>2024</b>
                  <span>Documentary</span>
                </div>
                <div className="ev-body">
                  <h3>No Other Land</h3>
                  <span className="by">
                    Directed by Basel Adra, Hamdan Ballal, Yuval Abraham and Rachel Szor
                  </span>
                  <p>
                    A Palestinian activist and an Israeli journalist document the demolition of homes in
                    Masafer Yatta, a group of West Bank villages that Israel has declared a military firing
                    zone. Winner of the Oscar for Best Documentary Feature.
                  </p>
                  <div className="meta">
                    <span className="tag warn">Contains real violence</span>
                  </div>
                </div>
              </article>
              <article className="ev">
                <div className="ev-top">
                  <div className="pat" aria-hidden="true" />
                  <b>2025</b>
                  <span>Drama</span>
                </div>
                <div className="ev-body">
                  <h3>Palestine 36</h3>
                  <span className="by">Directed by Annemarie Jacir</span>
                  <p>A historical drama set during the 1936–39 revolt against British rule.</p>
                </div>
              </article>
              <article className="ev">
                <div className="ev-top">
                  <div className="pat" aria-hidden="true" />
                  <b>2025</b>
                  <span>Docudrama</span>
                </div>
                <div className="ev-body">
                  <h3>The Voice of Hind Rajab</h3>
                  <span className="by">Directed by Kaouther Ben Hania</span>
                  <p>
                    Built around the real recording of a call to the Palestine Red Crescent from a young girl
                    trapped in a car in Gaza in January 2024, with actors playing the dispatchers.
                    Oscar-nominated.
                  </p>
                  <div className="meta">
                    <span className="tag warn">Very distressing</span>
                  </div>
                </div>
              </article>
              <article className="ev">
                <div className="ev-top">
                  <div className="pat" aria-hidden="true" />
                  <b>2021</b>
                  <span>Drama</span>
                </div>
                <div className="ev-body">
                  <h3>Farha</h3>
                  <span className="by">Directed by Darin J. Sallam</span>
                  <p>A teenage girl's plans for her future are cut short by the events of 1948.</p>
                  <div className="meta">
                    <span className="tag warn">Contains violence</span>
                  </div>
                </div>
              </article>
              <article className="ev">
                <div className="ev-top">
                  <div className="pat" aria-hidden="true" />
                  <b>2017</b>
                  <span>Drama</span>
                </div>
                <div className="ev-body">
                  <h3>Wajib</h3>
                  <span className="by">Directed by Annemarie Jacir</span>
                  <p>
                    A father and son deliver wedding invitations around Nazareth. Warm, funny and a good first
                    film.
                  </p>
                </div>
              </article>
              <article className="ev">
                <div className="ev-top">
                  <div className="pat" aria-hidden="true" />
                  <b>2013</b>
                  <span>Thriller</span>
                </div>
                <div className="ev-body">
                  <h3>Omar</h3>
                  <span className="by">Directed by Hany Abu-Assad</span>
                  <p>
                    A young baker is pressured into becoming an informer. Nominated for the Oscar for Best
                    Foreign Language Film.
                  </p>
                </div>
              </article>
              <article className="ev">
                <div className="ev-top">
                  <div className="pat" aria-hidden="true" />
                  <b>2011</b>
                  <span>Documentary</span>
                </div>
                <div className="ev-body">
                  <h3>5 Broken Cameras</h3>
                  <span className="by">Directed by Emad Burnat and Guy Davidi</span>
                  <p>
                    A farmer films five years of protests in his village, Bil'in, against the West Bank
                    barrier, on a series of cameras that keep getting broken.
                  </p>
                </div>
              </article>
              <article className="ev">
                <div className="ev-top">
                  <div className="pat" aria-hidden="true" />
                  <b>2020</b>
                  <span>Short film</span>
                </div>
                <div className="ev-body">
                  <h3>The Present</h3>
                  <span className="by">Directed by Farah Nabulsi</span>
                  <p>
                    A father and his young daughter set out to buy a present, through Israeli checkpoints.
                    Oscar-nominated, 24 minutes.
                  </p>
                </div>
              </article>
            </div>
          </section>
          <section className="bt-group wr-group anchor" id="read-sec" aria-labelledby="read-sec-h">
            <div className="bt-head">
              <span className="bt-count">8</span>
              <div>
                <h3 id="read-sec-h">Read</h3>
                <p>Encyclopedias, archives, data and film directories to take you further.</p>
              </div>
            </div>
            <div className="reads">
              <a className="read" href="https://www.palquest.org/en" target="_blank" rel="noopener">
                <span className="read-name">PalQuest ↗</span>
                <span className="read-desc">
                  The Interactive Encyclopedia of the Palestine Question, from the Institute for Palestine
                  Studies. Detailed timeline and articles.
                </span>
                <span className="read-dom">palquest.org</span>
              </a>{" "}
              <a className="read" href="https://visualizingpalestine.org/" target="_blank" rel="noopener">
                <span className="read-name">Visualizing Palestine ↗</span>
                <span className="read-desc">Research and data presented as clear infographics.</span>
                <span className="read-dom">visualizingpalestine.org</span>
              </a>{" "}
              <a
                className="read"
                href="https://www.foa.org.uk/about-palestine"
                target="_blank"
                rel="noopener"
              >
                <span className="read-name">Friends of Al-Aqsa: About Palestine ↗</span>
                <span className="read-desc">
                  A timeline and topic guides from Friends of Al-Aqsa, a campaigning organisation, who are
                  coming to give a talk to the society.
                </span>
                <span className="read-dom">foa.org.uk</span>
              </a>{" "}
              <a
                className="read"
                href="https://www.palestinefilminstitute.org/en/pfp/films"
                target="_blank"
                rel="noopener"
              >
                <span className="read-name">Palestine Film Institute ↗</span>
                <span className="read-desc">A directory of Palestinian films, filmmakers and festivals.</span>
                <span className="read-dom">palestinefilminstitute.org</span>
              </a>{" "}
              <a className="read" href="https://watch.watermelonpictures.com/" target="_blank" rel="noopener">
                <span className="read-name">Watermelon+ ↗</span>
                <span className="read-desc">
                  A subscription streaming service for Palestinian and international cinema.
                </span>
                <span className="read-dom">watermelonpictures.com</span>
              </a>{" "}
              <a className="read" href="https://mezan.org/en" target="_blank" rel="noopener">
                <span className="read-name">Al Mezan Center for Human Rights ↗</span>
                <span className="read-desc">
                  A Gaza-based Palestinian human rights organisation documenting deaths, injuries and attacks
                  in Gaza.
                </span>
                <span className="read-dom">mezan.org</span>
              </a>{" "}
              <a className="read" href="https://www.pcbs.gov.ps/" target="_blank" rel="noopener">
                <span className="read-name">Palestinian Central Bureau of Statistics ↗</span>
                <span className="read-desc">
                  Official Palestinian statistics, including figures on the Nakba, refugees and people killed.
                </span>
                <span className="read-dom">pcbs.gov.ps</span>
              </a>{" "}
              <a
                className="read"
                href="https://sps.ed.ac.uk/news-events/news/social-anthropology-palestine-teaching-resources"
                target="_blank"
                rel="noopener"
              >
                <span className="read-name">University of Edinburgh reading list ↗</span>
                <span className="read-desc">
                  Teaching resources on Palestine collected by the university's social anthropology
                  department.
                </span>
                <span className="read-dom">ed.ac.uk</span>
              </a>
            </div>
          </section>
        </div>
      </section>
      <Pager id="learn-watch" />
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
