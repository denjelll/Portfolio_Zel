import React, { useEffect } from "react";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const scrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.position = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      window.scrollTo(0, scrollY);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!project) return null;

  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  return (
    <div className="project-modal-overlay" onClick={onClose}>
      <div className="project-modal-content" onClick={handleContentClick}>
        <button
          className="project-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <i className="fas fa-times"></i>
        </button>
        <div className="project-modal-body">
          <div className="modal-column-left">
            <img
              src={project.imageUrl}
              alt={project.title}
              className={`project-modal-image ${project.isTransparentImage ? "transparent-bg" : ""}`}
            />
          </div>
          <div className="modal-column-right">
            <span className="modal-category">{project.category}</span>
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
              {project.figmaUrl && (
                <a
                  href={project.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-button"
                >
                  <i className="fab fa-figma"></i> View Figma
                </a>
              )}
              {project.itchUrl && (
                <a
                  href={project.itchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modal-button"
                >
                  <i className="fab fa-itch-io"></i> Play on Itch.io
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
