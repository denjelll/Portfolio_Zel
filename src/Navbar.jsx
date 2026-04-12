import React, { useEffect } from "react";

function Navbar({ isSticky, menuActive, setMenuActive, activeSection }) {
  useEffect(() => {
    if (menuActive) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";

      return () => {
        document.body.style.position = "";
        document.body.style.left = "";
        document.body.style.right = "";
        document.body.style.top = "";
        document.body.style.width = "";
        document.body.style.overflow = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [menuActive]);

  const handleToggleMenu = () => {
    setMenuActive((prev) => !prev);
  };

  return (
    <nav
      className={`navbar ${isSticky || menuActive ? "sticky" : ""} ${menuActive ? "menu-open" : ""}`}
    >
      <div className="max-width">
        <div className="logo">
          <a href="#home">
            Portfo<span>lio.</span>
          </a>
        </div>
        <ul
          id="primary-navigation"
          className={`menu ${menuActive ? "active" : ""}`}
        >
          <li>
            <a
              href="#home"
              className={activeSection === "home" ? "active-link" : ""}
              onClick={() => setMenuActive(false)}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className={activeSection === "about" ? "active-link" : ""}
              onClick={() => setMenuActive(false)}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#services"
              className={activeSection === "services" ? "active-link" : ""}
              onClick={() => setMenuActive(false)}
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#skills"
              className={activeSection === "skills" ? "active-link" : ""}
              onClick={() => setMenuActive(false)}
            >
              Skills
            </a>
          </li>
          <li>
            <a
              href="#experience"
              className={activeSection === "experience" ? "active-link" : ""}
              onClick={() => setMenuActive(false)}
            >
              Experience
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className={activeSection === "projects" ? "active-link" : ""}
              onClick={() => setMenuActive(false)}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className={activeSection === "contact" ? "active-link" : ""}
              onClick={() => setMenuActive(false)}
            >
              Contact
            </a>
          </li>
        </ul>
        <button
          type="button"
          className="menu-btn"
          onClick={handleToggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuActive}
          aria-controls="primary-navigation"
        >
          <i className={`fas ${menuActive ? "fa-times" : "fa-bars"}`}></i>
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
