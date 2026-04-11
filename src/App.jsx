import React, { useState, useEffect } from "react";
import "./style.css";
import Navbar from "./Navbar.jsx";
import Hero from "./Hero.jsx";
import About from "./About.jsx";
import Services from "./Services.jsx";
import Skills from "./Skills.jsx";
import Projects from "./Projects.jsx";
import Contact from "./Contact.jsx";
import Footer from "./Footer.jsx";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";

function App() {
  const [isSticky, setIsSticky] = useState(false);
  const [showScrollUp, setShowScrollUp] = useState(false);
  const [menuActive, setMenuActive] = useState(false);

  useEffect(() => {
    // Event Listener untuk Scroll (Pengganti jQuery .scroll)
    const handleScroll = () => {
      setIsSticky(window.scrollY > 20);
      setShowScrollUp(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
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
      >
        <i className="fas fa-angle-up"></i>
      </div>

      <Navbar
        isSticky={isSticky}
        menuActive={menuActive}
        setMenuActive={setMenuActive}
      />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
      <Analytics />
      <SpeedInsights />
    </>
  );
}

export default App;
