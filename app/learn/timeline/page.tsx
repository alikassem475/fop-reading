import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { LearnHeader, Pager } from "@/components/LearnFrame";

export const metadata: Metadata = { title: "Timeline" };

export default function LearnTimelinePage() {
  return (
    <div className="view on learn-view learn-photo" id="view-learn-timeline">
      <LearnHeader id="learn-timeline" />
      <section className="s sub-first" aria-label="Timeline">
        <div className="wrap">
          <div className="chips" role="group" aria-label="Jump to an era">
            <span className="kicker">Jump to</span>
            <button type="button" data-jump="era-1" style={{ "--sw": "var(--green)" } as CSSProperties}>
              1516–1947
            </button>
            <button type="button" data-jump="era-2" style={{ "--sw": "var(--red)" } as CSSProperties}>
              1948–1966
            </button>
            <button type="button" data-jump="era-3" style={{ "--sw": "var(--fg)" } as CSSProperties}>
              1967–2006
            </button>
            <button type="button" data-jump="era-4" style={{ "--sw": "var(--green)" } as CSSProperties}>
              2007–2023
            </button>
            <button type="button" data-jump="era-5" style={{ "--sw": "var(--red)" } as CSSProperties}>
              2024–today
            </button>
            <button type="button" data-jump="toll-box" style={{ "--sw": "#000" } as CSSProperties}>
              The human cost
            </button>
          </div>
          <div className="eras">
            <section className="era anchor" id="era-1" aria-label="Ottoman and British rule, 1516–1947">
              <div className="era-head">
                <span className="era-years">1516–1947</span>
                <h3>Ottoman and British rule</h3>
                <span className="era-count">4 entries</span>
              </div>
              <ol className="tl">
                <li className="tl-item">
                  <div className="tl-date">1516–1918</div>
                  <div className="tl-body">
                    <h4>Ottoman Palestine</h4>
                    <p>
                      From 1516 until the end of the First World War the region was part of the Ottoman
                      Empire. Towns such as Jaffa, Nablus, Hebron and Gaza were home to a mostly Arab
                      population of Muslims and Christians. A long-established Jewish community lived mainly
                      in Jerusalem, Hebron, Safed and Tiberias. It grew with immigration from the 1880s to
                      roughly 60,000–85,000 people by 1914, and by the late 1800s Jews were the largest single
                      community in Jerusalem.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://www.palquest.org/en/overallchronology?nid=294"
                        target="_blank"
                        rel="noopener"
                      >
                        PalQuest ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://orientxxi.info/the-jewish-yishuv-in-ottoman-palestine,0733"
                        target="_blank"
                        rel="noopener"
                      >
                        Orient XXI ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">1917</div>
                  <div className="tl-body">
                    <h4>The Balfour Declaration</h4>
                    <p>
                      On 2 November 1917 the British government, in a letter from Foreign Secretary Arthur
                      Balfour, said it viewed “with favour the establishment in Palestine of a national home
                      for the Jewish people”. It added that nothing should prejudice “the civil and religious
                      rights of existing non-Jewish communities”, but did not mention their political rights.
                      Arabs made up about nine in ten of the population and were not consulted.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://www.palquest.org/en/node/157"
                        target="_blank"
                        rel="noopener"
                      >
                        PalQuest ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://cdn.britannica.com/primary_source/avalon/20th_century/balfour.asp"
                        target="_blank"
                        rel="noopener"
                      >
                        Britannica (text) ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">1920–1948</div>
                  <div className="tl-body">
                    <h4>British Mandate</h4>
                    <p>
                      Britain ruled Palestine under a League of Nations mandate. The Jewish share of the
                      population rose from about 11% in 1922 to about a third by 1947, largely through
                      immigration. From 1936 to 1939 Palestinian Arabs held a general strike and then a
                      revolt, demanding an end to Jewish immigration and land sales and an independent
                      government. British forces, helped by Jewish auxiliary units, crushed it. About 5,000
                      Palestinians were killed, along with several hundred Jews and British.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://palquest.org/en/node/158"
                        target="_blank"
                        rel="noopener"
                      >
                        PalQuest ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://origins.osu.edu/read/1936-1939-arab-revolt-palestine"
                        target="_blank"
                        rel="noopener"
                      >
                        Origins, Ohio State University ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">1947</div>
                  <div className="tl-body">
                    <h4>UN Partition Plan</h4>
                    <p>
                      On 29 November 1947, UN General Assembly Resolution 181 proposed dividing Palestine into
                      an Arab state and a Jewish state, with Jerusalem under international control. The Jewish
                      state was to get about 56% of the land, when Jews were about a third of the population.
                      The Jewish Agency accepted the plan with reservations. Palestinian leaders and Arab
                      states rejected it. It was never put into effect, and fighting broke out the next day.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://www.un.org/unispal/?p=208097"
                        target="_blank"
                        rel="noopener"
                      >
                        United Nations ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.un.org/unispal/?p=185393"
                        target="_blank"
                        rel="noopener"
                      >
                        Resolution 181 text ↗
                      </a>
                    </div>
                  </div>
                </li>
              </ol>
            </section>
            <section
              className="era anchor"
              id="era-2"
              aria-label="The Nakba and the refugee crisis, 1948–1966"
            >
              <div className="era-head">
                <span className="era-years">1948–1966</span>
                <h3>The Nakba and the refugee crisis</h3>
                <span className="era-count">2 entries</span>
              </div>
              <ol className="tl">
                <li className="tl-item">
                  <div className="tl-date">1948</div>
                  <div className="tl-body">
                    <h4>The Nakba</h4>
                    <p>
                      In the war of 1947–49, during which Israel declared independence and neighbouring Arab
                      armies invaded, between 750,000 and 957,000 Palestinians were driven out or fled their
                      homes, out of a population of 1.4 million. The lower figure is UNRWA's estimate and the
                      higher one is the Palestinian Central Bureau of Statistics'. More than 15,000
                      Palestinians were killed in over 70 massacres, and 531 Palestinian towns and villages
                      were destroyed. Israel did not allow the refugees to return. Palestinians call this the
                      Nakba, the catastrophe.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://pcbs.gov.ps/portals/_pcbs/PressRelease/Press_En_Nakba772025E.pdf"
                        target="_blank"
                        rel="noopener"
                      >
                        PCBS ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.un.org/unispal/about-the-nakba/"
                        target="_blank"
                        rel="noopener"
                      >
                        United Nations ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">1948–1949</div>
                  <div className="tl-body">
                    <h4>A refugee crisis</h4>
                    <p>
                      In December 1948 the UN General Assembly said that refugees “wishing to return to their
                      homes and live at peace with their neighbours” should be allowed to do so, and that
                      those choosing not to return should be compensated (Resolution 194). In December 1949 it
                      created UNRWA to support them. Today about 5.9 million Palestine refugees, including
                      descendants, are registered with UNRWA.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://reliefweb.int/organization/unrwa"
                        target="_blank"
                        rel="noopener"
                      >
                        ReliefWeb (UNRWA) ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.un.org/unispal/about-the-nakba/"
                        target="_blank"
                        rel="noopener"
                      >
                        United Nations ↗
                      </a>
                    </div>
                  </div>
                </li>
              </ol>
            </section>
            <section className="era anchor" id="era-3" aria-label="Occupation and uprisings, 1967–2006">
              <div className="era-head">
                <span className="era-years">1967–2006</span>
                <h3>Occupation and uprisings</h3>
                <span className="era-count">5 entries</span>
              </div>
              <ol className="tl">
                <li className="tl-item">
                  <div className="tl-date">1967</div>
                  <div className="tl-body">
                    <h4>The Naksa</h4>
                    <p>
                      In the June 1967 war with Egypt, Jordan and Syria, Israel captured and occupied the West
                      Bank, including East Jerusalem, and the Gaza Strip, as well as Sinai and the Golan
                      Heights. Around 300,000 Palestinians were displaced, many for the second time.
                      Palestinians call this the Naksa, the setback. UN Security Council Resolution 242 called
                      for Israel to withdraw “from territories occupied in the recent conflict” and for every
                      state in the region to live in peace within secure and recognised borders.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://palquest.org/en/selectivechrono/145/june-1967-war"
                        target="_blank"
                        rel="noopener"
                      >
                        PalQuest ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.jerusalemstory.com/en/lexicon/naksa"
                        target="_blank"
                        rel="noopener"
                      >
                        Jerusalem Story ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">1987</div>
                  <div className="tl-body">
                    <h4>First Intifada</h4>
                    <p>
                      A mass uprising against the occupation began in Gaza in December 1987 and spread to the
                      West Bank, with strikes, boycotts, refusal to pay taxes, protests and stone-throwing.
                      More than 1,100 Palestinians were killed, including about 250 children. About 90
                      Israelis were killed by Palestinians in the occupied territories.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a className="src" href="https://imeu.org/article/259" target="_blank" rel="noopener">
                        IMEU ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://usiraq.procon.org/files/First_Intifada_Tables.pdf"
                        target="_blank"
                        rel="noopener"
                      >
                        B'Tselem figures ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">1993</div>
                  <div className="tl-body">
                    <h4>The Oslo Accords</h4>
                    <p>
                      The PLO recognised Israel's right to exist in peace and security and renounced
                      terrorism. Israel recognised the PLO as the representative of the Palestinian people. On
                      13 September 1993 they signed a Declaration of Principles. It led to the Palestinian
                      Authority and limited self-rule, but left Jerusalem, refugees, borders, settlements and
                      security to later talks that never reached a final agreement.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://www.un.org/unispal/?p=180015"
                        target="_blank"
                        rel="noopener"
                      >
                        United Nations ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.jerusalemstory.com/en/lexicon/oslo-accords"
                        target="_blank"
                        rel="noopener"
                      >
                        Jerusalem Story ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">2000</div>
                  <div className="tl-body">
                    <h4>Second Intifada</h4>
                    <p>
                      On 28 September 2000 Israeli opposition leader Ariel Sharon visited the site Muslims
                      call the Al-Aqsa Mosque compound and Jews call the Temple Mount. Protests broke out the
                      next day and grew into a second uprising that lasted until about 2005. The Palestinian
                      Central Bureau of Statistics records about 4,000 Palestinians killed between September
                      2000 and the end of 2005. About 1,000 Israelis were also killed, including in suicide
                      bombings.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://www.pcbs.gov.ps/Portals/_Rainbow/Documents/Mart_Tot%20E_2001-2018.html"
                        target="_blank"
                        rel="noopener"
                      >
                        PCBS ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.britannica.com/summary/intifada"
                        target="_blank"
                        rel="noopener"
                      >
                        Britannica ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">2002</div>
                  <div className="tl-body">
                    <h4>The West Bank barrier</h4>
                    <p>
                      Israel began building a barrier of fences and concrete walls, saying it was needed to
                      stop suicide bombings. About 85% of its route runs inside the occupied West Bank rather
                      than along the 1949 armistice line. In 2004 the International Court of Justice, in a
                      non-binding advisory opinion, found that building it in occupied territory was contrary
                      to international law. Israel rejected the opinion.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://www.un.org/unispal/?p=178825"
                        target="_blank"
                        rel="noopener"
                      >
                        ICJ opinion (UN) ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://unispal.un.org/pdfs/WBbarrier_July09_excerpts.pdf"
                        target="_blank"
                        rel="noopener"
                      >
                        UN OCHA ↗
                      </a>
                    </div>
                  </div>
                </li>
              </ol>
            </section>
            <section className="era anchor" id="era-4" aria-label="Blockade and war in Gaza, 2007–2023">
              <div className="era-head">
                <span className="era-years">2007–2023</span>
                <h3>Blockade and war in Gaza</h3>
                <span className="era-count">3 entries</span>
              </div>
              <ol className="tl">
                <li className="tl-item">
                  <div className="tl-date">2007</div>
                  <div className="tl-body">
                    <h4>The blockade of Gaza</h4>
                    <p>
                      Israel withdrew its settlers and troops from Gaza in 2005. In 2007, after Hamas took
                      control of Gaza following fighting with Fatah, Israel imposed a land, sea and air
                      blockade, and Egypt restricted its border too. Israel says the blockade stops weapons
                      reaching armed groups. The UN says it has severely restricted the movement of people and
                      goods for more than two million people.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://www.un.org/unispal/wp-content/uploads/2022/06/OCHAFACTSHEET_300622.pdf"
                        target="_blank"
                        rel="noopener"
                      >
                        UN OCHA ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.ochaopt.org/content/gaza-blockade"
                        target="_blank"
                        rel="noopener"
                      >
                        UN OCHA ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">2008–2021</div>
                  <div className="tl-body">
                    <h4>Repeated assaults on Gaza</h4>
                    <p>
                      Israel carried out several major military offensives on Gaza. In 2008–09 about 1,400
                      Palestinians were killed, including more than 300 children, and 13 Israelis. In 2014,
                      2,251 Palestinians were killed, including 551 children, and 73 Israelis, 67 of them
                      soldiers. In May 2021, 261 Palestinians were killed, including 67 children, and 13
                      people in Israel.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://pchrgaza.org/war-crimes-against-children-new-report-on-the-313-children-killed-during-gaza-offensive/"
                        target="_blank"
                        rel="noopener"
                      >
                        PCHR ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.ochaopt.org/content/key-figures-2014-hostilities"
                        target="_blank"
                        rel="noopener"
                      >
                        UN OCHA ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://mezan.org/en/post/45406"
                        target="_blank"
                        rel="noopener"
                      >
                        Al Mezan ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">2023</div>
                  <div className="tl-body">
                    <h4>War in Gaza</h4>
                    <p>
                      On 7 October 2023 Hamas-led fighters attacked southern Israel, killing about 1,200
                      people, most of them civilians, and taking 251 hostages. Israel then launched a military
                      campaign in Gaza. Gaza's Ministry of Health reports <span id="live-gk">74,561</span>{" "}
                      Palestinians killed and <span id="live-gi">more than 175,000</span> injured as of{" "}
                      <span id="live-gd">27 October 2026</span>. UN agencies regard its figures as generally
                      reliable. <span id="live-gc">More than 20,400</span> of those killed were children,
                      according to <span id="live-gcs">the Palestinian Central Bureau of Statistics</span>.
                      Another <span id="live-wk">1,160</span> Palestinians were killed in the West Bank by{" "}
                      <span id="live-wd">April 2026</span>. The UN says most of Gaza's buildings have been
                      damaged or destroyed. A ceasefire took effect on 10 October 2025, but by late October
                      2026 at least 1,565 Palestinians had been killed since then, including 351 children.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://english.palinfo.com/news/2026/10/27/372655/"
                        target="_blank"
                        rel="noopener"
                      >
                        Gaza Ministry of Health (PIC) ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://english.wafa.ps/Pages/Details/170380"
                        target="_blank"
                        rel="noopener"
                      >
                        PCBS (WAFA) ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.unicef.org/press-releases/statement-unicef-regional-director-middle-east-and-north-africa-edouard-beigbeder-7"
                        target="_blank"
                        rel="noopener"
                      >
                        UNICEF ↗
                      </a>
                    </div>
                  </div>
                </li>
              </ol>
            </section>
            <section className="era anchor" id="era-5" aria-label="Law and recognition, 2024–today">
              <div className="era-head">
                <span className="era-years">2024–today</span>
                <h3>Law and recognition</h3>
                <span className="era-count">2 entries</span>
              </div>
              <ol className="tl">
                <li className="tl-item">
                  <div className="tl-date">2024</div>
                  <div className="tl-body">
                    <h4>World Court advisory opinion</h4>
                    <p>
                      On 19 July 2024 the International Court of Justice said in an advisory opinion that
                      Israel's continued presence in the Occupied Palestinian Territory is unlawful and should
                      end “as rapidly as possible”, and that new settlement activity should stop. The opinion
                      is not legally binding, and Israel rejected it.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://www.un.org/unispal/document/israels-continued-occupation-unlawful-19jul24"
                        target="_blank"
                        rel="noopener"
                      >
                        United Nations ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://unric.org/en/international-justice-the-icj-demands-the-end-of-israels-presence-in-the-occupied-palestinian-territory/"
                        target="_blank"
                        rel="noopener"
                      >
                        UN Information Centre ↗
                      </a>
                    </div>
                  </div>
                </li>
                <li className="tl-item">
                  <div className="tl-date">2025</div>
                  <div className="tl-body">
                    <h4>The UK recognises Palestine</h4>
                    <p>
                      On 21 September 2025 the UK formally recognised the State of Palestine, on the same day
                      as Canada, Australia and Portugal.
                    </p>
                    <div className="srcs">
                      <span>Sources:</span>{" "}
                      <a
                        className="src"
                        href="https://fullfact.org/government-tracker/palestine-state-recognition/"
                        target="_blank"
                        rel="noopener"
                      >
                        Full Fact ↗
                      </a>{" "}
                      <a
                        className="src"
                        href="https://www.michiganpublic.org/2025-09-21/countries-including-uk-and-canada-recognize-a-palestinian-state-despite-us-and-israeli-opposition"
                        target="_blank"
                        rel="noopener"
                      >
                        Michigan Public (NPR) ↗
                      </a>
                    </div>
                  </div>
                </li>
              </ol>
            </section>
          </div>
          <div className="toll anchor" id="toll-box" aria-label="Total Palestinians killed">
            <div className="toll-head">
              <span className="kicker">The human cost</span>
              <h3>Palestinians killed</h3>
            </div>
            <div className="toll-grid">
              <div className="toll-item">
                <b id="toll-total">75,700+</b>
                <span className="toll-label">Palestinians killed since October 2023</span>
                <span className="toll-note" id="toll-total-note">
                  74,561 in Gaza (Gaza Ministry of Health, 27 October 2026) and 1,160 in the West Bank (PCBS,
                  April 2026).
                </span>
              </div>
              <div className="toll-item">
                <b id="toll-kids">20,400+</b>
                <span className="toll-label">of them children under 18</span>
                <span className="toll-note" id="toll-kids-note">
                  Children killed in Gaza, as of April 2026 (PCBS). This does not yet include children killed
                  since then, or in the West Bank.
                </span>
              </div>
              <div className="toll-item">
                <b>154,000+</b>
                <span className="toll-label">Palestinians killed since the Nakba in 1948</span>
                <span className="toll-note">
                  Inside and outside Palestine, as of May 2025 (PCBS). This total has risen since.
                </span>
              </div>
            </div>
            <div className="srcs">
              <span>Sources:</span>{" "}
              <a
                className="src"
                href="https://english.palinfo.com/news/2026/10/27/372655/"
                target="_blank"
                rel="noopener"
              >
                Gaza Ministry of Health (PIC) ↗
              </a>{" "}
              <a
                className="src"
                href="https://english.wafa.ps/Pages/Details/170380"
                target="_blank"
                rel="noopener"
              >
                PCBS (WAFA) ↗
              </a>{" "}
              <a
                className="src"
                href="https://pcbs.gov.ps/portals/_pcbs/PressRelease/Press_En_Nakba772025E.pdf"
                target="_blank"
                rel="noopener"
              >
                PCBS, Nakba 77 ↗
              </a>{" "}
              <a
                className="src"
                href="https://data.techforpalestine.org/docs/summary/"
                target="_blank"
                rel="noopener"
              >
                Tech for Palestine (daily data) ↗
              </a>
            </div>
            <p className="toll-live" id="toll-live" hidden />
          </div>
        </div>
      </section>
      <Pager id="learn-timeline" />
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
