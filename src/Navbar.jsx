import React, { useEffect } from "react";

function Navbar({ isSticky, menuActive, setMenuActive }) {
  useEffect(() => {
    if (menuActive) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
      document.documentElement.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
      document.documentElement.style.overflow = "auto";
    };
  }, [menuActive]);

  return (
    <nav className={`navbar ${isSticky ? "sticky" : ""}`}>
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
              className="menu-btn"
              onClick={() => setMenuActive(false)}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="menu-btn"
              onClick={() => setMenuActive(false)}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="menu-btn"
              onClick={() => setMenuActive(false)}
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#skills"
              className="menu-btn"
              onClick={() => setMenuActive(false)}
            >
              Skills
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="menu-btn"
              onClick={() => setMenuActive(false)}
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className="menu-btn"
              onClick={() => setMenuActive(false)}
            >
              Contact
            </a>
          </li>
        </ul>
        <div className="menu-btn" onClick={() => setMenuActive(!menuActive)}>
          <i className={`fas ${menuActive ? "fa-times" : "fa-bars"}`}></i>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
