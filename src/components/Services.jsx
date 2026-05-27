import { useState } from "react";

const services = [
  {
    icon: "🏥",
    title: "NGO Digital Platforms & Websites",
    description:
      "Design and development of professional NGO websites focused on impact storytelling, donor engagement, transparency, and public communication.",
    accent: "#185FA5",
    accentBg: "#E6F1FB",
  },
  {
    icon: "💻",
    title: "Custom Full-Stack Web Systems",
    description:
      "Scalable web applications using React, Node.js, and databases, designed for organizational workflows and operational efficiency.",
    accent: "#534AB7",
    accentBg: "#EEEDFE",
  },
  {
    icon: "💰",
    title: "Donations & Payment Systems Integration",
    description:
      "Secure integration of M-Pesa, card payments, and global donation platforms to enable seamless fundraising and supporter contributions.",
    accent: "#0F6E56",
    accentBg: "#E1F5EE",
  },
  {
    icon: "📊",
    title: "Impact Reporting & Data Platforms",
    description:
      "Development of dashboards and reporting systems to communicate program outcomes, impact metrics, and transparency to stakeholders and donors.",
    accent: "#185FA5",
    accentBg: "#E6F1FB",
  },
  {
    icon: "⚙️",
    title: "CMS Development & Capacity Building",
    description:
      "WordPress and CMS-based solutions designed for non-technical teams, including training and documentation for independent content management.",
    accent: "#993C1D",
    accentBg: "#FAECE7",
  },
  {
    icon: "🔐",
    title: "Web Security, Performance & Reliability",
    description:
      "Implementation of SSL, optimized performance, secure architecture, automated backups, and maintenance best practices for stable systems.",
    accent: "#534AB7",
    accentBg: "#EEEDFE",
  },
  {
    icon: "🧬",
    title: "Healthcare & Biomedical Technology Support",
    description:
      "Technical and digital solutions supporting healthcare facilities, biomedical equipment workflows, and clinical systems integration.",
    accent: "#0F6E56",
    accentBg: "#E1F5EE",
  },
];

function ServiceCard({ service, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: hovered ? service.accentBg : "#fff",
        border: `1px solid ${hovered ? service.accent + "40" : "#EBEBEB"}`,
        borderRadius: "18px",
        padding: "1.75rem 1.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.85rem",
        cursor: "default",
        transition: "background-color 0.25s, border-color 0.25s, transform 0.2s",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        animation: `fadeUp 0.5s ease both`,
        animationDelay: `${index * 0.07}s`,
      }}
    >
      {/* Icon bubble */}
      <div
        style={{
          width: "46px",
          height: "46px",
          borderRadius: "12px",
          backgroundColor: service.accentBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "22px",
          flexShrink: 0,
          border: `1px solid ${service.accent}22`,
          transition: "background-color 0.25s",
        }}
      >
        {service.icon}
      </div>

      {/* Title */}
      <h3
        style={{
          margin: 0,
          fontSize: "14px",
          fontWeight: 500,
          color: "#1A1A1A",
          lineHeight: 1.4,
          fontFamily: "'DM Sans', system-ui, sans-serif",
        }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        style={{
          margin: 0,
          fontSize: "13px",
          color: "#777",
          lineHeight: 1.7,
          fontFamily: "'DM Sans', system-ui, sans-serif",
          flexGrow: 1,
        }}
      >
        {service.description}
      </p>

      {/* Bottom accent line */}
      <div
        style={{
          height: "2px",
          borderRadius: "99px",
          backgroundColor: service.accent,
          width: hovered ? "100%" : "28px",
          transition: "width 0.3s ease",
          marginTop: "0.25rem",
        }}
      />
    </div>
  );
}

const Services = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
        }

        @media (max-width: 900px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 560px) {
          .services-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <section
        id="services"
        style={{
          backgroundColor: "#F8F7F4",
          padding: "5rem 1.5rem",
          fontFamily: "'DM Sans', system-ui, sans-serif",
        }}
      >
        <div style={{ maxWidth: "960px", margin: "0 auto" }}>

          {/* Header */}
          <div
            style={{
              marginBottom: "3rem",
              animation: "fadeUp 0.5s ease both",
            }}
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
              What I do
            </p>

            <h2
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: "clamp(30px, 5vw, 42px)",
                fontWeight: 400,
                color: "#1A1A1A",
                margin: "0 0 0.75rem",
                lineHeight: 1.15,
              }}
            >
              Services I{" "}
              <em style={{ color: "#185FA5", fontStyle: "italic" }}>
                offer
              </em>
            </h2>

            <p
              style={{
                fontSize: "14px",
                color: "#888",
                maxWidth: "500px",
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              End-to-end digital solutions for NGOs, healthcare organizations,
              and mission-driven teams across Africa and beyond.
            </p>
          </div>

          {/* Cards grid */}
          <div className="services-grid">
            {services.map((service, i) => (
              <ServiceCard key={i} service={service} index={i} />
            ))}
          </div>

          {/* Footer CTA */}
          <div
            style={{
              marginTop: "3rem",
              paddingTop: "2rem",
              borderTop: "0.5px solid #E5E5E5",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "1rem",
              animation: "fadeUp 0.5s 0.5s ease both",
            }}
          >
            <p
              style={{
                fontSize: "13px",
                color: "#999",
                margin: 0,
              }}
            >
              Need something custom? Let's talk.
            </p>
            <a
              href="#contact"
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#185FA5",
                textDecoration: "none",
                padding: "8px 20px",
                border: "1px solid #185FA5",
                borderRadius: "99px",
                transition: "background 0.2s, color 0.2s",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#185FA5";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.color = "#185FA5";
              }}
            >
              Get in touch →
            </a>
          </div>

        </div>
      </section>
    </>
  );
};

export default Services;