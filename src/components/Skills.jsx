import { useEffect, useRef, useState } from "react";
import { skillsData, techStack } from "../data/skills";

const ACCENT = "#2dd4bf";

function SkillBar({ name, level, color, animate }) {
  return (
    <div style={{ marginBottom: "0.9rem" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "5px",
        }}
      >
        <span
          style={{ fontSize: "13px", color: "#555", fontWeight: 400 }}
        >
          {name}
        </span>
        <span
          style={{
            fontSize: "11px",
            color: "#999",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {level}%
        </span>
      </div>
      <div
        style={{
          height: "3px",
          backgroundColor: "#EBEBEB",
          borderRadius: "99px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            borderRadius: "99px",
            backgroundColor: color,
            width: animate ? `${level}%` : "0%",
            transition: "width 1s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </div>
    </div>
  );
}

function SkillCard({ group, animate }) {
  return (
    <div
      style={{
        backgroundColor: "#fff",
        border: "0.5px solid #E5E5E5",
        borderRadius: "16px",
        padding: "1.5rem",
        transition: "border-color 0.2s, box-shadow 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = ACCENT;
        e.currentTarget.style.boxShadow = "0 2px 16px rgba(45, 212, 191, 0.18)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#E5E5E5";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Card Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "1.25rem",
        }}
      >
        <div
          style={{
            width: "34px",
            height: "34px",
            borderRadius: "9px",
            backgroundColor: group.bg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "16px",
            flexShrink: 0,
          }}
        >
          {group.icon}
        </div>
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            fontWeight: 500,
            color: "#1A1A1A",
            letterSpacing: "0.01em",
          }}
        >
          {group.category}
        </p>
      </div>

      {/* Skill Bars */}
      <div>
        {group.skills.map((skill, idx) => (
          <SkillBar
            key={idx}
            name={skill.name}
            level={skill.level}
            color={group.color}
            animate={animate}
          />
        ))}
      </div>
    </div>
  );
}

const Skills = () => {
  const [animate, setAnimate] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimate(true), 100);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Google Font import */}
      <style>{`
        .skills-section * {
          box-sizing: border-box;
        }

        .skills-section {
          font-family: 'DM Sans', system-ui, sans-serif;
          background-color: #F8F7F4;
          padding: 5rem 1.5rem;
        }

        .tag-pill {
          font-size: 12px;
          padding: 5px 14px;
          border-radius: 99px;
          border: 0.5px solid #E0E0E0;
          color: #666;
          background: #fff;
          cursor: default;
          transition: border-color 0.2s, color 0.2s;
          font-family: 'DM Sans', system-ui, sans-serif;
        }

        .tag-pill:hover {
          border-color: #2dd4bf;
          color: #14b8a6;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .fade-up {
          animation: fadeUp 0.6s ease both;
        }
      `}</style>

      <section
        id="skills"
        className="skills-section"
        ref={sectionRef}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "0 auto",
          }}
        >
          {/* Header */}
          <div
            className="fade-up"
            style={{ marginBottom: "2.75rem" }}
          >
            <p
              style={{
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#999",
                margin: "0 0 0.5rem",
              }}
            >
              Capabilities
            </p>
            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: "clamp(32px, 5vw, 44px)",
                fontWeight: 400,
                color: "#1A1A1A",
                margin: "0 0 0.75rem",
                lineHeight: 1.15,
              }}
            >
              Skills &amp;{" "}
              <em style={{ color: "#2dd4bf", fontStyle: "italic" }}>
                Expertise
              </em>
            </h2>
            <p
              style={{
                fontSize: "15px",
                color: "#777",
                maxWidth: "520px",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              A combination of full-stack development and biomedical engineering
              expertise, enabling impactful digital and healthcare systems.
            </p>
          </div>

          {/* Skills Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
              gap: "1rem",
              marginBottom: "2.5rem",
            }}
          >
            {skillsData.map((group, i) => (
              <div
                key={i}
                className="fade-up"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <SkillCard group={group} animate={animate} />
              </div>
            ))}
          </div>

          {/* Tech Stack */}
          <div
            className="fade-up"
            style={{
              borderTop: "0.5px solid #E5E5E5",
              paddingTop: "2rem",
              animationDelay: "0.36s",
            }}
          >
            <p
              style={{
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#999",
                marginBottom: "0.9rem",
                margin: "0 0 0.9rem",
              }}
            >
              Tech stack
            </p>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "7px",
              }}
            >
              {techStack.map((tech, i) => (
                <span key={i} className="tag-pill">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Skills;