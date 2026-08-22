import React, { useState } from "react";
import projects from "../data/projects";
import PulseDivider from "./PulseDivider";

const ACCENT = "#2DD4BF";

const initials = (title) =>
  title
    .split(" ")
    .filter((w) => w.length > 2 || /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const FILTERS = [
  { id: "all", label: "All" },
  { id: "startup", label: "Startups" },
  { id: "client", label: "Client Projects" },
  { id: "software", label: "Software" },
  { id: "case-study", label: "Case Studies" },
];

function Media({ project, className }) {
  return project.image ? (
    <img
      src={project.image}
      alt={`Screenshot of ${project.title}`}
      className={className}
      loading="lazy"
    />
  ) : (
    <div
      className={className}
      style={{
        background: `linear-gradient(135deg, ${project.accent}, #06111F)`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          color: "#fff",
          fontSize: "2.5rem",
          fontWeight: 700,
          opacity: 0.9,
        }}
      >
        {initials(project.title)}
      </span>
    </div>
  );
}

function ProjectLinks({ project, dark }) {
  const primaryColor = dark ? "#06111F" : "#fff";
  const ghostColor = dark ? "#fff" : project.accent;
  const ghostBorder = dark ? "rgba(255,255,255,0.25)" : project.accent;

  if (!project.demo && !project.link) {
    return (
      <span
        style={{
          fontSize: "0.85rem",
          color: dark ? "#94A3B8" : "#9ca3af",
          fontStyle: "italic",
        }}
      >
        Details coming soon
      </span>
    );
  }

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View live project: ${project.title}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "9px 18px",
            borderRadius: "8px",
            background: project.accent,
            color: primaryColor,
            fontWeight: 600,
            fontSize: "0.85rem",
            textDecoration: "none",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateX(2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateX(0)";
          }}
        >
          {project.category === "startup" ? "Live Demo" : "View Project"} →
        </a>
      )}
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View source code: ${project.title}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "9px 18px",
            borderRadius: "8px",
            border: `1px solid ${ghostBorder}`,
            color: ghostColor,
            fontWeight: 600,
            fontSize: "0.85rem",
            textDecoration: "none",
            transition: "background 0.2s ease",
          }}
        >
          GitHub ↗
        </a>
      )}
      {project.category === "startup" && !project.demo && !project.link && (
        <a
          href="#contact"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "9px 18px",
            borderRadius: "8px",
            border: `1px solid ${ghostBorder}`,
            color: ghostColor,
            fontWeight: 600,
            fontSize: "0.85rem",
            textDecoration: "none",
          }}
        >
          Get in Touch
        </a>
      )}
    </div>
  );
}

function TechPills({ tech, dark }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
      {tech.map((t, i) => (
        <span
          key={i}
          style={{
            fontSize: "0.72rem",
            fontFamily: "'JetBrains Mono', monospace",
            padding: "5px 11px",
            borderRadius: "999px",
            border: dark
              ? "1px solid rgba(148,163,184,0.25)"
              : "1px solid #e5e7eb",
            color: dark ? "#CBD5E1" : "#4b5563",
            background: dark ? "rgba(255,255,255,0.03)" : "#F7F8FA",
          }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function StatusDot({ status, dark }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "7px",
        fontSize: "0.8rem",
        fontWeight: 600,
        color: dark ? ACCENT : "#0f766e",
      }}
    >
      <span
        style={{
          width: "7px",
          height: "7px",
          borderRadius: "50%",
          background: dark ? ACCENT : "#0f766e",
          boxShadow: dark ? `0 0 8px ${ACCENT}` : "none",
        }}
      />
      {status}
    </span>
  );
}

/* ---------------- Featured startup card (large, dark) ---------------- */

function StartupCard({ project, reverse }) {
  return (
    <article
      className="startup-card"
      style={{
        position: "relative",
        borderRadius: "24px",
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.035), rgba(255,255,255,0.015))",
        border: "1px solid rgba(148, 163, 184, 0.12)",
        overflow: "hidden",
        transition:
          "border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = project.accent;
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow = `0 20px 60px -20px ${project.accent}55`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(148, 163, 184, 0.12)";
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        className="startup-card-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          alignItems: "stretch",
        }}
      >
        {/* Visual */}
        <div
          className="startup-card-visual"
          style={{
            position: "relative",
            order: reverse ? 2 : 1,
            minHeight: "260px",
            overflow: "hidden",
          }}
        >
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: "-20%",
              background: `radial-gradient(circle at 50% 50%, ${project.accent}33, transparent 70%)`,
              filter: "blur(30px)",
            }}
          />
          <Media project={project} className="startup-card-media" />
          <span
            style={{
              position: "absolute",
              top: "16px",
              left: "16px",
              background: "rgba(6,17,31,0.75)",
              color: project.accent,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.68rem",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "6px 12px",
              borderRadius: "999px",
              border: `1px solid ${project.accent}55`,
              backdropFilter: "blur(6px)",
            }}
          >
            {project.type}
          </span>
        </div>

        {/* Content */}
        <div
          style={{
            order: reverse ? 1 : 2,
            padding: "2.5rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.1rem",
            justifyContent: "center",
          }}
        >
          <StatusDot status={project.status} dark />

          <h3
            style={{
              margin: 0,
              fontSize: "1.85rem",
              fontWeight: 700,
              color: "#fff",
              letterSpacing: "-0.3px",
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              margin: 0,
              color: "#CBD5E1",
              lineHeight: 1.7,
              fontSize: "0.95rem",
            }}
          >
            {project.description}
          </p>

          <TechPills tech={project.tech} dark />

          <div style={{ marginTop: "0.5rem" }}>
            <ProjectLinks project={project} dark />
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 860px) {
          .startup-card-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .startup-card-visual {
            min-height: 100% !important;
          }
        }
        .startup-card-media {
          width: 100%;
          height: 100%;
          object-fit: cover;
          position: relative;
          z-index: 1;
          transition: transform 0.5s ease;
        }
        .startup-card:hover .startup-card-media {
          transform: scale(1.04);
        }
        @media (prefers-reduced-motion: reduce) {
          .startup-card, .startup-card-media {
            transition: none !important;
          }
          .startup-card:hover .startup-card-media {
            transform: none !important;
          }
        }
      `}</style>
    </article>
  );
}

/* ---------------- Standard project card (client / software / case-study) ---------------- */

function ProjectCard({ project }) {
  return (
    <article
      className="std-card"
      style={{
        background: "#fff",
        border: "1px solid #EBEBEB",
        borderRadius: "18px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition:
          "border-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = ACCENT;
        e.currentTarget.style.boxShadow = "0 10px 30px rgba(45,212,191,0.16)";
        e.currentTarget.style.transform = "translateY(-3px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#EBEBEB";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      <div style={{ position: "relative", height: "180px" }}>
        <Media project={project} className="std-card-media" />
        <span
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            background: "rgba(6,17,31,0.75)",
            color: "#fff",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.65rem",
            fontWeight: 500,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            padding: "4px 10px",
            borderRadius: "999px",
          }}
        >
          {project.type}
        </span>
      </div>

      <div
        style={{
          padding: "1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.85rem",
          flexGrow: 1,
        }}
      >
        <h3
          style={{
            margin: 0,
            fontSize: "1.15rem",
            fontWeight: 700,
            color: "#1A1A1A",
          }}
        >
          {project.title}
        </h3>
        <p
          style={{
            margin: 0,
            color: "#666",
            fontSize: "0.88rem",
            lineHeight: 1.65,
            flexGrow: 1,
          }}
        >
          {project.description}
        </p>
        <TechPills tech={project.tech.slice(0, 4)} />
        <div style={{ marginTop: "0.5rem" }}>
          <ProjectLinks project={project} />
        </div>
      </div>

      <style>{`
        .std-card-media {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      `}</style>
    </article>
  );
}

/* ---------------- Main section ---------------- */

const Projects = () => {
  const [filter, setFilter] = useState("all");

  const startups = projects.filter((p) => p.category === "startup");
  const clients = projects.filter((p) => p.category === "client");
  const software = projects.filter((p) => p.category === "software");
  const caseStudies = projects.filter((p) => p.category === "case-study");

  const showStartups = filter === "all" || filter === "startup";
  const showClients = filter === "all" || filter === "client";
  const showSoftware = filter === "all" || filter === "software";
  const showCaseStudies = filter === "all" || filter === "case-study";

  const combineSoftwareHeading = filter === "all";

  return (
    <section id="projects" className="section section-light">
      <style>{`
        .filter-btn:focus-visible,
        .std-card a:focus-visible,
        .startup-card a:focus-visible {
          outline: 2px solid ${ACCENT};
          outline-offset: 2px;
        }
        @media (prefers-reduced-motion: reduce) {
          .std-card { transition: none !important; }
        }
      `}</style>

      <div className="container">
        {/* Header */}
        <div className="section-header">
          <p className="section-eyebrow">Selected Work</p>
          <h2>Products &amp; Projects</h2>
          <PulseDivider />
          <p className="section-description">
            Building digital products, intelligent platforms, and
            real-world solutions.
          </p>
        </div>

        {/* Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px",
            margin: "2.5rem 0 3.5rem",
          }}
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                className="filter-btn"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  padding: "9px 20px",
                  borderRadius: "999px",
                  border: active ? `1px solid ${ACCENT}` : "1px solid #e5e7eb",
                  background: active ? ACCENT : "#fff",
                  color: active ? "#06111F" : "#4b5563",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Startups & Products — dark, premium showcase */}
        {showStartups && startups.length > 0 && (
          <div
            style={{
              background: "#06111F",
              borderRadius: "28px",
              padding: "3rem 1.75rem",
              marginBottom: "4rem",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
              <p
                style={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: ACCENT,
                  marginBottom: "0.5rem",
                }}
              >
                🚀 Products I'm Building
              </p>
              <p
                style={{
                  color: "#94A3B8",
                  maxWidth: "480px",
                  margin: "0 auto",
                  fontSize: "0.95rem",
                  lineHeight: 1.65,
                }}
              >
                Independent products focused on solving real-world problems
                through technology.
              </p>
            </div>

            <div
              style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}
            >
              {startups.map((project, i) => (
                <StartupCard
                  key={project.title}
                  project={project}
                  reverse={i % 2 === 1}
                />
              ))}
            </div>
          </div>
        )}

        {/* Client Projects */}
        {showClients && clients.length > 0 && (
          <div style={{ marginBottom: "4rem" }}>
            <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
              Client Projects
            </h3>
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-10">
              Corporate and business websites built for real clients.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {clients.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        )}

        {/* Software & Case Studies */}
        {(showSoftware || showCaseStudies) && (
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2 text-center">
              {combineSoftwareHeading
                ? "Software & Case Studies"
                : filter === "software"
                ? "Software"
                : "Case Studies"}
            </h3>
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-10">
              Systems I've built and design case studies from real healthcare
              workflows.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "1.5rem",
              }}
            >
              {showSoftware &&
                software.map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))}
              {showCaseStudies &&
                caseStudies.map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;