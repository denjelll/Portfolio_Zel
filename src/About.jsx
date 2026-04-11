import React, { useEffect, useRef } from "react";
import profilePic from "./assets/photo.jpg";

function About() {
  const typingRef = useRef(null);

  useEffect(() => {
    if (!window.Typed) return;

    const typedOptions = {
      strings: [
        "Fullstack Web Developer",
        "Software Engineer",
        "ERP Solutions Developer",
      ],
      typeSpeed: 80,
      backSpeed: 50,
      loop: true,
      showCursor: true,
    };
    const typed = new window.Typed(typingRef.current, typedOptions);

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section className="about" id="about">
      <div className="max-width">
        <h2 className="title">About Me</h2>
        <div className="about-content">
          <div className="column left">
            <img
              src={profilePic}
              alt="Profile"
              className="profile-pic"
              loading="lazy"
            />
          </div>
          <div className="column right">
            <div className="text">
              <span>I'm Denzel and I'm a </span>
              <span
                className="typing-wrapper"
                style={{ display: "inline-block" }}
              >
                <span className="typing-2" ref={typingRef}></span>
              </span>
            </div>
            <p>
              Informatics student deeply passionate about building scalable,
              high-performance digital solutions. My expertise lies in bridging
              the gap between complex backend logic and seamless frontend
              integration, driven by a strong interest in Fullstack Web
              Development and ERP systems.
              <br />
              <br />
              With a versatile technical foundation spanning Python, PHP
              (Laravel), and Mobile Development (Kotlin), I have a proven track
              record of developing impactful applications—from native mobile
              financial tools to automated enterprise ERP modules. Currently
              honing my skills as an Odoo Technical Intern, I thrive on turning
              intricate business requirements into efficient, clean-coded
              software that solves real-world challenges.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <span className="stat-number">2+</span>
                <span className="stat-text">
                  Years of
                  <br />
                  Experience
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-number">6+</span>
                <span className="stat-text">
                  Projects
                  <br />
                  Completed
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-text">
                  Technologies
                  <br />
                  Mastered
                </span>
              </div>
            </div>
            <a href="/CV.pdf" download="Denzel_CV.pdf" className="cta-button">
              <i className="fas fa-download" style={{ marginRight: "8px" }}></i>{" "}
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
