import React from "react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-content">
        <div className="footer-socials">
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
        <span>
          Created By <a href="#home">Zel</a> |{" "}
          <span className="far fa-copyright"></span> {currentYear} All rights
          reserved.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
