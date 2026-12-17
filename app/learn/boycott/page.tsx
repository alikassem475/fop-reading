import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { LearnHeader, Pager } from "@/components/LearnFrame";

export const metadata: Metadata = { title: "Boycott list" };

export default function LearnBoycottPage() {
  return (
    <div className="view on learn-view learn-action" id="view-learn-boycott">
      <LearnHeader id="learn-boycott" />
      <section className="s sub-first" aria-label="Boycott list">
        <div className="wrap">
          <div className="bt-note">
            <p>
              <strong>This is the BDS movement's own priority list,</strong> as published on its website
              (checked 17 December 2026). The reason under each company is the BDS movement's, in brief.
            </p>
            <ul className="art-list">
              <li>
                Start with the consumer boycott targets: BDS says a few carefully chosen targets have the most
                impact.
              </li>
              <li>BDS says goods labelled “Product of Israel” can include produce from settlements.</li>
              <li>Lists change: check the BDS movement's guide before you share this one.</li>
            </ul>
          </div>
          <div className="chips" role="group" aria-label="Jump to a group">
            <span className="kicker">Jump to</span>
            <button type="button" data-jump="bt-1" style={{ "--sw": "var(--red)" } as CSSProperties}>
              Consumer boycott priority targets
            </button>
            <button type="button" data-jump="bt-2" style={{ "--sw": "var(--fg)" } as CSSProperties}>
              Organic boycott targets
            </button>
            <button type="button" data-jump="bt-3" style={{ "--sw": "var(--green)" } as CSSProperties}>
              Pressure targets
            </button>
          </div>
          <section className="bt-group anchor" id="bt-1" aria-labelledby="bt-1-h">
            <div className="bt-head">
              <span className="bt-count">14</span>
              <div>
                <h3 id="bt-1-h">Consumer boycott priority targets</h3>
                <p>The BDS movement calls for a complete boycott of these brands.</p>
              </div>
            </div>
            <ul className="bt-grid">
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  C
                </span>
                <span className="bt-b">
                  <span className="bt-n">Chevron</span>
                  <span className="bt-s">including Caltex and Texaco</span>
                  <span className="bt-r">
                    Extracts gas in the eastern Mediterranean that BDS says fills “Israel's war chest”.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  I
                </span>
                <span className="bt-b">
                  <span className="bt-n">Intel</span>
                  <span className="bt-r">
                    BDS calls it “deeply complicit”. It says Intel's $25 billion plant in Israel was dropped
                    in 2024 after pressure; reports at the time said Intel paused it to cut costs.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  D
                </span>
                <span className="bt-b">
                  <span className="bt-n">Dell</span>
                  <span className="bt-r">
                    Supplies servers, maintenance and equipment to the Israeli military.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  S
                </span>
                <span className="bt-b">
                  <span className="bt-n">Siemens</span>
                  <span className="bt-r">
                    Main contractor for the Euro-Asia Interconnector, a planned undersea power cable linking
                    Israel, including settlements, to Europe.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  H
                </span>
                <span className="bt-b">
                  <span className="bt-n">HP</span>
                  <span className="bt-s">HP Inc. and HPE</span>
                  <span className="bt-r">
                    Provides technology to Israel's government, military, prisons and police.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  M
                </span>
                <span className="bt-b">
                  <span className="bt-n">Microsoft</span>
                  <span className="bt-s">including Xbox</span>
                  <span className="bt-r">
                    Provides Azure cloud and AI services to the Israeli military. It cut some services to one
                    Israeli military unit in 2025, but BDS still targets it.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  C
                </span>
                <span className="bt-b">
                  <span className="bt-n">Carrefour</span>
                  <span className="bt-r">
                    Its franchise partners are linked to settlements, and BDS says it has supported Israeli
                    soldiers.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  A
                </span>
                <span className="bt-b">
                  <span className="bt-n">AXA</span>
                  <span className="bt-r">
                    Holds shares and bonds worth about $150 million in eleven companies that arm Israel.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  R
                </span>
                <span className="bt-b">
                  <span className="bt-n">Reebok</span>
                  <span className="bt-r">
                    Sponsors the Israel Football Association, which includes teams based in settlements.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  D
                </span>
                <span className="bt-b">
                  <span className="bt-n">Disney+</span>
                  <span className="bt-r">
                    BDS says Disney and Marvel content glorifies Israel's regime and dehumanises Palestinians.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  T
                </span>
                <span className="bt-b">
                  <span className="bt-n">Teva</span>
                  <span className="bt-r">
                    Israeli drugs company that BDS says has backed Israel's war since October 2023 and profits
                    from the occupation.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  S
                </span>
                <span className="bt-b">
                  <span className="bt-n">SodaStream</span>
                  <span className="bt-r">
                    BDS says it is complicit in displacing Bedouin Palestinian citizens in the Naqab (Negev).
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  R
                </span>
                <span className="bt-b">
                  <span className="bt-n">RE/MAX</span>
                  <span className="bt-r">Markets and sells property in settlements.</span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  I
                </span>
                <span className="bt-b">
                  <span className="bt-n">Israeli produce</span>
                  <span className="bt-s">fruit, vegetables and wine</span>
                  <span className="bt-r">
                    BDS asks shoppers to avoid Israeli goods; it says “Product of Israel” often includes
                    settlement produce.
                  </span>
                </span>
              </li>
            </ul>
          </section>
          <section className="bt-group anchor" id="bt-2" aria-labelledby="bt-2-h">
            <div className="bt-head">
              <span className="bt-count">7</span>
              <div>
                <h3 id="bt-2-h">Organic boycott targets</h3>
                <p>
                  Grassroots boycotts that BDS did not start but supports, because it says these companies or
                  their Israeli branches or franchises openly supported Israel or gave free goods to its
                  military.
                </p>
              </div>
            </div>
            <ul className="bt-chips">
              <li>McDonald's</li>
              <li>Coca-Cola</li>
              <li>Burger King</li>
              <li>Papa John's</li>
              <li>Pizza Hut</li>
              <li>Domino's</li>
              <li>Wix</li>
            </ul>
          </section>
          <section className="bt-group anchor" id="bt-3" aria-labelledby="bt-3-h">
            <div className="bt-head">
              <span className="bt-count">5</span>
              <div>
                <h3 id="bt-3-h">Pressure targets</h3>
                <p>
                  BDS calls for pressure on these companies: boycotts where there are reasonable alternatives,
                  plus lobbying, peaceful protest and legal action.
                </p>
              </div>
            </div>
            <ul className="bt-grid">
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  G
                </span>
                <span className="bt-b">
                  <span className="bt-n">Google</span>
                  <span className="bt-r">
                    Project Nimbus, a $1.2 billion cloud and AI contract with Israel's government and
                    military, shared with Amazon.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  A
                </span>
                <span className="bt-b">
                  <span className="bt-n">Amazon</span>
                  <span className="bt-s">including Ring</span>
                  <span className="bt-r">
                    Project Nimbus, shared with Google. BDS also singles out Amazon's Ring cameras.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  B
                </span>
                <span className="bt-b">
                  <span className="bt-n">Booking.com</span>
                  <span className="bt-r">
                    Listed in the UN database of businesses in settlements; offers stays in settlements.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  A
                </span>
                <span className="bt-b">
                  <span className="bt-n">Airbnb</span>
                  <span className="bt-r">
                    Listed in the UN database of businesses in settlements; offers stays in settlements.
                  </span>
                </span>
              </li>
              <li className="bt">
                <span className="bt-i" aria-hidden="true">
                  E
                </span>
                <span className="bt-b">
                  <span className="bt-n">Expedia</span>
                  <span className="bt-r">
                    Listed in the UN database of businesses in settlements; offers stays in settlements.
                  </span>
                </span>
              </li>
            </ul>
          </section>
          <p className="bt-wins">
            BDS says pressure campaigns led G4S, Veolia, Orange, Puma and Pillsbury to end their involvement.
            The companies gave other reasons.
          </p>
          <div className="srcs">
            <span>Sources:</span>
            <a
              className="src"
              href="https://bdsmovement.net/Guide-to-BDS-Boycott"
              target="_blank"
              rel="noopener"
            >
              BDS boycott guide ↗
            </a>
            <a
              className="src"
              href="https://bdsmovement.net/get-involved/what-to-boycott"
              target="_blank"
              rel="noopener"
            >
              BDS: what to boycott ↗
            </a>
          </div>
        </div>
      </section>
      <Pager id="learn-boycott" />
    </div>
  );
}
