import type { Metadata } from "next";
import { LearnHeader, Pager } from "@/components/LearnFrame";

export const metadata: Metadata = { title: "Al-Aqsa" };

export default function LearnAqsaPage() {
  return (
    <div className="view on learn-view learn-photo" id="view-learn-aqsa">
      <LearnHeader id="learn-aqsa" />
      <section className="s sub-first" aria-label="Al-Aqsa">
        <div className="wrap">
          <div className="art art-compact">
            <figure className="art-banner">
              <div className="fi-aqsa" role="img" aria-label="The Dome of the Rock in Jerusalem's Old City" />
              <figcaption>
                Photo:{" "}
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
              </figcaption>
            </figure>
            <p className="art-intro">
              Masjid Al-Aqsa is the third holiest site in Islam. It is the whole walled compound in
              Jerusalem's Old City, about 14 hectares, including the golden Dome of the Rock and the
              grey-domed Qibli Mosque.
            </p>
            <section className="art-sec anchor" id="aq-1" aria-labelledby="aq-1-h">
              <h3 id="aq-1-h">Why it matters</h3>
              <ul className="art-list">
                <li>It was the first qibla, the direction Muslims faced in prayer before Makkah.</li>
                <li>
                  The Prophet Muhammad (peace be upon him) was taken here on the Night Journey (al-Isra'
                  wal-Mi'raj) before ascending to the heavens.
                </li>
                <li>
                  Hadiths describe a prayer at Al-Aqsa as worth many times one offered elsewhere, apart from
                  Makkah and Madina. The best-known narration says 500 times; others give different numbers.
                </li>
                <li>
                  It stands in East Jerusalem, under Israeli occupation since 1967. In 2024 the International
                  Court of Justice ruled that the occupation is unlawful.
                </li>
              </ul>
            </section>
            <section className="art-sec anchor" id="aq-2" aria-labelledby="aq-2-h">
              <h3 id="aq-2-h">Under threat</h3>
              <ul className="art-list">
                <li>
                  Israel controls who can pray there. Palestinians from the West Bank need Israeli permits,
                  people in Gaza are shut out, and age limits are imposed on worshippers.
                </li>
                <li>
                  Israeli forces have raided the mosque again and again. In Ramadan 2022, more than 250
                  Palestinians were injured in two weeks of raids, and in April 2023 forces stormed the Qibli
                  Mosque before dawn and arrested hundreds of worshippers.
                </li>
                <li>
                  In 2026 Israel shut Al-Aqsa for 40 days, and for the first time since 1967 Eid al-Fitr
                  prayers could not be held there.
                </li>
                <li>
                  Israeli groups enter the compound under the protection of Israeli forces on most days, and
                  these incursions have grown in recent years.
                </li>
                <li>
                  Some of these groups campaign to build a Jewish temple in its place. In 2022 Bentzi
                  Gopstein, leader of the far-right Israeli group Lehava, called for the Dome of the Rock to
                  be demolished.
                </li>
              </ul>
            </section>
            <div className="art-act">
              <h3>Get involved</h3>
              <div className="cu-links">
                <a className="cu-link" href="https://aqsaweek.org.uk/" target="_blank" rel="noopener">
                  Join Aqsa Week ↗
                </a>
                <a className="cu-link" href="https://www.foa.org.uk/campaigns" target="_blank" rel="noopener">
                  #HandsOffAlAqsa campaign ↗
                </a>
                <a
                  className="cu-link"
                  href="https://www.foa.org.uk/resources/reports/alaqsareport-exclusive"
                  target="_blank"
                  rel="noopener"
                >
                  Read the Al-Aqsa report ↗
                </a>
              </div>
            </div>
            <div className="srcs">
              <span>Sources:</span>
              <a
                className="src"
                href="https://www.palestine-studies.org/en/node/198545"
                target="_blank"
                rel="noopener"
              >
                Institute for Palestine Studies ↗
              </a>
              <a
                className="src"
                href="https://www.abuaminaelias.com/dailyhadithonline/2021/05/11/salat-al-quds/"
                target="_blank"
                rel="noopener"
              >
                Hadith (Shu'ab al-Iman 3845) ↗
              </a>
              <a
                className="src"
                href="https://www.un.org/unispal/wp-content/uploads/2024/07/186-20240719-sum-01-00-en.pdf"
                target="_blank"
                rel="noopener"
              >
                ICJ (2024) ↗
              </a>
              <a
                className="src"
                href="https://www.aljazeera.com/news/2022/4/29/dozens-injured-in-israeli-raid-on-al-aqsa-mosque-compound"
                target="_blank"
                rel="noopener"
              >
                Al Jazeera (2022) ↗
              </a>
              <a
                className="src"
                href="https://www.aljazeera.com/news/2023/4/11/hldwhat-does-the-status-quo-mean-at-jerusalems-al-aqsa-mosque"
                target="_blank"
                rel="noopener"
              >
                Al Jazeera (2023) ↗
              </a>
              <a
                className="src"
                href="https://www.aljazeera.com/news/2026/4/9/thousands-of-palestinians-pray-at-al-aqsa-mosque-after-israels-40-day-ban"
                target="_blank"
                rel="noopener"
              >
                Al Jazeera (2026) ↗
              </a>
              <a
                className="src"
                href="https://www.middleeasteye.net/news/israel-reopens-al-aqsa-mosque-it-extends-settler-raid-hours"
                target="_blank"
                rel="noopener"
              >
                Middle East Eye (2026) ↗
              </a>
              <a
                className="src"
                href="https://www.newarab.com/news/israeli-extremist-group-calls-demolition-dome-rock"
                target="_blank"
                rel="noopener"
              >
                The New Arab (Lehava) ↗
              </a>
            </div>
          </div>
        </div>
      </section>
      <Pager id="learn-aqsa" />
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
