// src/components/Hero.jsx

import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  FileText,
  Briefcase,
  Award,
  Clock,
  Globe,
  Code,
  Database,
  Server,
  ShieldCheck,
  MonitorSmartphone,
} from "lucide-react";

import profilePic from "../assets/images/charlesprofile.jpeg";

const Hero = () => {
  const stats = [
    {
      icon: <Briefcase size={22} />,
      value: "10+",
      label: "Projects Delivered",
    },
    {
      icon: <Clock size={22} />,
      value: "4+",
      label: "Years Technical Experience",
    },
    {
      icon: <Globe size={22} />,
      value: "3+",
      label: "Industries Served",
    },
    {
      icon: <Award size={22} />,
      value: "100%",
      label: "Responsive Designs",
    },
  ];

  const skills = [
    "WordPress",
    "React",
    "Responsive Design",
    "UI/UX",
    "SEO",
    "CMS Development",
    "Node.js",
    "JavaScript",
    "Performance Optimization",
    "REST APIs",
  ];

  const techIcons = [
    { icon: <Code size={18} />, label: "Frontend" },
    { icon: <Server size={18} />, label: "Backend" },
    { icon: <Database size={18} />, label: "Database" },
    { icon: <ShieldCheck size={18} />, label: "Security" },
    { icon: <MonitorSmartphone size={18} />, label: "Responsive" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
      },
    },
  };

  return (
    <section id="home" className="hero">
      {/* Background */}
      <div className="hero-background">
        <motion.div
          className="hero-bg-circle purple-circle"
          animate={{
            x: [0, 80, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
        />

        <motion.div
          className="hero-bg-circle blue-circle"
          animate={{
            x: [0, -60, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
          }}
        />
      </div>

      <div className="container">
        <div className="hero-grid">
          {/* LEFT CONTENT */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="hero-content-left"
          >
            {/* Professional Badge */}
            <motion.div
              variants={itemVariants}
              className="hero-badge"
            >
              <span className="badge-text">
                Web Developer & Digital Solutions Specialist
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              variants={itemVariants}
              className="hero-title-container"
            >
              <h1 className="hero-title">
                Charles <span className="gradient-text">Otieno</span>
              </h1>

              <h2 className="hero-subtitle">
                Building Modern, Scalable & User-Focused Digital Experiences
              </h2>
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="hero-description"
            >
              I design and develop responsive websites and digital
              platforms for businesses, healthcare institutions,
              and organizations. Combining my background in
              Biomedical Engineering with modern web technologies,
              I create scalable systems that improve communication,
              enhance workflows, and deliver impactful user experiences.
            </motion.p>

            {/* Skills */}
            <motion.div
              variants={itemVariants}
              className="hero-skills-container"
            >
              {skills.map((skill) => (
                <motion.div
                  key={skill}
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  className="skill-tag"
                >
                  {skill}
                </motion.div>
              ))}
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={containerVariants}
              className="hero-stats-grid"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{
                    y: -5,
                    scale: 1.03,
                  }}
                  className="stat-card"
                >
                  <div className="stat-icon-wrapper">
                    {stat.icon}
                  </div>

                  <div className="stat-content">
                    <div className="stat-value">
                      {stat.value}
                    </div>

                    <div className="stat-label">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="hero-buttons"
            >
              <motion.a
                href="#projects"
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="btn btn-primary"
              >
                Explore Portfolio
                <ArrowRight size={18} />
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="btn btn-secondary"
              >
                Contact Me
                <Mail size={18} />
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="hero-socials"
            >
              {[
                {
                  icon: <Github size={20} />,
                  href: "https://github.com/Charley-sys",
                  label: "GitHub",
                },
                {
                  icon: <Linkedin size={20} />,
                  href: "https://www.linkedin.com/in/charlesotieno123/",
                  label: "LinkedIn",
                },
                {
                  icon: <Mail size={20} />,
                  href: "mailto:charlesotienoomondi@gmail.com",
                  label: "Email",
                },
                {
                  icon: <FileText size={20} />,
                  href: "/resume.pdf",
                  label: "Resume",
                },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={
                    social.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    social.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  whileHover={{
                    y: -5,
                    scale: 1.08,
                  }}
                  className="social-link"
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1,
            }}
            className="hero-visual-container"
          >
            <div className="profile-container">
              {/* Orbit Icons */}
              {techIcons.map((tech, index) => {
                const angle =
                  (index / techIcons.length) * 2 * Math.PI;

                const radius = 130;

                return (
                  <motion.div
                    key={tech.label}
                    className="orbiting-tech-icon"
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: "50%",
                    }}
                    animate={{
                      x: [
                        radius * Math.cos(angle),
                        radius *
                          Math.cos(angle + Math.PI),
                        radius * Math.cos(angle),
                      ],
                      y: [
                        radius * Math.sin(angle),
                        radius *
                          Math.sin(angle + Math.PI),
                        radius * Math.sin(angle),
                      ],
                    }}
                    transition={{
                      duration: 18,
                      repeat: Infinity,
                      ease: "linear",
                      delay: index * 0.3,
                    }}
                  >
                    <div className="tech-icon-wrapper">
                      {tech.icon}
                    </div>
                  </motion.div>
                );
              })}

              {/* Profile Card */}
              <motion.div
                className="profile-card"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <img
                  src={profilePic}
                  alt="Charles Otieno"
                  className="profile-image"
                />

                <div className="profile-overlay">
                  <h3>Charles Otieno</h3>

                  <p>
                    Web Developer & Digital Solutions Specialist
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;