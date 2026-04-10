import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import { Pagination, Autoplay } from "swiper/modules";
import ProjectModal from "./ProjectModal.jsx";

import mangroveImg from "./assets/images/mangrove.png";
import koffnesImg from "./assets/images/koffnes.png";

const projectsData = [
  {
    id: 1,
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
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section className="projects" id="projects">
        <div className="max-width">
          <h2 className="title">My projects</h2>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={40}
            slidesPerView={1}
            loop={true}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1000: { slidesPerView: 2 },
            }}
            className="carousel"
          >
            {projectsData.map((project) => (
              <SwiperSlide
                key={project.id}
                onClick={() => setSelectedProject(project)}
              >
                <div className="card project-card">
                  <div className="img-container">
                    <img src={project.imageUrl} alt={project.title} />
                    <div className="card-overlay">
                      <div className="overlay-text">
                        <i className="fas fa-eye"></i> View Project
                      </div>
                    </div>
                  </div>
                  <div className="box">
                    <div className="text">{project.title}</div>
                    <p>{project.shortDescription}</p>
                    <div className="project-tags">
                      {project.tags.slice(0, 3).map((tag) => (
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
        </div>
      </section>
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}

export default Projects;
