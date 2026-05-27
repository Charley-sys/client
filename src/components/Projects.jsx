import React from "react";

const Projects = () => {
  const projects = [
    {
      title: "Joftech Power Solutions Website",
      description:
        "Professional corporate website developed for an engineering and power solutions company, focused on responsive design, service presentation, business visibility, and user engagement.",
      tech: [
        "React",
        "Responsive Design",
        "UI/UX",
        "SEO",
        "Modern Web Design",
      ],
      demo: "https://joftechpowersolutions.com/",
    },

    {
      title: "Davaldo Construction Company Website",
      description:
        "Modern construction company website designed to showcase services, completed projects, company profile, and strengthen the organization's online presence through a clean and professional interface.",
      tech: [
        "React",
        "Responsive Design",
        "Tailwind CSS",
        "UI/UX",
        "Business Website",
      ],
      demo: "https://davaldoconstructionco.netlify.app/",
    },

    {
      title: "Medinine Surgical Supplies Platform",
      description:
        "Healthcare and medical supplies website developed to showcase products, improve customer engagement, and provide a responsive digital experience for healthcare-related services.",
      tech: [
        "React",
        "Node.js",
        "Responsive Design",
        "Healthcare Technology",
        "SEO",
      ],
      demo: "https://mediniquesurgicalsupplies.co.ke/",
    },

    {
      title: "Axifam Studios Website",
      description:
        "Creative studio website built with a modern and visually engaging design approach to showcase media services, creative work, and strengthen digital brand identity.",
      tech: [
        "React",
        "Creative UI Design",
        "Responsive Design",
        "Modern Layouts",
        "Frontend Development",
      ],
      demo: "https://axifamstudios.netlify.app/",
    },

    {
      title: "SoilIQ Smart Agriculture Platform",
      description:
        "AI-driven agriculture platform developed to help farmers analyze soil data, receive crop recommendations, and improve agricultural decision-making through smart digital tools.",
      tech: [
        "React",
        "Node.js",
        "MongoDB",
        "AI Integration",
        "REST APIs",
      ],
      link: "https://github.com/Charley-sys/SoilIQ",
      demo: "https://soiliqui.vercel.app/",
    },

    {
      title: "Medical Equipment Management System",
      description:
        "Comprehensive digital system for tracking, monitoring, and managing hospital medical equipment, maintenance schedules, and operational workflows.",
      tech: [
        "React",
        "Node.js",
        "MongoDB",
        "Express.js",
        "REST APIs",
      ],
      link:
        "https://github.com/Charley-sys/Hospital_Equipments_Management_System_UI_Dashboard",
    },
  ];

  return (
    <section
      id="projects"
      className="section section-light"
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2>Selected Projects</h2>

          <p className="section-description">
            A selection of responsive websites,
            digital platforms, and full-stack systems
            developed for businesses, healthcare
            institutions, and organizations.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card"
            >
              {/* Project Content */}
              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                {/* Tech Stack */}
                <div className="project-tech">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="tech-tag"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="project-links">
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      View Code →
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-demo"
                    >
                      Live Website →
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;