import React, { useState } from "react";
import { contactAPI } from "../services/api";
import PulseDivider from "./PulseDivider";

const EMAIL = "charlesotienoomondi@gmail.com";
const ACCENT = "#2dd4bf";
const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | fallback | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim() || !EMAIL_PATTERN.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Message should be at least 10 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const openMailFallback = () => {
    const subject = encodeURIComponent(form.subject || "Portfolio inquiry");
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    try {
      await contactAPI.submit(form);
      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      // No backend deployed / unreachable — fall back to the user's
      // email client so the message is never lost.
      setStatus("fallback");
      openMailFallback();
    }
  };

  return (
    <>
      {/* Teal accent blend, scoped to the Contact section */}
      <style>{`
        #contact .contact-icon {
          background: rgba(45, 212, 191, 0.12) !important;
        }
        #contact .contact-item a {
          color: #0f766e;
          transition: color 0.2s ease;
        }
        #contact .contact-item a:hover {
          color: ${ACCENT};
        }
        #contact .form-field input,
        #contact .form-field textarea {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        #contact .form-field input:focus,
        #contact .form-field textarea:focus {
          outline: none;
          border-color: ${ACCENT} !important;
          box-shadow: 0 0 0 3px rgba(45, 212, 191, 0.18);
        }
        #contact button[type="submit"] {
          background: ${ACCENT} !important;
          border-color: ${ACCENT} !important;
          color: #053b36 !important;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        #contact button[type="submit"]:hover:not(:disabled) {
          background: #14b8a6 !important;
          transform: translateY(-1px);
        }
        #contact button[type="submit"]:disabled {
          background: #99e6da !important;
        }
        #contact .form-status-success {
          color: #0f766e;
        }
        #contact .form-status-info {
          color: #0f766e;
        }
      `}</style>

      <section id="contact" className="section section-light">
        <div className="container">
          <div className="section-header">
            <p className="section-eyebrow">Let's Talk</p>
            <h2>Get In Touch</h2>
            <PulseDivider />
            <p className="section-description">
              Have a project in mind? Let's work together to bring your ideas
              to life.
            </p>
          </div>

          <div className="contact-container">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <h3>Email</h3>
                  <p>
                    <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📱</div>
                <div>
                  <h3>Phone</h3>
                  <p>
                    <a href="tel:+254743971067">+254 743 971 067</a>
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h3>Location</h3>
                  <p>Nairobi, Kenya</p>
                </div>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <span className="form-error" id="name-error">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <span className="form-error" id="email-error">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-field">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <span className="form-error" id="message-error">
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: "100%" }}
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
              </button>

              {status === "success" && (
                <p className="form-status form-status-success" role="status">
                  Thank you! Your message has been received — I'll get back to
                  you soon.
                </p>
              )}
              {status === "fallback" && (
                <p className="form-status form-status-info" role="status">
                  Opening your email client to send this message directly to{" "}
                  {EMAIL}.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;