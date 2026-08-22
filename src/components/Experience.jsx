import React from "react";
import experiences from "../data/experience";
import PulseDivider from "./PulseDivider";

const Experience = () => {
  return (
    <section id="experience" className="section section-gray py-20">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center mb-14">
          <p className="section-eyebrow">Career Path</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <PulseDivider />
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            My professional experience combines biomedical engineering,
            technical support, website development, and full-stack software
            solutions across healthcare, business, and organizational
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
              <div className="absolute -left-[9px] top-2 w-4 h-4 bg-[#2dd4bf] rounded-full"></div>

              {/* Timeline Content */}
              <div className="timeline-content bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition duration-300">
                {/* Date */}
                <div className="timeline-date text-sm text-[#0f766e] font-semibold mb-2">
                  {exp.period}
                </div>

                {/* Role */}
                <h3 className="text-xl font-bold text-gray-800 mb-1">
                  {exp.title}
                </h3>

                {/* Company */}
                <p className="text-gray-500 italic mb-4">{exp.company}</p>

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