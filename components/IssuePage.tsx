import Link from "next/link";
import type { ReactNode } from "react";
import type { Issue } from "@/content/issues";
import { LEARN_PAGES } from "@/content/pages";
import { LearnHeader, Pager } from "./LearnFrame";

/** Page titles that "See …." can link to. */
const SEE: Record<string, string> = Object.fromEntries(
  LEARN_PAGES.filter((p) => p.group === "issues").map((p) => [p.title, p.href]),
);

/** Turns "See Checkpoints." into a link to the Checkpoints page. */
function withSeeLinks(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /See ([A-Z][A-Za-z\-' ]+?)\./g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const href = SEE[m[1]];
    if (!href) continue;
    out.push(text.slice(last, m.index));
    out.push(
      <Link key={m.index} className="see" href={href}>
        See {m[1]} →
      </Link>,
    );
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

function Point({ text }: { text: string }) {
  const m = /^(\d{4}): (.*)$/s.exec(text);
  return (
    <li>
      {m ? <span className="yr">{m[1]}</span> : null}
      {withSeeLinks(m ? m[2] : text)}
    </li>
  );
}

export function Sources({ items }: { items: { label: string; url: string }[] }) {
  return (
    <div className="srcs">
      <span>Sources:</span>
      {items.map((s) => (
        <a key={s.url + s.label} className="src" href={s.url} target="_blank" rel="noopener">
          {s.label} ↗
        </a>
      ))}
    </div>
  );
}

/** One Injustice explained page, built from content/issues.ts. */
export default function IssuePage({ issue }: { issue: Issue }) {
  return (
    <div className="view on learn-view learn-issues" id={`view-${issue.id}`}>
      <LearnHeader id={issue.id} />
      <section className="s sub-first" aria-label={issue.title}>
        <div className="wrap">
          <div className="art art-compact art-issue">
            <p className="art-intro">{issue.lede}</p>
            <ul className="istats" aria-label="Key figures">
              {issue.stats.map((s) => (
                <li key={s.label} className="istat">
                  <span className="istat-n">{s.live ? <span id="iss-gk">{s.figure}</span> : s.figure}</span>
                  <span className="istat-l">{s.live ? <LiveLabel label={s.label} /> : s.label}</span>
                </li>
              ))}
            </ul>
            {issue.sections.map((sec, i) => {
              const sid = `${issue.slug}-${i + 1}`;
              return (
                <section key={sid} className="art-sec anchor" id={sid} aria-labelledby={`${sid}-h`}>
                  <h3 id={`${sid}-h`}>{sec.heading}</h3>
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {sec.points.length ? (
                    <ul className="art-list">
                      {sec.points.map((p) => (
                        <Point key={p} text={p} />
                      ))}
                    </ul>
                  ) : null}
                </section>
              );
            })}
            <div className="art-act">
              <h3>Get involved</h3>
              <p>Join our events, and support the campaigns below.</p>
              <div className="cu-links">
                {issue.links.map((l) => (
                  <a key={l.url} className="cu-link" href={l.url} target="_blank" rel="noopener">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>
            <Sources items={issue.sources} />
          </div>
        </div>
      </section>
      <Pager id={issue.id} />
    </div>
  );
}

/** "… (MoH, 16 Dec 2026)": the date sits in its own span so the live toll can update it. */
function LiveLabel({ label }: { label: string }) {
  const m = /^(.*\()(.*?, )?([^,()]+)(\).*)$/.exec(label);
  if (!m) return <>{label}</>;
  return (
    <>
      {m[1]}
      {m[2] || ""}
      <span id="iss-gd">{m[3]}</span>
      {m[4]}
    </>
  );
}
