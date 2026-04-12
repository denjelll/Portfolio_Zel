import React, { useState, useEffect } from "react";
import "./style.css";
import Navbar from "./Navbar.jsx";
import Hero from "./Hero.jsx";
import About from "./About.jsx";
import Services from "./Services.jsx";
import Skills from "./Skills.jsx";
import Experience from "./Experience.jsx";
import Projects from "./Projects.jsx";
import Contact from "./Contact.jsx";
import Footer from "./Footer.jsx";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

function App() {
  const [isSticky, setIsSticky] = useState(false);
  const [showScrollUp, setShowScrollUp] = useState(false);
  const [menuActive, setMenuActive] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      // Pause scroll spy when body is locked (Mobile Menu or Modal open)
      if (document.body.style.position === "fixed") return;

      setIsSticky(window.scrollY > 20);
      setShowScrollUp(window.scrollY > 500);

      // Scroll Spy Logic (Optimized for Performance)
      const sectionIds = [
        "home",
        "about",
        "services",
        "skills",
        "experience",
        "projects",
        "contact",
      ];
      let current = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 150) {
          current = id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 50
      ) {
        current = "contact";
      }

      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div
        className={`scroll-up-btn ${showScrollUp && !menuActive ? "show" : ""}`}
        onClick={scrollToTop}
        role="button"
        aria-label="Scroll to top"
      >
        <i className="fas fa-angle-up"></i>
      </div>

      <Navbar
        isSticky={isSticky}
        menuActive={menuActive}
        setMenuActive={setMenuActive}
        activeSection={activeSection}
      />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default App;
