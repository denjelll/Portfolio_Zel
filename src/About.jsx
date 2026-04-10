import React, { useEffect, useRef } from "react";
import profilePic from "./assets/photo.jpg";

function About() {
  const typingRef = useRef(null);

  useEffect(() => {
    const typedOptions = {
      strings: [
        "Fullstack Web Developer",
        "Software Engineer",
        "Tech and ERP Enthusiast",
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
        <h2 className="title">About me</h2>
        <div className="about-content">
          <div className="column left">
            <img src={profilePic} alt="Profile" className="profile-pic" />
          </div>
          <div className="column right">
            <div className="text">
              I'm Denzel and I'm a{" "}
              <span className="typing-2" ref={typingRef}></span>
            </div>
            <p>
              Informatics student deeply passionate about building scalable,
              high-performance digital solutions. My expertise lies in bridging
              the gap between complex backend logic and seamless frontend
              integration, driven by a strong interest in Fullstack Web
              Development and ERP systems.
              <br />
              <br />
              With a solid technical foundation in Python and PHP (Laravel), I
              have a proven track record of developing functional
              applications—from credit analysis tools to automated enterprise
              modules. I thrive on turning intricate business requirements into
              efficient, clean-coded software that solves real-world challenges.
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
                <span className="stat-number">5+</span>
                <span className="stat-text">
                  Projects
                  <br />
                  Completed
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-text">
                  Tech
                  <br />
                  Technologies
                </span>
              </div>
            </div>
            <a href="/CV.pdf" download="Denzel_CV.pdf" className="cta-button">
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
