import type { Metadata } from "next";
import { LearnHeader, Pager } from "@/components/LearnFrame";

export const metadata: Metadata = { title: "Glossary" };

export default function GlossaryPage() {
  return (
    <div className="view on learn-view learn-terms" id="view-glossary">
      <LearnHeader id="glossary" />
      <section className="s sub-first" aria-label="Glossary">
        <div className="wrap">
          <div className="gl-tools">
            <div className="gl-find">
              <label htmlFor="gl-q">Find a term</label>{" "}
              <input id="gl-q" type="search" placeholder="For example: Nakba" autoComplete="off" />{" "}
              <span className="gl-count" id="gl-count" aria-live="polite">
                35 terms
              </span>
            </div>
            <div className="chips gl-letters" role="group" aria-label="Jump to a letter">
              <button type="button" data-jump="gl-A" data-letter="A">
                A
              </button>
              <button type="button" data-jump="gl-B" data-letter="B">
                B
              </button>
              <button type="button" data-jump="gl-C" data-letter="C">
                C
              </button>
              <button type="button" data-jump="gl-D" data-letter="D">
                D
              </button>
              <button type="button" data-jump="gl-E" data-letter="E">
                E
              </button>
              <button type="button" data-jump="gl-F" data-letter="F">
                F
              </button>
              <button type="button" data-jump="gl-G" data-letter="G">
                G
              </button>
              <button type="button" data-jump="gl-H" data-letter="H">
                H
              </button>
              <button type="button" data-jump="gl-I" data-letter="I">
                I
              </button>
              <button type="button" data-jump="gl-K" data-letter="K">
                K
              </button>
              <button type="button" data-jump="gl-N" data-letter="N">
                N
              </button>
              <button type="button" data-jump="gl-O" data-letter="O">
                O
              </button>
              <button type="button" data-jump="gl-P" data-letter="P">
                P
              </button>
              <button type="button" data-jump="gl-R" data-letter="R">
                R
              </button>
              <button type="button" data-jump="gl-S" data-letter="S">
                S
              </button>
              <button type="button" data-jump="gl-T" data-letter="T">
                T
              </button>
              <button type="button" data-jump="gl-U" data-letter="U">
                U
              </button>
              <button type="button" data-jump="gl-Z" data-letter="Z">
                Z
              </button>
            </div>
          </div>
          <p className="gl-none" id="gl-none" hidden>
            No terms match. Try another word.
          </p>
          <div className="gl">
            <section className="gl-group anchor" id="gl-A" aria-labelledby="gl-A-h">
              <h3 className="gl-letter" id="gl-A-h">
                A
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-administrative-detention">
                  <dt>Administrative detention</dt>
                  <dd>
                    Imprisonment without charge or trial, ordered by Israeli military commanders for up to six
                    months at a time and renewable without limit. B'Tselem reports that 3,198 Palestinians
                    were held this way at the end of June 2026.{" "}
                    <a
                      className="src"
                      href="https://www.btselem.org/administrative_detention/statistics"
                      target="_blank"
                      rel="noopener"
                    >
                      B'Tselem ↗
                    </a>
                  </dd>
                </div>
                <div className="term" id="term-al-aqsa-mosque">
                  <dt>Al-Aqsa Mosque</dt>
                  <dd>
                    The silver-domed mosque in Jerusalem's Old City; the name is also used for the whole
                    14-hectare compound, Al-Haram al-Sharif, which includes the Dome of the Rock. It is
                    Islam's third holiest site and is run by a Jordanian-appointed Islamic trust (Waqf). Jews
                    call the site the Temple Mount, Judaism's holiest site.
                  </dd>
                </div>
                <div className="term" id="term-annexation">
                  <dt>Annexation</dt>
                  <dd>
                    When a state declares that territory it has taken by force is part of its own country,
                    which international law forbids. Israel annexed East Jerusalem in 1967, confirming it by
                    law in 1980, and the Golan Heights in 1981. The UN Security Council declared both null and
                    void, though the US recognised Israel's claim to the Golan in 2019.{" "}
                    <a
                      className="src"
                      href="https://www.un.org/unispal/?p=180751"
                      target="_blank"
                      rel="noopener"
                    >
                      UN Security Council 497 ↗
                    </a>
                  </dd>
                </div>
                <div className="term" id="term-apartheid">
                  <dt>Apartheid</dt>
                  <dd>
                    A crime under international law: inhumane acts committed to maintain one racial group's
                    systematic domination over another. Amnesty International, Human Rights Watch and B'Tselem
                    have concluded that Israel practises apartheid against Palestinians; Israel rejects this.{" "}
                    <a
                      className="src"
                      href="https://www.amnesty.org/en/latest/news/2022/02/israels-apartheid-against-palestinians-a-cruel-system-of-domination-and-a-crime-against-humanity/"
                      target="_blank"
                      rel="noopener"
                    >
                      Amnesty International ↗
                    </a>
                  </dd>
                </div>
                <div className="term" id="term-areas-a-b-and-c">
                  <dt>Areas A, B and C</dt>
                  <dd>
                    The Oslo Accords divided the West Bank into three zones: Area A (about 18%) under
                    Palestinian Authority control, Area B (about 22%) under Palestinian civil and Israeli
                    security control, and Area C (about 60%) under full Israeli control.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-B" aria-labelledby="gl-B-h">
              <h3 className="gl-letter" id="gl-B-h">
                B
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-balfour-declaration">
                  <dt>Balfour Declaration</dt>
                  <dd>
                    A 1917 letter in which the British government supported “a national home for the Jewish
                    people” in Palestine, without consulting the Arab majority who lived there.
                  </dd>
                </div>
                <div className="term" id="term-bds">
                  <dt>BDS</dt>
                  <dd>
                    Boycott, Divestment and Sanctions: a Palestinian-led campaign, launched in 2005, of
                    economic and cultural pressure on Israel.
                  </dd>
                </div>
                <div className="term" id="term-blockade">
                  <dt>Blockade</dt>
                  <dd>
                    The land, sea and air blockade Israel has imposed on Gaza since Hamas took control in
                    2007, restricting the movement of people and goods. Israel cites security; the
                    International Committee of the Red Cross has called it collective punishment. Egypt has
                    also restricted the Rafah crossing, whose Gaza side Israel has held since May 2024.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-C" aria-labelledby="gl-C-h">
              <h3 className="gl-letter" id="gl-C-h">
                C
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-checkpoint">
                  <dt>Checkpoint</dt>
                  <dd>
                    A military post where Israeli soldiers stop and check people and vehicles. In December
                    2025 the UN counted 925 checkpoints, gates, roadblocks and other obstacles restricting
                    Palestinian movement in the West Bank.{" "}
                    <a
                      className="src"
                      href="https://www.ochaopt.org/content/movement-and-access-west-bank-april-2026"
                      target="_blank"
                      rel="noopener"
                    >
                      UN OCHA ↗
                    </a>
                  </dd>
                </div>
                <div className="term" id="term-collective-punishment">
                  <dt>Collective punishment</dt>
                  <dd>
                    Punishing people for acts they did not personally commit, such as penalising a family, a
                    village or a whole population for the acts of individuals. Article 33 of the Fourth Geneva
                    Convention bans it.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-D" aria-labelledby="gl-D-h">
              <h3 className="gl-letter" id="gl-D-h">
                D
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-dabke">
                  <dt>Dabke</dt>
                  <dd>
                    A folk line dance from the Levant, performed at weddings and celebrations, with dancers
                    linking arms and stamping in rhythm.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-E" aria-labelledby="gl-E-h">
              <h3 className="gl-letter" id="gl-E-h">
                E
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-east-jerusalem">
                  <dt>East Jerusalem</dt>
                  <dd>
                    The part of Jerusalem, including the Old City, that Jordan captured in 1948 and Israel
                    occupied in 1967. Israel annexed it and claims the whole city as its capital; the UN
                    regards East Jerusalem as occupied Palestinian territory and does not recognise the
                    annexation.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-F" aria-labelledby="gl-F-h">
              <h3 className="gl-letter" id="gl-F-h">
                F
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-fatah">
                  <dt>Fatah</dt>
                  <dd>
                    The largest faction in the PLO, founded by Yasser Arafat and others in the late 1950s. It
                    leads the Palestinian Authority.
                  </dd>
                </div>
                <div className="term" id="term-fourth-geneva-convention">
                  <dt>Fourth Geneva Convention</dt>
                  <dd>
                    The 1949 treaty that protects civilians in war and under occupation. Its Article 49 bars
                    an occupying power from moving its own civilians into territory it occupies.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-G" aria-labelledby="gl-G-h">
              <h3 className="gl-letter" id="gl-G-h">
                G
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-green-line">
                  <dt>Green Line</dt>
                  <dd>
                    The 1949 armistice lines between Israel and its Arab neighbours, especially the line with
                    the West Bank. The agreements said they were not permanent borders, but they served as
                    Israel's boundaries in practice until the 1967 war and are the usual starting point for
                    the borders of a Palestinian state.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-H" aria-labelledby="gl-H-h">
              <h3 className="gl-letter" id="gl-H-h">
                H
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-hamas">
                  <dt>Hamas</dt>
                  <dd>
                    An Islamist political and armed movement founded in Gaza in 1987. It won the 2006
                    Palestinian legislative elections, took control of Gaza in 2007 and led the 7 October 2023
                    attack on Israel. In July 2026 it said it had dissolved its government in Gaza to hand
                    power to a UN-backed Palestinian committee. The UK, the EU and the US list it as a
                    terrorist organisation.{" "}
                    <a
                      className="src"
                      href="https://pbs.org/newshour/world/hamas-says-it-has-dissolved-its-government-in-gaza-to-transfer-power-to-a-un-backed-committee"
                      target="_blank"
                      rel="noopener"
                    >
                      AP via PBS (2026) ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-I" aria-labelledby="gl-I-h">
              <h3 className="gl-letter" id="gl-I-h">
                I
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-intifada">
                  <dt>Intifada</dt>
                  <dd>
                    Arabic for “shaking off”. The name for the Palestinian uprisings that began in 1987 and
                    2000.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-K" aria-labelledby="gl-K-h">
              <h3 className="gl-letter" id="gl-K-h">
                K
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-keffiyeh">
                  <dt>Keffiyeh</dt>
                  <dd>
                    A traditional scarf worn across the Middle East in several colours. The black-and-white
                    version is widely recognised as a symbol of Palestinian identity.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-N" aria-labelledby="gl-N-h">
              <h3 className="gl-letter" id="gl-N-h">
                N
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-nakba">
                  <dt>Nakba</dt>
                  <dd>
                    Arabic for “catastrophe”. The mass displacement of Palestinians in 1948, remembered each
                    year on 15 May.
                  </dd>
                </div>
                <div className="term" id="term-naksa">
                  <dt>Naksa</dt>
                  <dd>
                    Arabic for “setback”. The 1967 defeat and the displacement and occupation that followed,
                    remembered on 5 June.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-O" aria-labelledby="gl-O-h">
              <h3 className="gl-letter" id="gl-O-h">
                O
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-occupied-palestinian-territory">
                  <dt>Occupied Palestinian Territory</dt>
                  <dd>
                    The UN's term for the West Bank, including East Jerusalem, and the Gaza Strip, which
                    Israel captured in 1967. Israel withdrew from Gaza in 2005 and disputes that it is still
                    occupied there. The UN regards all of it as occupied, and in 2024 the International Court
                    of Justice found that Israel's duties as an occupier in Gaza continue in line with the
                    control it keeps.{" "}
                    <a className="src" href="https://icj-cij.org/node/204176" target="_blank" rel="noopener">
                      ICJ summary (2024) ↗
                    </a>
                  </dd>
                </div>
                <div className="term" id="term-oslo-accords">
                  <dt>Oslo Accords</dt>
                  <dd>
                    Agreements signed by Israel and the PLO in 1993 and 1995. They created the Palestinian
                    Authority and limited self-rule, and left the main issues to talks that never reached a
                    final agreement.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-P" aria-labelledby="gl-P-h">
              <h3 className="gl-letter" id="gl-P-h">
                P
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-palestinian-authority">
                  <dt>Palestinian Authority</dt>
                  <dd>
                    The interim self-government created by the Oslo Accords in 1994, with limited powers in
                    parts of the West Bank and, until 2007, Gaza.
                  </dd>
                </div>
                <div className="term" id="term-plo">
                  <dt>PLO</dt>
                  <dd>
                    The Palestine Liberation Organization, founded in 1964 as the umbrella body representing
                    Palestinians. The UN recognises it as their representative.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-R" aria-labelledby="gl-R-h">
              <h3 className="gl-letter" id="gl-R-h">
                R
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-refugee">
                  <dt>Refugee</dt>
                  <dd>
                    For the UN agency UNRWA, a Palestine refugee is someone whose home was in Palestine
                    between June 1946 and May 1948 and who lost both home and livelihood in the 1948 war,
                    together with their descendants through the male line. About 5.9 million are registered.
                  </dd>
                </div>
                <div className="term" id="term-right-of-return">
                  <dt>Right of return</dt>
                  <dd>
                    The principle that Palestinian refugees should be allowed to return to the homes and land
                    they fled or were expelled from, or be compensated, based on UN General Assembly
                    Resolution 194 (1948). Palestinians hold that it extends to their descendants. Israel
                    rejects it.{" "}
                    <a
                      className="src"
                      href="https://www.hrw.org/campaigns/israel/return/un194-rtr.htm"
                      target="_blank"
                      rel="noopener"
                    >
                      Resolution 194, via HRW ↗
                    </a>
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-S" aria-labelledby="gl-S-h">
              <h3 className="gl-letter" id="gl-S-h">
                S
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-separation-barrier">
                  <dt>Separation barrier</dt>
                  <dd>
                    The wall and fence Israel began building in 2002, saying it was needed to stop attacks.
                    The UN says about 85% of its planned 712 km route runs inside the West Bank. In 2004 the
                    International Court of Justice found that building it in occupied territory was contrary
                    to international law.{" "}
                    <a
                      className="src"
                      href="https://www.ochaopt.org/content/movement-and-access-west-bank-april-2026"
                      target="_blank"
                      rel="noopener"
                    >
                      UN OCHA ↗
                    </a>
                  </dd>
                </div>
                <div className="term" id="term-settlement">
                  <dt>Settlement</dt>
                  <dd>
                    A community built for Israeli citizens on land occupied in 1967. The UN and the
                    International Court of Justice regard settlements as illegal under international law;
                    Israel disputes this.{" "}
                    <a className="src" href="https://icj-cij.org/node/204176" target="_blank" rel="noopener">
                      ICJ summary (2024) ↗
                    </a>
                  </dd>
                </div>
                <div className="term" id="term-settler-violence">
                  <dt>Settler violence</dt>
                  <dd>
                    Attacks by Israeli settlers on Palestinians and their property, such as homes, olive trees
                    and livestock. The UN recorded 1,835 such attacks in 2025, a rise every year since 2023,
                    and says attacks are now at an all-time high.{" "}
                    <a
                      className="src"
                      href="https://news.un.org/en/story/2026/07/1168045"
                      target="_blank"
                      rel="noopener"
                    >
                      UN News (2026) ↗
                    </a>
                  </dd>
                </div>
                <div className="term" id="term-sumud">
                  <dt>Sumud</dt>
                  <dd>
                    Arabic for “steadfastness”. Staying on the land and carrying on daily life under pressure.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-T" aria-labelledby="gl-T-h">
              <h3 className="gl-letter" id="gl-T-h">
                T
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-tatreez">
                  <dt>Tatreez</dt>
                  <dd>
                    Traditional Palestinian cross-stitch embroidery. A dress's patterns and colours
                    traditionally showed which town or region it came from.
                  </dd>
                </div>
                <div className="term" id="term-thobe">
                  <dt>Thobe</dt>
                  <dd>
                    The traditional long dress of Palestinian women, decorated with tatreez on the chest
                    panel, sleeves and sides.
                  </dd>
                </div>
                <div className="term" id="term-two-state-solution">
                  <dt>Two-state solution</dt>
                  <dd>
                    The idea of an independent Palestinian state alongside Israel, usually on the lines that
                    existed before the 1967 war.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-U" aria-labelledby="gl-U-h">
              <h3 className="gl-letter" id="gl-U-h">
                U
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-unrwa">
                  <dt>UNRWA</dt>
                  <dd>
                    The UN agency set up in 1949 to support Palestine refugees, running schools, clinics and
                    relief in the West Bank, Gaza, Jordan, Lebanon and Syria.
                  </dd>
                </div>
              </dl>
            </section>
            <section className="gl-group anchor" id="gl-Z" aria-labelledby="gl-Z-h">
              <h3 className="gl-letter" id="gl-Z-h">
                Z
              </h3>
              <dl className="terms gl-terms">
                <div className="term" id="term-zionism">
                  <dt>Zionism</dt>
                  <dd>
                    A political movement that began in Europe in the late 19th century to establish a Jewish
                    national home in Palestine. It led to the founding of Israel in 1948.
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>
      </section>
      <Pager id="glossary" />
    </div>
  );
}
