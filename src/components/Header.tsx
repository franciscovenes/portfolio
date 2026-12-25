import { FiMenu } from "react-icons/fi";
import { AiOutlineClose } from "react-icons/ai";
import { useState } from "react";

export default function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const handleMobileBtn = () => {
    setMobileMenu((prevState) => !prevState);
  };

  return (
    <header className="header--container">
      <a href="/" className="header--logo">
        <img src="./assets/icon.svg" alt="" />
        <p className="header--title">Francisco Venes</p>
      </a>

      <button
        onClick={handleMobileBtn}
        aria-label="Close menu"
        aria-expanded={mobileMenu}
        className={`header--nav--exit-btn ${
          mobileMenu ? "" : "header--nav--hide-btn"
        }`}
      >
        <AiOutlineClose aria-hidden="true" />
      </button>

      <button
        onClick={handleMobileBtn}
        aria-label="Open menu"
        aria-expanded={mobileMenu}
        className={`header--nav--open-btn ${
          !mobileMenu ? "" : "header--nav--hide-btn"
        }`}
      >
        <FiMenu aria-hidden="true" />
      </button>

      <nav>
        <ul className={mobileMenu ? "header--nav--mobile" : ""}>
          <li>
            <a onClick={mobileMenu ? handleMobileBtn : undefined} href="#hero">
              Home
            </a>
          </li>
          <li>
            <a onClick={mobileMenu ? handleMobileBtn : undefined} href="#about">
              About
            </a>
          </li>
          <li>
            <a
              onClick={mobileMenu ? handleMobileBtn : undefined}
              href="#projects"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              onClick={mobileMenu ? handleMobileBtn : undefined}
              href="#contact"
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
