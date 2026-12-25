import Social from "./Social";

export default function Footer() {
  return (
    <footer>
      <div className="footer--container">
        <Social />
        <p className="footer--name">Francisco Venes</p>
        <p className="footer--summary">
          Junior full-stack developer (React, Next.js, Node.js, PostgreSQL) with
          a research background in socioenvironmental conflicts.
        </p>
        <p className="footer--credits">
          Inspired by{" "}
          <a
            href="https://github.com/rammcodes/Dopefolio"
            target="_blank"
            rel="noreferrer"
          >
            Dopefolio
          </a>
          , created by{" "}
          <a
            href="https://www.rammaheshwari.com/"
            target="_blank"
            rel="noreferrer"
          >
            Ram Maheshwari
          </a>
        </p>
      </div>
    </footer>
  );
}
