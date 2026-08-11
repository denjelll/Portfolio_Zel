import React from "react";

import xapiensLogo from "./assets/images/xapiens.png";
import umnLogo from "./assets/images/umn1.png";
import freelanceLogo from "./assets/images/freelance.png";

const experienceData = [
  {
    id: 1,
    year: "Feb 2026 - Aug 2026",
    role: "Odoo Technical Intern",
    company: "PT Xapiens Teknologi Indonesia",
    description:
      "Developing and optimizing custom Odoo ERP modules using Python, XML, and PostgreSQL. Bridging complex business requirements into efficient, scalable technical solutions.",
    icon: "fas fa-briefcase",
    imageUrl: xapiensLogo,
    url: "https://xapiens.id/",
  },
  {
    id: 2,
    year: "Sep 2023 - Present",
    role: "Informatics Student",
    company: "Universitas Multimedia Nusantara",
    description:
      "Pursuing a comprehensive degree in Informatics (Expected Graduation: 2027). Actively expanding knowledge in Data Structures, Algorithms, Software Engineering, and AI, while maintaining a strong GPA.",
    icon: "fas fa-graduation-cap",
    imageUrl: umnLogo,
    url: "https://www.umn.ac.id/",
  },
  {
    id: 3,
    year: "2023 - 2025",
    role: "Freelance Software Developer",
    company: "Self-Employed",
    description:
      "Designed and developed full-stack applications for local businesses and community programs, including a coffee shop ordering system and an ecotourism platform.",
    icon: "fas fa-laptop-code",
    imageUrl: freelanceLogo,
  },
];

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="max-width">
        <h2 className="title">My Experience</h2>
        <div className="experience-content">
          <div className="timeline">
            {experienceData.map((item) => (
              <div className="timeline-item" key={item.id}>
                <div className="timeline-dot">
                  <i className={item.icon}></i>
                </div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <div className="timeline-header-text">
                      <div
                        className={`timeline-date ${item.year.includes("Present") ? "active-date" : ""}`}
                      >
                        {item.year}
                      </div>
                      <h3>{item.role}</h3>
                      <h4>{item.company}</h4>
                    </div>
                    {item.imageUrl &&
                      (item.url ? (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="experience-logo-link"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.company}
                            className="experience-logo"
                            loading="lazy"
                          />
                        </a>
                      ) : (
                        <img
                          src={item.imageUrl}
                          alt={item.company}
                          className="experience-logo"
                          loading="lazy"
                        />
                      ))}
                  </div>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
