import Link from "next/link";
import { GROUP_INFO, LEARN_PAGES, learnPage } from "@/content/pages";

/** Header of a Learn sub-page: breadcrumbs, title, the line under it, then the group's sub-menu. */
export function LearnHeader({ id }: { id: string }) {
  const page = learnPage(id);
  const info = GROUP_INFO[page.group];
  const group = LEARN_PAGES.filter((p) => p.group === page.group);
  return (
    <>
      <section className="phead band-dark sub" aria-label={`${page.title} heading`}>
        <div className="pat" aria-hidden="true" />
        <div className="wrap">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <Link href="/learn/">Learn</Link>
                </li>
                {info.crumb ? (
                  <li>
                    <Link href={info.crumb.href}>{info.crumb.label}</Link>
                  </li>
                ) : null}
                <li>
                  <span aria-current="page">{page.title}</span>
                </li>
              </ol>
            </nav>
            <h2>{page.title}</h2>
            <p>{page.intro}</p>
          </div>
        </div>
      </section>
      <div className="tri" aria-hidden="true" />
      <div className="wrap">
        <nav className={page.group === "issues" ? "jump subnav many" : "jump subnav"} aria-label={info.menu}>
          {group.map((p) => (
            <Link key={p.id} href={p.href} aria-current={p.id === id ? "page" : undefined}>
              {p.short}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}

/** Previous and next buttons. Each group starts and ends at the Learn home page. */
export function Pager({ id }: { id: string }) {
  const page = learnPage(id);
  const group = LEARN_PAGES.filter((p) => p.group === page.group);
  const i = group.findIndex((p) => p.id === id);
  const home = { href: "/learn/", title: "Learn home" };
  const prev = i > 0 ? group[i - 1] : home;
  const next = i < group.length - 1 ? group[i + 1] : home;
  return (
    <nav className="pager wrap" aria-label="Previous and next">
      <Link className="pg prev" href={prev.href}>
        <span className="pg-dir">← Previous</span>
        <span className="pg-name">{prev.title}</span>
      </Link>
      <Link className="pg next" href={next.href}>
        <span className="pg-dir">Next →</span>
        <span className="pg-name">{next.title}</span>
      </Link>
    </nav>
  );
}

/** The numbered tiles in the Injustice explained section of the Learn home page. */
export function IssueTiles() {
  const pages = LEARN_PAGES.filter((p) => p.group === "issues");
  return (
    <ol className="igrid">
      {pages.map((p, i) => (
        <li key={p.id}>
          <Link className="itile" href={p.href}>
            <span className="itile-n" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="itile-b">
              <h3>{p.title}</h3>
              <span className="itile-d">{p.tile}</span>
            </span>
            <span className="itile-go" aria-hidden="true">
              →
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
