import type { Metadata } from "next";
import { LearnHeader, Pager } from "@/components/LearnFrame";

export const metadata: Metadata = { title: "Key questions" };

export default function KeyQuestionsPage() {
  return (
    <div className="view on learn-view learn-terms" id="view-key-questions">
      <LearnHeader id="key-questions" />
      <section className="s sub-first" aria-label="Key questions">
        <div className="wrap qa-layout">
          <div className="qa-side">
            <span className="qa-big">8</span> <span className="kicker">Questions</span>
            <p>
              Short answers to the questions people ask most. Where something is disputed, we say who says
              what. Every answer links to its sources.
            </p>
            <button type="button" className="qa-btn" data-openall="key-questions-list">
              Open all
            </button>
          </div>
          <div className="qa-list" id="key-questions-list">
            <details className="qa" id="kq-1">
              <summary>
                <span className="qa-n" aria-hidden="true">
                  01
                </span>
                <h3 className="qa-q">What does “occupation” mean, and which areas are occupied?</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  Under international law, territory is occupied when it is “actually placed under the
                  authority of the hostile army” (Hague Regulations, 1907, Article 42). Israel has occupied
                  the West Bank, including East Jerusalem, and the Gaza Strip since the 1967 war. The UN and
                  the International Court of Justice call these areas the Occupied Palestinian Territory.
                  Israel annexed East Jerusalem, which the UN Security Council declared null and void. Israel
                  says Gaza has not been occupied since it withdrew its settlers and troops in 2005. In 2024
                  the Court found that Gaza is an integral part of the territory occupied in 1967, and that
                  Israel still has duties under the law of occupation there, in line with the control it
                  keeps.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.icrc.org/en/article/occupation-international-humanitarian-law-questions"
                    target="_blank"
                    rel="noopener"
                  >
                    ICRC ↗
                  </a>
                  <a className="src" href="https://icj-cij.org/node/204176" target="_blank" rel="noopener">
                    ICJ summary (2024) ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa" id="kq-2">
              <summary>
                <span className="qa-n" aria-hidden="true">
                  02
                </span>
                <h3 className="qa-q">What are Israeli settlements?</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  Settlements are communities built for Israeli citizens on land Israel occupied in 1967.
                  About 737,000 settlers live in the West Bank, including East Jerusalem, according to a 2025
                  report by the UN human rights office. The UN Security Council (Resolution 2334, 2016) says
                  settlements have “no legal validity” and are “a flagrant violation under international law”.
                  In 2024 the International Court of Justice found that they breach the Fourth Geneva
                  Convention, which bars an occupying power from transferring its own civilians into territory
                  it occupies. Israel disputes this.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://digitallibrary.un.org/record/4080190/files/A_HRC_58_73-EN.pdf"
                    target="_blank"
                    rel="noopener"
                  >
                    UN human rights office (2025) ↗
                  </a>
                  <a
                    className="src"
                    href="https://digitallibrary.un.org/record/853446?ln=en"
                    target="_blank"
                    rel="noopener"
                  >
                    UN Security Council 2334 ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa" id="kq-3">
              <summary>
                <span className="qa-n" aria-hidden="true">
                  03
                </span>
                <h3 className="qa-q">What is the blockade of Gaza?</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  Since 2007, when Hamas took control of Gaza, Israel has enforced a land, sea and air
                  blockade, and Egypt has restricted movement through its Rafah crossing. Israel says this
                  stops weapons reaching armed groups. The UN humanitarian office says the restrictions have
                  undermined Gaza's economy, leaving high unemployment, food insecurity and dependence on aid.
                  In 2010 the International Committee of the Red Cross called the closure collective
                  punishment, in clear violation of international humanitarian law. Restrictions tightened
                  further in the war that began with the Hamas-led attack on Israel on 7 October 2023. In
                  August 2025 the UN-backed hunger monitor, the IPC, confirmed famine in Gaza Governorate,
                  which includes Gaza City; Israel rejected the finding. In December 2025 the IPC said famine
                  had been pushed back after the ceasefire, though hunger remained critical.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.ochaopt.org/content/gaza-strip-humanitarian-impact-15-years-blockade-june-2022"
                    target="_blank"
                    rel="noopener"
                  >
                    UN OCHA ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.icrc.org/eng/resources/documents/update/palestine-update-140610.htm"
                    target="_blank"
                    rel="noopener"
                  >
                    ICRC (2010) ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.who.int/news/item/22-08-2025-famine-confirmed-for-first-time-in-gaza"
                    target="_blank"
                    rel="noopener"
                  >
                    WHO and UN agencies (2025) ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa" id="kq-4">
              <summary>
                <span className="qa-n" aria-hidden="true">
                  04
                </span>
                <h3 className="qa-q">Why do human rights groups use the word “apartheid”?</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  Apartheid is a crime under international law. The 1973 Apartheid Convention and the Rome
                  Statute of the International Criminal Court define it as inhumane acts committed to maintain
                  systematic oppression and domination by one racial group over another. The Israeli group
                  B'Tselem (2021), Human Rights Watch (2021) and Amnesty International (2022) each concluded
                  that Israel's treatment of Palestinians amounts to apartheid. In 2024 the International
                  Court of Justice found that Israel's legislation and measures in the occupied territory
                  breach Article 3 of the UN convention against racial discrimination, which prohibits racial
                  segregation and apartheid. The Court did not say which of the two it meant, and its judges
                  differed on this. Israel rejects the apartheid label.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.btselem.org/sites/default/files/publications/202101_this_is_apartheid_eng.pdf"
                    target="_blank"
                    rel="noopener"
                  >
                    B'Tselem ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.amnesty.org/en/documents/mde15/5141/2022/en/"
                    target="_blank"
                    rel="noopener"
                  >
                    Amnesty International ↗
                  </a>
                  <a className="src" href="https://icj-cij.org/node/204176" target="_blank" rel="noopener">
                    ICJ summary (2024) ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa" id="kq-5">
              <summary>
                <span className="qa-n" aria-hidden="true">
                  05
                </span>
                <h3 className="qa-q">What is BDS?</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  BDS stands for Boycott, Divestment and Sanctions. It is a Palestinian-led campaign launched
                  on 9 July 2005 by more than 170 Palestinian civil society groups, inspired by the movement
                  against apartheid in South Africa. It calls for boycotts, divestment and sanctions against
                  Israel and the companies and institutions it sees as complicit, until Israel ends its
                  occupation and colonisation of all Arab lands and dismantles the Wall, recognises full
                  equality for its Palestinian citizens, and respects refugees' right to return under UN
                  Resolution 194. Supporters see it as non-violent pressure. The Israeli government opposes
                  it, and some critics call it antisemitic; the movement says it opposes all forms of racism,
                  including antisemitism.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.bdsmovement.net/bds-call"
                    target="_blank"
                    rel="noopener"
                  >
                    BDS call (2005) ↗
                  </a>
                  <a
                    className="src"
                    href="https://bdsmovement.net/what-is-bds"
                    target="_blank"
                    rel="noopener"
                  >
                    BDS movement ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa" id="kq-6">
              <summary>
                <span className="qa-n" aria-hidden="true">
                  06
                </span>
                <h3 className="qa-q">Who are the Palestinians?</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  Palestinians are an Arab people with roots in historic Palestine. The Palestinian Central
                  Bureau of Statistics estimates there were about 15.5 million Palestinians worldwide at the
                  end of 2025. Roughly half live in historic Palestine: about 5.6 million in the West Bank,
                  including East Jerusalem, and Gaza, and about 1.9 million inside Israel. Most of the rest,
                  about 6.8 million, live in Arab countries such as Jordan, Lebanon and Syria, many of them
                  refugees or the descendants of refugees. Most Palestinians are Muslim, and there is a
                  long-established Christian community.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.pcbs.gov.ps/portals/_pcbs/PressRelease/Press_En_PalPeopleEnd2025E.pdf"
                    target="_blank"
                    rel="noopener"
                  >
                    PCBS (2025) ↗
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
            <details className="qa" id="kq-7">
              <summary>
                <span className="qa-n" aria-hidden="true">
                  07
                </span>
                <h3 className="qa-q">What is the status of Jerusalem?</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  Israel took West Jerusalem in the 1948 war and East Jerusalem, including the Old City, in
                  1967, and considers the whole city its capital. Most countries do not recognise this. In
                  1980 the UN Security Council declared Israel's measures changing the city's status null and
                  void (Resolution 478). The UN regards East Jerusalem as occupied, and Palestinians see it as
                  the capital of a future Palestinian state. The Old City holds sites sacred to Muslims,
                  Christians and Jews, including the Al-Aqsa Mosque compound (to Jews, the Temple Mount), the
                  Church of the Holy Sepulchre and the Western Wall. Most embassies are in or near Tel Aviv.
                  The United States opened its embassy in Jerusalem on 14 May 2018, and a few countries, such
                  as Paraguay and Fiji, have done the same.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://www.un.org/unispal/document/auto-insert-187506"
                    target="_blank"
                    rel="noopener"
                  >
                    UN Security Council 478 ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.npr.org/sections/thetwo-way/2018/05/14/610944471/u-s-dedicates-new-embassy-in-jerusalem"
                    target="_blank"
                    rel="noopener"
                  >
                    NPR (2018) ↗
                  </a>
                </div>
              </div>
            </details>
            <details className="qa" id="kq-8">
              <summary>
                <span className="qa-n" aria-hidden="true">
                  08
                </span>
                <h3 className="qa-q">What is the two-state solution?</h3>
                <span className="qa-x" aria-hidden="true" />
              </summary>
              <div className="qa-a">
                <p>
                  The two-state solution is the idea of an independent Palestinian state alongside Israel,
                  usually on the lines that existed before the 1967 war, with agreed land swaps and East
                  Jerusalem as its capital. It has shaped most international diplomacy since the 1990s, though
                  the 1993 Oslo Accords did not mention statehood. In September 2025 the UN General Assembly
                  backed it by 142 votes to 10. More than 150 of the UN's 193 member states recognise the
                  State of Palestine, including the UK since September 2025. Many observers say the growth of
                  settlements has made a viable Palestinian state much harder to achieve, and some support
                  alternatives, such as one democratic state with equal rights for all.
                </p>
                <div className="srcs">
                  <span>Sources:</span>
                  <a
                    className="src"
                    href="https://news.un.org/en/story/2025/09/1165835"
                    target="_blank"
                    rel="noopener"
                  >
                    UN News (2025) ↗
                  </a>
                  <a
                    className="src"
                    href="https://www.gov.uk/government/news/uk-formally-recognises-palestinian-state"
                    target="_blank"
                    rel="noopener"
                  >
                    UK government (2025) ↗
                  </a>
                  <a
                    className="src"
                    href="https://fullfact.org/government-tracker/palestine-state-recognition/"
                    target="_blank"
                    rel="noopener"
                  >
                    Full Fact ↗
                  </a>
                </div>
              </div>
            </details>
          </div>
        </div>
      </section>
      <Pager id="key-questions" />
    </div>
  );
}
