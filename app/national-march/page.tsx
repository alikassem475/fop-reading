import Link from "next/link";
import type { Metadata } from "next";
import { asset } from "@/lib/basePath";

export const metadata: Metadata = { title: "National March for Palestine" };

export default function NationalMarchPage() {
  return (
    <div className="view on" id="view-national-march">
      <section className="phead band-dark sub" aria-label="National March for Palestine heading">
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/#pulse">Stay informed</Link>
                </li>
                <li>
                  <span aria-current="page">National March for Palestine</span>
                </li>
              </ol>
            </nav>
            <h2>National March for Palestine</h2>
            <p>Saturday 6 February 2027 · Central London</p>
          </div>
        </div>
      </section>
      <div className="tri" aria-hidden="true" />
      <section className="s" aria-label="About the march">
        <div className="wrap march">
          <div className="march-art">
            <img
              src={asset("/images/marchers-with-flags.svg")}
              alt="Illustration of marchers with Palestinian flags and placards"
            />
          </div>
          <div className="march-body">
            <p className="cu-lede">
              The first national march for Palestine of the new year, held just before Ramadan.
            </p>
            <dl className="march-facts">
              <div>
                <dt>Date</dt>
                <dd>Saturday 6 February 2027</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>12pm</dd>
              </div>
              <div>
                <dt>Where</dt>
                <dd>Central London. The meeting point and route have not been announced yet.</dd>
              </div>
              <div>
                <dt>Cost</dt>
                <dd>Free</dd>
              </div>
              <div>
                <dt>Listed by</dt>
                <dd>Friends of Al-Aqsa</dd>
              </div>
            </dl>
            <p>
              Friends of Al-Aqsa says the march will call for an end to UK support for Israel and for justice
              and freedom for the Palestinian people.
            </p>
            <p>Volunteers are needed on the day, from 10am, to help the march run safely.</p>
            <p className="cu-try">
              <strong>Going with us?</strong> Follow us on Instagram to hear if the society is meeting up to
              travel to the march together.
            </p>
            <div className="cu-links">
              <a
                className="cu-link"
                href="https://www.instagram.com/uor_friendsofpalestine/"
                target="_blank"
                rel="noopener"
              >
                @uor_friendsofpalestine ↗
              </a>{" "}
              <Link className="cu-link" href="/#pulse">
                ← Back to Stay informed
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
