import Link from "next/link";

export default function NotFound() {
  return (
    <div className="view on" id="view-not-found">
      <section className="s">
        <div className="wrap" style={{ display: "grid", gap: "1rem", justifyItems: "start" }}>
          <h2 className="sec">Page not found</h2>
          <p style={{ color: "var(--muted)" }}>This page doesn&apos;t exist. It may have moved.</p>
          <Link className="btn" href="/">
            Go to the home page
          </Link>
        </div>
      </section>
    </div>
  );
}
