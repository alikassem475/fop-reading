import Link from "next/link";
import type { Metadata } from "next";
import { LearnHeader, Pager } from "@/components/LearnFrame";

export const metadata: Metadata = { title: "BDS" };

export default function LearnBdsPage() {
  return (
    <div className="view on learn-view learn-action" id="view-learn-bds">
      <LearnHeader id="learn-bds" />
      <section className="s sub-first" aria-label="BDS">
        <div className="wrap art-layout">
          <div className="art">
            <p className="cu-lede">
              Boycott, Divestment and Sanctions: a Palestinian-led call for non-violent pressure on Israel,
              which says it is inspired by the movement against apartheid in South Africa.
            </p>
            <section className="art-sec anchor" id="bds-1" aria-labelledby="bds-1-h">
              <h3 id="bds-1-h">Where it came from</h3>
              <p>
                On 9 July 2005, a year after the International Court of Justice advised that the wall Israel
                was building in occupied Palestinian territory, including East Jerusalem, was contrary to
                international law, around 170 Palestinian organisations, including unions, refugee networks
                and women's groups, called on people around the world to boycott, divest from and press for
                sanctions on Israel. Since 2007 the movement has been coordinated by the Palestinian BDS
                National Committee (BNC).
              </p>
            </section>
            <section className="art-sec anchor" id="bds-2" aria-labelledby="bds-2-h">
              <h3 id="bds-2-h">What it asks for</h3>
              <p>
                The call says the pressure should continue until Israel respects the Palestinian right to
                self-determination and complies with international law by:
              </p>
              <ol className="demands">
                <li>
                  <span>
                    ending its occupation and colonisation of all Arab lands and dismantling the Wall (BDS
                    says this means the West Bank, including East Jerusalem, Gaza and the Syrian Golan
                    Heights);
                  </span>
                </li>
                <li>
                  <span>
                    recognising the fundamental rights of Palestinian citizens of Israel to full equality;
                  </span>
                </li>
                <li>
                  <span>
                    respecting, protecting and promoting the rights of Palestinian refugees to return to their
                    homes and properties, as set out in UN General Assembly Resolution 194.
                  </span>
                </li>
              </ol>
            </section>
            <section className="art-sec anchor" id="bds-3" aria-labelledby="bds-3-h">
              <h3 id="bds-3-h">How it works</h3>
              <div className="bds3">
                <div className="bds3-i">
                  <span className="bds3-l" aria-hidden="true">
                    B
                  </span>
                  <h4>Boycott</h4>
                  <p>
                    Withdrawing support from Israel, from complicit Israeli cultural, academic and sporting
                    institutions, and from Israeli and international companies that BDS says are involved in
                    violations of Palestinian rights.
                  </p>
                </div>
                <div className="bds3-i">
                  <span className="bds3-l" aria-hidden="true">
                    D
                  </span>
                  <h4>Divestment</h4>
                  <p>
                    Urging banks, councils, churches, pension funds and universities to withdraw their
                    investments from the State of Israel and from those companies.
                  </p>
                </div>
                <div className="bds3-i">
                  <span className="bds3-l" aria-hidden="true">
                    S
                  </span>
                  <h4>Sanctions</h4>
                  <p>
                    Pressing governments to ban trade with settlements, end military trade and free trade
                    agreements, and suspend Israel from bodies such as FIFA.
                  </p>
                </div>
              </div>
              <p>
                BDS asks supporters to focus on a small number of carefully chosen companies for the most
                impact, picked for how complicit they are, their links to other movements, how well known the
                brand is, and the chance of success.{" "}
                <Link href="/learn/boycott/">See our boycott list →</Link>
              </p>
            </section>
            <section className="art-sec anchor" id="bds-4" aria-labelledby="bds-4-h">
              <h3 id="bds-4-h">Has it worked?</h3>
              <p>
                BDS credits its campaigns for decisions by companies including Veolia, G4S, Orange, Puma and
                General Mills (Pillsbury) to end business in Israel or the settlements, or links with Israeli
                bodies. Puma's sponsorship of the Israel Football Association ended after 2024. The companies
                themselves gave other reasons: Puma, for example, said its decision was made in 2022 as part
                of a new business strategy.
              </p>
            </section>
            <section className="art-sec anchor" id="bds-5" aria-labelledby="bds-5-h">
              <h3 id="bds-5-h">Is it legal in the UK?</h3>
              <p>
                For individuals, yes. Choosing what to buy is a personal decision, and peaceful campaigning
                for a boycott is lawful within the ordinary law on protest, harassment and discrimination.
              </p>
              <p>
                Public bodies are different. The previous government's bill to stop councils and other public
                bodies from running their own boycotts fell when Parliament was dissolved in 2024, and in
                April 2025 the current government said it would not bring it back. Ministers have since warned
                that councils could be sued under the Procurement Act 2023 for boycotting suppliers, and say
                decisions on boycotts and divestment are for central government.
              </p>
            </section>
            <section className="art-sec anchor" id="bds-6" aria-labelledby="bds-6-h">
              <h3 id="bds-6-h">Criticism</h3>
              <p>
                The Israeli government and others oppose BDS, and critics accuse it of antisemitism and of
                trying to delegitimise Israel. BDS says it opposes all forms of racism, including antisemitism
                and Islamophobia, and that it targets Israel's policies and complicit institutions, not
                people's identity.
              </p>
            </section>
            <section className="art-sec anchor" id="bds-7" aria-labelledby="bds-7-h">
              <h3 id="bds-7-h">What you can do</h3>
              <ul className="art-list">
                <li>
                  Check labels: BDS says goods labelled “Product of Israel” can include produce from
                  settlements.
                </li>
                <li>Pick one or two targets from the boycott list and stick to them.</li>
                <li>Come to our events and get involved with the society.</li>
              </ul>
            </section>
            <div className="srcs">
              <span>Sources:</span>
              <a className="src" href="https://www.bdsmovement.net/bds-call" target="_blank" rel="noopener">
                BDS: the 2005 call ↗
              </a>
              <a className="src" href="https://bdsmovement.net/what-is-bds" target="_blank" rel="noopener">
                BDS: what is BDS ↗
              </a>
              <a
                className="src"
                href="https://en.wikipedia.org/wiki/BDS_movement"
                target="_blank"
                rel="noopener"
              >
                Wikipedia: BDS movement ↗
              </a>
              <a
                className="src"
                href="https://fortune.com/europe/2023/12/12/puma-ends-israel-national-football-team-sponsorship/"
                target="_blank"
                rel="noopener"
              >
                Fortune (Puma) ↗
              </a>
              <a
                className="src"
                href="https://questions-statements.parliament.uk/written-questions/detail/2025-03-14/38374"
                target="_blank"
                rel="noopener"
              >
                UK Parliament, April 2025 ↗
              </a>
              <a
                className="src"
                href="https://www.middleeasteye.net/news/uk-government-tells-councils-they-could-be-sued-over-bds-boycotts"
                target="_blank"
                rel="noopener"
              >
                Middle East Eye (councils) ↗
              </a>
            </div>
          </div>
          <div className="art-side">
            <h3 className="kicker">On this page</h3>
            <ul className="art-toc">
              <li>
                <button type="button" data-jump="bds-1">
                  Where it came from
                </button>
              </li>
              <li>
                <button type="button" data-jump="bds-2">
                  What it asks for
                </button>
              </li>
              <li>
                <button type="button" data-jump="bds-3">
                  How it works
                </button>
              </li>
              <li>
                <button type="button" data-jump="bds-4">
                  Has it worked?
                </button>
              </li>
              <li>
                <button type="button" data-jump="bds-5">
                  Is it legal in the UK?
                </button>
              </li>
              <li>
                <button type="button" data-jump="bds-6">
                  Criticism
                </button>
              </li>
              <li>
                <button type="button" data-jump="bds-7">
                  What you can do
                </button>
              </li>
            </ul>
            <div className="cu-links">
              <a className="cu-link" href="https://bdsmovement.net/" target="_blank" rel="noopener">
                BDS movement ↗
              </a>
              <a
                className="cu-link"
                href="https://bdsmovement.net/Guide-to-BDS-Boycott"
                target="_blank"
                rel="noopener"
              >
                BDS boycott guide ↗
              </a>
            </div>
          </div>
        </div>
      </section>
      <Pager id="learn-bds" />
    </div>
  );
}
