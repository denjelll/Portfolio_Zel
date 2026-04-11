import React, { useState, useCallback } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Pagination, Autoplay } from "swiper/modules";
import ProjectModal from "./ProjectModal.jsx";

import mangroveImg from "./assets/images/mangrove.png";
import koffnesImg from "./assets/images/koffnes.png";
import dreamoreImg from "./assets/images/dreamore.png";
import fintelisImg from "./assets/images/fintelis.png";
import asylumImg from "./assets/images/asylum.png";
import odooImg from "./assets/images/odoo.png";

const projectsData = [
  {
    id: 1,
    category: "WEB APP",
    title: "Lembur Mangrove Patikang",
    shortDescription:
      "A dynamic and responsive ecotourism website for mangrove conservation.",
    description:
      "Developed a dynamic and responsive website for Lembur Mangrove Patikang, a local community-based ecotourism and mangrove conservation initiative, as part of a university community service program. This project empowered the local community by enhancing their digital presence and enabling online engagement with wider audiences.",
    features: [
      "Implemented product and tour booking system.",
      "Created a news/article section to share community updates and conservation efforts.",
      "Designed intuitive UI/UX layout to improve accessibility and engagement.",
      "Built with Laravel, HTML/CSS, and Bootstrap, integrating backend and frontend smoothly.",
      "Collaborated with local stakeholders to tailor the site to their needs and goals.",
    ],
    imageUrl: mangroveImg,
    tags: ["Laravel", "PHP", "Bootstrap", "HTML/CSS"],
    repoUrl: "https://github.com/denjelll/GrovePatikang",
  },
  {
    id: 2,
    category: "WEB APP",
    title: "Koffnes Ordering System",
    shortDescription:
      "A web-based menu ordering system for a coffee shop with a reliable backend architecture.",
    description:
      "Developed and optimized a web-based ordering system for a local coffee shop as part of a final exam project. Focused on building a reliable backend architecture using Laravel and MySQL to support smooth ordering workflows and data management.",
    features: [
      "Designed and implemented the backend logic for menu management, order processing, and user authentication.",
      "Developed secure RESTful endpoints to handle CRUD operations efficiently.",
      "Integrated MySQL database with structured relationships and optimized queries.",
      "Implemented validation, session handling, and middleware for a more secure and stable system.",
      "Collaborated on frontend integration to ensure seamless communication between UI and backend.",
    ],
    imageUrl: koffnesImg,
    tags: ["Laravel", "PHP", "MySQL", "JavaScript", "Tailwind"],
    repoUrl: "https://github.com/denjelll/koffnes",
  },
  {
    id: 3,
    category: "UI/UX DESIGN",
    title: "Dreamore",
    shortDescription:
      "A thoughtfully designed mobile application UI/UX for recording and tracking daily dreams.",
    description:
      "Created the complete UI/UX design for 'Dreamore', a mobile application dedicated to recording, tracking, and analyzing dreams. Focused on providing a calming, intuitive, and user-friendly experience suitable for nighttime and morning usage.",
    features: [
      "Designed end-to-end user flows, wireframes, and high-fidelity prototypes.",
      "Implemented a dark-mode first, calming color palette to reduce eye strain.",
      "Created an intuitive journaling interface for quick dream logging.",
      "Designed statistical dashboard views to track dream moods and patterns.",
    ],
    imageUrl: dreamoreImg,
    tags: ["Figma", "UI/UX", "Wireframing", "Prototyping"],
    repoUrl: null,
    figmaUrl:
      "https://www.figma.com/design/XE4btMwzWLFnHD4XHppo9U/HCI-Dream-Catcher?m=auto&t=CjUUXq0TmX2bptQr-1",
  },
  {
    id: 4,
    category: "MOBILE APP",
    title: "Fintelis",
    shortDescription:
      "A financial tracking app with a credit probability calculator built in Android Studio.",
    description:
      "Developed 'Fintelis', a native Android application designed to help users track their personal finances and calculate the probability of credit loan approvals based on their financial data.",
    features: [
      "Built a native Android interface using Kotlin and XML in Android Studio.",
      "Implemented local data storage for personal finance tracking (income & expenses).",
      "Developed an algorithm to calculate credit approval probability based on user inputs.",
      "Designed a responsive and clean mobile UI for seamless user interaction.",
    ],
    imageUrl: fintelisImg,
    tags: ["Kotlin", "XML", "Android Studio", "Mobile Dev"],
    isTransparentImage: true,
    repoUrl: "https://github.com/marvelkn/Fintelis",
  },
  {
    id: 5,
    category: "GAME DEV",
    title: "Whispers of the Asylum",
    shortDescription:
      "A spine-chilling 3D horror game developed using the Unity Engine.",
    description:
      "Designed and developed 'Whispers of the Asylum', a 3D horror game utilizing the Unity Engine. This project involved complex state management, lighting, and physics to create an immersive and terrifying player experience.",
    features: [
      "Programmed core game mechanics, player movement, and interactions using C#.",
      "Implemented enemy AI and pathfinding for suspenseful gameplay.",
      "Designed atmospheric lighting, audio cues, and particle effects to build tension.",
      "Managed game states, level transitions, and UI menus.",
    ],
    imageUrl: asylumImg,
    tags: ["Unity", "C#", "Game Design", "3D Modeling"],
    repoUrl: null,
    itchUrl: "https://volts2.itch.io/whispers-of-the-asylum",
  },
  {
    id: 6,
    category: "ENTERPRISE ERP",
    title: "Custom ERP Modules (Odoo)",
    shortDescription:
      "Developing and optimizing custom Odoo ERP modules for business workflow automation.",
    description:
      "Currently working as an Odoo Technical Intern. I develop and maintain custom ERP modules using Python, XML, and PostgreSQL. Due to Non-Disclosure Agreements (NDA), the source code and specific business logic are strictly confidential. However, my daily responsibilities revolve around bridging complex business requirements into efficient technical solutions.",
    features: [
      "Customizing Odoo ORM models, automated actions, and business logic.",
      "Designing and implementing custom UI/UX views (XML) to improve dashboard usability.",
      "Optimizing PostgreSQL database queries for faster data processing.",
      "Collaborating with functional consultants to translate client needs into code.",
    ],
    imageUrl: odooImg,
    tags: ["Python", "Odoo", "PostgreSQL", "XML"],
    isTransparentImage: true,
    repoUrl: null,
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <>
      <section className="projects" id="projects">
        <div className="max-width">
          <h2 className="title">My Projects</h2>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={40}
            slidesPerView={1}
            loop={true}
            speed={800}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2, spaceBetween: 30 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
            }}
            className="carousel"
          >
            {projectsData.map((project) => (
              <SwiperSlide
                key={project.id}
                onClick={() => setSelectedProject(project)}
              >
                <div className="card project-card">
                  <div
                    className={`img-container ${project.isTransparentImage ? "transparent-bg" : ""}`}
                  >
                    <span className="project-category-badge">
                      {project.category}
                    </span>
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      loading="lazy"
                    />
                    <div className="card-overlay">
                      <div className="overlay-text">
                        <i className="fas fa-eye"></i> View Project
                      </div>
                    </div>
                  </div>
                  <div className="box">
                    <div className="text">{project.title}</div>
                    <ul className="project-card-features">
                      {project.features.slice(0, 2).map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <a
              href="https://github.com/denjelll"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-button"
            >
              <i className="fab fa-github" style={{ marginRight: "8px" }}></i>{" "}
              Explore More on GitHub
            </a>
          </div>
        </div>
      </section>
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={handleCloseModal} />
      )}
    </>
  );
}

export default Projects;
