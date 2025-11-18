import logo from "../assets/logo.svg";
import GetStartedBtn from "./GetStartedBtn";
import menu from "../assets/icon-hamburger.svg";
import close from "../assets/icon-close.svg";
import { useState } from "react";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <header>
      <section className="header-content">
        <img src={logo} alt="manage logo" className="logo" />
        <ul className={`navbar ${isMenuOpen ? "open" : ""}`}>
          <li>
            <a href="#">Pricing</a>
          </li>
          <li>
            <a href="#">Product</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
          <li>
            <a href="#">Careers</a>
          </li>
          <li>
            <a href="#">Community</a>
          </li>
        </ul>
        <GetStartedBtn />
        <button
          className={`menu-btn ${isMenuOpen ? "active" : ""}`}
          onClick={toggleMenu}
        >
          <img
            src={menu}
            alt="open menu"
            className={`hamburger ${isMenuOpen ? "hide" : ""}`}
          />
          <img
            src={close}
            alt="close menu"
            className={`close ${isMenuOpen ? "show" : ""}`}
          />
        </button>
      </section>
    </header>
  );
}

export default Header;
