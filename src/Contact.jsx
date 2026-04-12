import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error(
        "EmailJS configuration missing. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY.",
      );
      setSubmitStatus("error");
      return;
    }

    setIsSubmitting(true);

    emailjs
      .sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(() => {
        setSubmitStatus("success");
        formRef.current.reset();
        setTimeout(() => setSubmitStatus(null), 5000);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        setSubmitStatus("error");
        setTimeout(() => setSubmitStatus(null), 5000);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section className="contact" id="contact">
      <div className="max-width">
        <h2 className="title">Contact Me</h2>
        <div className="contact-content">
          <div className="column left">
            <div className="text">Get in Touch</div>
            <p>
              Whether you need a scalable web application, a custom ERP module,
              or a robust mobile app, I'm ready to bring your vision to life.
              Let's connect and build something extraordinary!
            </p>
            <div className="icons">
              <div className="row">
                <i className="fas fa-user"></i>
                <div className="info">
                  <div className="head">Name</div>
                  <div className="sub-title">Denzel</div>
                </div>
              </div>
              <div className="row">
                <i className="fas fa-envelope"></i>
                <div className="info">
                  <div className="head">Email</div>
                  <a
                    href="mailto:lumenondenzel@gmail.com"
                    className="sub-title contact-link"
                  >
                    lumenondenzel@gmail.com
                  </a>
                </div>
              </div>
              <div className="row">
                <i className="fas fa-map-marker-alt"></i>
                <div className="info">
                  <div className="head">Location</div>
                  <div className="sub-title">Tangerang, Indonesia</div>{" "}
                </div>
              </div>
            </div>
          </div>
          <div className="column right">
            <div className="text">Message me</div>
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="fields">
                <div className="field name">
                  <input
                    type="text"
                    name="user_name"
                    placeholder="Name"
                    aria-label="Name"
                    required
                  />
                </div>
                <div className="field email">
                  <input
                    type="email"
                    name="user_email"
                    placeholder="Email"
                    aria-label="Email"
                    required
                  />
                </div>
              </div>
              <div className="field">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  aria-label="Subject"
                  required
                />
              </div>
              <div className="field textarea">
                <textarea
                  cols="30"
                  rows="10"
                  name="message"
                  placeholder="Message.."
                  aria-label="Message"
                  required
                ></textarea>
              </div>
              <div className="button-area">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    opacity: isSubmitting ? 0.7 : 1,
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                  }}
                >
                  {isSubmitting ? "Sending..." : "Send message"}
                </button>
              </div>

              {submitStatus === "success" && (
                <div
                  className="submit-status success"
                  role="status"
                  aria-live="polite"
                >
                  <i className="fas fa-check-circle"></i> Message sent
                  successfully! I'll reply ASAP.
                </div>
              )}
              {submitStatus === "error" && (
                <div
                  className="submit-status error"
                  role="status"
                  aria-live="polite"
                >
                  <i className="fas fa-exclamation-circle"></i> Failed to send
                  message. Please try again.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
