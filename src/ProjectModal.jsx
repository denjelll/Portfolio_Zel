import React, { useEffect } from "react";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden"; /* Kunci scroll untuk iPad/iOS */
    return () => {
      document.body.style.overflow = "auto";
      document.documentElement.style.overflow = "auto";
    };
  }, []);

  if (!project) return null;

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="project-modal-overlay" onClick={onClose}>
      <div className="project-modal-content" onClick={handleContentClick}>
        <button className="project-modal-close" onClick={onClose}>
          &times;
        </button>
        <div className="project-modal-body">
          <div className="modal-column-left">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="project-modal-image"
            />
          </div>
          <div className="modal-column-right">
            <h2>{project.title}</h2>
            <div className="project-modal-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
            <div className="project-modal-desc">
              <p>{project.description}</p>
              {project.features && project.features.length > 0 && (
                <>
                  <h3>Key Features & Contributions:</h3>
                  <ul>
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
            <div className="project-modal-links">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-button"
                >
                  <i className="fab fa-github"></i> GitHub Repo
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
