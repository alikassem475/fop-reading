import Flag from "./Flag";

export default function Footer() {
  return (
    <footer className="band-dark">
      <div className="tri" aria-hidden="true" />
      <div className="wrap">
        <span className="brandline">
          <Flag />
          Friends of Palestine Society
        </span>
        <span>University of Reading · A student society of the Students&apos; Union</span>
      </div>
    </footer>
  );
}
