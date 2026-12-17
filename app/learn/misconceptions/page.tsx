import Link from "next/link";
import type { Metadata } from "next";
import { LearnHeader, Pager } from "@/components/LearnFrame";

export const metadata: Metadata = { title: "Misconceptions" };

export default function MisconceptionsPage() {
  return (
    <div className="view on learn-view learn-terms" id="view-misconceptions">
      <LearnHeader id="misconceptions" />
      <section className="s sub-first" aria-label="Misconceptions">
        <div className="wrap qa-layout">
          <div className="qa-side">
            <span className="qa-big">8</span> <span className="kicker">Myths</span>
            <p>
              Things people often say about Palestine, and what historians, the UN and human rights groups
              have found. Every answer links to its sources.
            </p>
            <button type="button" className="qa-btn" data-openall="misconceptions-list">
              Open all
            </button>
          </div>
          <div className="qa-list" id="misconceptions-list">
            <details className="qa myth">
              <summary>
                <span className="myth-tag">Myth</span>
                <h3 className="qa-q">“It's too complicated to understand.”</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  <strong className="real-tag">Reality</strong> The details can be complex, but the core
                  questions are not hard to follow: who controls the land, what happened to the people who
                  lived on it, whether everyone there has equal rights, and how both peoples can live in
                  safety. Our timeline and glossary are a good place to start.
                </p>
                <div className="srcs">
                  <span>See also:</span>
                  <Link className="src" href="/learn/timeline/">
                    Our timeline
                  </Link>
                  <Link className="src" href="/learn/glossary/">
                    Glossary
                  </Link>
                </div>
              </div>
            </details>
            <details className="qa myth">
              <summary>
                <span className="myth-tag">Myth</span>
                <h3 className="qa-q">“It's an ancient religious conflict.”</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  <strong className="real-tag">Reality</strong> Historians generally treat the conflict as
                  modern. It grew out of the late 19th and 20th centuries: the rise of Zionism and Arab
                  nationalism, British rule after the First World War, and the displacement of 1948. Muslims,
                  Christians and Jews lived alongside each other in Ottoman Palestine for centuries. Religion
                  matters to many people, especially in Jerusalem, but the dispute is mainly about land,
                  statehood and rights.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.un.org/unispal/history2/origins-and-evolution-of-the-palestine-problem/part-i-1917-1947/"
                    target="_blank"
                    rel="noopener"
                  >
                    United Nations ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.palquest.org/en/highlight/31097/i-ottoman-rule"
                    target="_blank"
                    rel="noopener"
                  >
                    PalQuest ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa myth">
              <summary>
                <span className="myth-tag">Myth</span>
                <h3 className="qa-q">“Palestine was an empty land.”</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  <strong className="real-tag">Reality</strong> Palestine had a large population long before
                  1948, most of it in settled towns and villages. Britain's 1922 census counted about 757,000
                  people: 78% Muslim, 11% Jewish and nearly 10% Christian. Farmers grew olives, grain and
                  citrus, and Arab growers developed the Jaffa orange in the mid-19th century, which was soon
                  being exported to Europe.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.un.org/unispal/document/auto-insert-195974/"
                    target="_blank"
                    rel="noopener"
                  >
                    1922 census report ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.nationalgeographic.com/culture/article/one-mans-quest-to-keep-the-jaffa-orange-alive"
                    target="_blank"
                    rel="noopener"
                  >
                    National Geographic ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa myth">
              <summary>
                <span className="myth-tag">Myth</span>
                <h3 className="qa-q">“Palestinians left in 1948 because Arab leaders told them to.”</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  <strong className="real-tag">Reality</strong> Historians have found no general order from
                  Arab leaders telling Palestinians to leave. Israeli historian Benny Morris, who studied
                  Israeli military and state archives, concluded that the exodus was “largely a by-product of
                  Arab and Jewish fears and of the protracted, bitter fighting”, and that a smaller but
                  significant share were expelled by Jewish and Israeli forces. In some places Arab commanders
                  ordered women, children and the elderly, and occasionally whole villages, to leave. Whatever
                  the cause, Israel refused to let the refugees return.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.cambridge.org/core/books/birth-of-the-palestinian-refugee-problem-revisited/8AE72A6813CEA7DDDE8F9386313F0D97"
                    target="_blank"
                    rel="noopener"
                  >
                    Benny Morris (Cambridge) ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.palquest.org/en/node/31109"
                    target="_blank"
                    rel="noopener"
                  >
                    PalQuest ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa myth">
              <summary>
                <span className="myth-tag">Myth</span>
                <h3 className="qa-q">“All Palestinians are Muslim.”</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  <strong className="real-tag">Reality</strong> Palestinian Christians are among the oldest
                  Christian communities in the world, with deep roots in Bethlehem, Nazareth and Jerusalem.
                  They were nearly a tenth of Palestine's population in 1922. Emigration and slower population
                  growth have since cut their share: the 2017 Palestinian census counted about 47,000
                  Christians, around 1% of people in the West Bank and Gaza, with more in Israel and abroad.
                  Palestinians of all faiths, and none, share the same history.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a className="src" href="https://pcpsr.org/en/node/806" target="_blank" rel="noopener">
                    PSR (Palestinian Center for Policy and Survey Research) ↗
                  </a>
                  <a
                    className="src"
                    href="https://minorityrights.org/communities/christians-3/"
                    target="_blank"
                    rel="noopener"
                  >
                    Minority Rights Group ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa myth">
              <summary>
                <span className="myth-tag">Myth</span>
                <h3 className="qa-q">“Gaza hasn't been occupied since 2005.”</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  <strong className="real-tag">Reality</strong> In 2005 Israel removed its settlers and
                  soldiers from inside Gaza, but kept control of its airspace, its sea, most of its land
                  crossings and its population register. The International Committee of the Red Cross
                  therefore regards Gaza as still occupied, and the UN Security Council has called it part of
                  the territory occupied in 1967. In 2024 the International Court of Justice found that Israel
                  remained bound by the law of occupation there, in line with the control it keeps, and in
                  2025 it said that this control had “increased significantly” since October 2023. Israel
                  disputes that Gaza is occupied.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.icrc.org/en/document/ihl-occupying-power-responsibilities-occupied-palestinian-territories"
                    target="_blank"
                    rel="noopener"
                  >
                    ICRC ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.un.org/unispal/wp-content/uploads/2025/10/196-20251022-sum-01-00-en.pdf"
                    target="_blank"
                    rel="noopener"
                  >
                    ICJ summary (2025) ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa myth">
              <summary>
                <span className="myth-tag">Myth</span>
                <h3 className="qa-q">“Criticising Israel is always antisemitic.”</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  <strong className="real-tag">Reality</strong> Antisemitism is hostility, prejudice or
                  discrimination against Jews as Jews. It is real and must be challenged. Criticising the
                  Israeli state is not, in itself, antisemitic. The IHRA working definition says “criticism of
                  Israel similar to that leveled against any other country cannot be regarded as antisemitic”,
                  though its examples treat some criticism, such as applying double standards, as possibly
                  antisemitic. The Jerusalem Declaration on Antisemitism says evidence-based criticism of
                  Israel, even if some find it excessive, is not in itself antisemitic. Many Jewish people
                  criticise Israeli policy. Both texts agree that holding Jews collectively responsible for
                  Israel's actions is antisemitic.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://holocaustremembrance.com/resources/working-definitions-charters/working-definition-antisemitism"
                    target="_blank"
                    rel="noopener"
                  >
                    IHRA ↗
                  </a>
                  <a className="src" href="https://jerusalemdeclaration.org/" target="_blank" rel="noopener">
                    Jerusalem Declaration ↗
                  </a>
                  <a className="src" href="https://palquest.org/en/node/38757" target="_blank" rel="noopener">
                    PalQuest ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa myth">
              <summary>
                <span className="myth-tag">Myth</span>
                <h3 className="qa-q">“It's a conflict between two equal sides.”</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  <strong className="real-tag">Reality</strong> The International Court of Justice confirmed
                  in 2024 that Israel is an occupying power. Israel spent about $46.5 billion on its military
                  in 2024, 8.8% of its GDP, according to SIPRI. Palestinians have no state army; the
                  Palestinian Authority's security forces and armed groups such as Hamas are far smaller and
                  less well equipped. From 2008 to 19 September 2023, the UN recorded about 6,400 Palestinians
                  and 300 Israelis killed. Since 7 October 2023, when about 1,200 people were killed in
                  Israel, Gaza's Ministry of Health has reported more than 74,000 Palestinians killed.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://sipri.org/sites/default/files/2025-04/2504_fs_milex_2024.pdf"
                    target="_blank"
                    rel="noopener"
                  >
                    SIPRI (2025) ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.ochaopt.org/data/casualties"
                    target="_blank"
                    rel="noopener"
                  >
                    UN OCHA ↗
                  </a>
                </div>
              </div>
            </details>
          </div>
        </div>
      </section>
      <Pager id="misconceptions" />
    </div>
  );
}
