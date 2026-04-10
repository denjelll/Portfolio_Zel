import React from "react";

function Services() {
  return (
    <section className="services" id="services">
      <div className="max-width">
        <h2 className="title">My Services</h2>
        <div className="serv-content">
          <div className="card">
            <div className="box">
              <i className="fas fa-laptop-code"></i>
              <div className="text">Full-Stack Development</div>
              <p>
                Building responsive, dynamic, and scalable web applications
                tailored to your business needs from frontend to backend.
              </p>
            </div>
          </div>
          <div className="card">
            <div className="box">
              <i className="fas fa-server"></i>
              <div className="text">Backend & API Design</div>
              <p>
                Creating secure, optimized, and robust RESTful APIs with
                efficient database management using modern frameworks.
              </p>
            </div>
          </div>
          <div className="card">
            <div className="box">
              <i className="fas fa-mobile-alt"></i>
              <div className="text">UI/UX Implementation</div>
              <p>
                Translating design mockups into pixel-perfect, interactive, and
                accessible user interfaces for better user experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
