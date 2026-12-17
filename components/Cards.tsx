import { PLACEHOLDER_IMAGES, type PastEvent, type UpcomingEvent } from "@/content/site";
import { asset } from "@/lib/basePath";

/** The event's own picture, or its placeholder. Pictures in public/images are given as "/images/…". */
function picture(e: { title: string; img?: string; imgAlt?: string }) {
  if (e.img)
    return {
      src: e.img.startsWith("/") ? asset(e.img) : e.img,
      alt: e.imgAlt || e.title,
      placeholder: false,
    };
  const ph = PLACEHOLDER_IMAGES[e.title];
  return ph ? { src: asset(ph.src), alt: ph.alt, placeholder: true } : null;
}

export function EventCard({ e }: { e: UpcomingEvent }) {
  const when = e.d ? (
    <>
      <b>{e.d}</b>
      <span>
        {e.day} {e.m} {e.y}
      </span>
    </>
  ) : (
    <>
      <b>{e.big}</b>
      <span>{e.small}</span>
    </>
  );
  const pic = picture(e);
  return (
    <article className="ev">
      {pic ? (
        <div className="ev-top has-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pic.src} alt={pic.alt} loading="lazy" />
          {pic.placeholder ? <span className="ph">Placeholder</span> : null}
          <div className="ev-when">{when}</div>
        </div>
      ) : (
        <div className="ev-top">
          <div className="pat" aria-hidden="true" />
          {when}
        </div>
      )}
      <div className="ev-body">
        <span className="ev-type">{e.type}</span>
        <h3>{e.title}</h3>
        <p>{e.text}</p>
        {e.time || e.place ? (
          <div className="meta">
            {e.time ? <span className="tag">{e.time}</span> : null}
            {e.place ? <span className="tag">{e.place}</span> : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function PastCard({ p }: { p: PastEvent }) {
  const pic = picture(p);
  return (
    <article className="pcard">
      {pic ? (
        <div className="art has-img">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pic.src} alt={pic.alt} loading="lazy" />
          {pic.placeholder ? <span className="ph">Placeholder</span> : null}
        </div>
      ) : (
        <div className="art">
          <div className="pat" aria-hidden="true" />
          <span>{p.big}</span>
        </div>
      )}
      <div className="body">
        <span className="when">{p.when}</span>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        {p.hl.length ? (
          <div className="hl">
            {p.hl.map(([n, l]) => (
              <div key={n + l}>
                <b>{n}</b>
                {l}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}
