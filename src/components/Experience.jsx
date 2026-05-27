import React from "react";

const Experience = () => {
  const experiences = [
    {
      title: "Biomedical & Technical Support Executive",
      company: "Baylem Ltd",
      period: "2025 - Present",
      description: `
        Provide biomedical engineering and technical support services for healthcare and laboratory equipment, ensuring optimal system performance, maintenance, troubleshooting, and operational reliability.

        Support technical workflows through equipment coordination, technical documentation, client support, and systems management while working closely with healthcare institutions and organizational teams.
      `,
    },

    {
      title: "Biomedical Engineer & Technical Support",
      company: "HOSPAC Medical Solutions LTD.",
      period: "2021 - 2024",
      description: `
        Managed maintenance, troubleshooting, and technical support for biomedical and laboratory equipment across healthcare facilities.

        Contributed to healthcare technology and workflow improvement initiatives while supporting equipment management processes, operational efficiency, and technical documentation.
      `,
    },

    {
      title: "Support Technician",
      company: "Kenyatta University",
      period: "2024 - 2025",
      description: `
        Delivered technical support and systems assistance within healthcare and institutional environments.

        Assisted in maintaining operational efficiency of healthcare-related systems while supporting troubleshooting, workflow improvements, and digital system reliability.
      `,
    },

    {
      title: "Freelance Website Developer & Digital Solutions Consultant",
      company: "Self-Employed",
      period: "2025 - Present",
      description: `
        Design and develop modern, responsive, and user-focused websites and digital platforms for businesses, healthcare institutions, NGOs, and organizations.

        Deliver end-to-end website solutions including UI/UX design, responsive frontend development, CMS integration, SEO setup, website optimization, deployment, and performance improvements.

        Successfully developed corporate, healthcare, construction, and creative industry websites focused on strengthening digital visibility, organizational communication, and user engagement.
      `,
    },

    {
      title: "Full-Stack MERN Developer",
      company: "Independent Projects & Solutions",
      period: "2025 - Present",
      description: `
        Build scalable web applications and digital systems using React, Node.js, Express.js, and MongoDB.

        Develop solutions across healthcare, business, and organizational sectors with emphasis on usability, responsive design, system performance, and workflow optimization.
      `,
    },
  ];

  return (
    <section
      id="experience"
      className="section section-gray py-20"
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Experience
          </h2>

          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            My professional experience combines biomedical
            engineering, technical support, website
            development, and full-stack software solutions
            across healthcare, business, and organizational
            environments.
          </p>
        </div>

        {/* Timeline */}
        <div className="timeline relative max-w-5xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="timeline-item relative pl-10 pb-12 border-l border-gray-300"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-2 w-4 h-4 bg-blue-600 rounded-full"></div>

              {/* Timeline Content */}
              <div className="timeline-content bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition duration-300">
                {/* Date */}
                <div className="timeline-date text-sm text-blue-600 font-semibold mb-2">
                  {exp.period}
                </div>

                {/* Role */}
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  {exp.title}
                </h3>

                {/* Company */}
                <p className="text-gray-500 italic mb-4">
                  {exp.company}
                </p>

                {/* Description */}
                <p className="text-gray-600 whitespace-pre-line leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;