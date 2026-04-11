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
              <div className="text">Backend & ERP Solutions</div>
              <p>
                Creating secure RESTful APIs, optimizing databases, and
                developing custom ERP modules (Odoo) to automate business
                workflows.
              </p>
            </div>
          </div>
          <div className="card">
            <div className="box">
              <i className="fas fa-mobile-alt"></i>
              <div className="text">Mobile App & UI/UX</div>
              <p>
                Designing intuitive user experiences (Figma) and developing
                robust native mobile applications (Android/Kotlin).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
