import React, { useEffect, useRef } from "react";

function Hero() {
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
    <section className="home" id="home">
      <div className="max-width">
        <div className="home-content">
          <div className="text-1">Hello, my name is</div>
          <div className="text-2">Benediktus Denzel</div>
          <div className="text-3">
            And I'm a <span className="typing" ref={typingRef}></span>
          </div>

          <div className="social-icons">
            <a
              href="https://github.com/denjelll"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/denzel-lumenon-b0056a28a/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              href="https://www.instagram.com/denzellumenon/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a>
          </div>

          <a href="#contact">Hire me</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
