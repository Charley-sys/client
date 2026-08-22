import React from "react";
import testimonials from "../data/testimonials";
import PulseDivider from "./PulseDivider";

const Testimonials = () => {
  return (
    <section id="testimonials" className="section section-gray">
      <div className="container">
        {/* Header */}
        <div className="section-header text-center">
          <p className="section-eyebrow">Client Feedback</p>
          <h2>Project Impact &amp; Feedback</h2>
          <PulseDivider />
          <p className="section-description">
            Feedback and impact outcomes from clients and organizations
            across healthcare, NGOs, engineering, agriculture, and
            construction sectors.
          </p>
        </div>

        {/* Grid */}
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div key={index} className="testimonial-card">
              <h3>{item.title}</h3>

              <p className="testimonial-text">"{item.content}"</p>

              <div className="testimonial-meta">
                <p className="font-semibold">{item.role}</p>
                <p className="text-sm text-gray-500">{item.company}</p>
              </div>

              {/* Tech tags */}
              <div className="project-tech">
                {item.tech.map((tech, idx) => (
                  <span key={idx} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
