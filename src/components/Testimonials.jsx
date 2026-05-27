import React from "react";

const Testimonials = () => {
  const testimonials = [
    

    {
      title: "Fredrick M.",
      role: "CEO",
      company: "Joftech Power Solutions Ltd",
      content:
        "The corporate website delivered a strong online presence for our engineering and power solutions services. It improved client engagement, service visibility, and overall brand credibility.",
      tech: ["React", "SEO", "Responsive Design", "UI/UX"],
    },

    {
      title: "Sharon O.",
      role: "Managing Director",
      company: "Medinine Surgical Supplies Ltd",
      content:
        "The platform significantly improved how we showcase and manage our medical supplies online. It enhanced customer interaction, product visibility, and streamlined inquiries from healthcare facilities.",
      tech: ["React", "Node.js", "E-commerce UI", "Healthcare Systems"],
    },

    
    {
      title: "David O.",
      role: "Project Management Lead",
      company: "Davaldo Construction Co.",
      content:
        "The website improved our online visibility and helped us professionally showcase projects, services, and company profile. It enhanced client engagement and business credibility.",
      tech: ["React", "UI/UX", "SEO", "Responsive Design"],
    }
  ];

  return (
    <section id="testimonials" className="section section-gray">
      <div className="container">

        {/* Header */}
        <div className="section-header text-center">
          <h2>Project Impact & Feedback</h2>

          <p className="section-description">
            Feedback and impact outcomes from clients and organizations across
            healthcare, NGOs, engineering, agriculture, and construction sectors.
          </p>
        </div>

        {/* Grid */}
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div key={index} className="testimonial-card">

              <h3>{item.title}</h3>

              <p className="testimonial-text">
                "{item.content}"
              </p>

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