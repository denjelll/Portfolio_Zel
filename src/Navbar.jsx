import React, { useEffect } from "react";

function Navbar({ isSticky, menuActive, setMenuActive, activeSection }) {
  useEffect(() => {
    if (menuActive) {
      // Get current scroll position before locking the body
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.top = `-${scrollY}px`;

      // Return a cleanup function that will run when menuActive becomes false
      return () => {
        document.body.style.position = "";
        document.body.style.left = "";
        document.body.style.right = "";
        document.body.style.top = "";
        window.scrollTo(0, scrollY);
      };
    }
  }, [menuActive]);

  return (
    <nav className={`navbar ${isSticky || menuActive ? "sticky" : ""} ${menuActive ? "menu-open" : ""}`}>
      <div className="max-width">
        <div className="logo">
          <a href="#home">
            Portfo<span>lio.</span>
          </a>
        </div>
        <ul className={`menu ${menuActive ? "active" : ""}`}>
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
        <div
          className="menu-btn"
          onClick={() => setMenuActive(!menuActive)}
          role="button"
          aria-label="Toggle menu"
        >
          <i key={menuActive ? "times" : "bars"} className={`fas ${menuActive ? "fa-times" : "fa-bars"}`}></i>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
