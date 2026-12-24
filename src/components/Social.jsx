import { FaGithub, FaLinkedin } from "react-icons/fa";
export default function Social() {
  return (
    <ul className="social--container">
      <li>
        <a
          href="https://github.com/franciscovenes"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub aria-hidden="true" />
        </a>
      </li>
      <li>
        <a
          href="https://www.linkedin.com/in/francisco-venes-40786313b/"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}
