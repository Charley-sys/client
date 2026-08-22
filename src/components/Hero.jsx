

import { motion } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  FileText,
} from "lucide-react";

import profilePic from "../assets/images/charlesprofile.png";
import "./Hero.css";

const tags = [
  "React",
  "Node.js",
  "Python",
  "MongoDB",
  "REST APIs",
  "WordPress",
];

const socials = [
  {
    icon: <Github size={18} />,
    href: "https://github.com/Charley-sys",
    label: "GitHub",
  },
  {
    icon: <Linkedin size={18} />,
    href: "https://www.linkedin.com/in/charlesotieno123/",
    label: "LinkedIn",
  },
  {
    icon: <Mail size={18} />,
    href: "mailto:charlesotienoomondi@gmail.com",
    label: "Email",
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const Hero = () => {
  return (
    <section id="home" className="co-hero">
      <div className="co-hero__inner">
        <div className="co-hero__grid">

          {/* =========================
              LEFT CONTENT
          ========================== */}

          <motion.div
            className="co-hero__content"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            {/* Eyebrow */}
            <motion.div
              className="co-hero__eyebrow"
              variants={fadeUp}
            >
              <span className="co-hero__status-dot" />
              Available for opportunities
            </motion.div>

            {/* Name */}
            <motion.h1
              className="co-hero__title"
              variants={fadeUp}
            >
              Charles{" "}
              <span>Otieno</span>
            </motion.h1>

            {/* Professional title */}
            <motion.h2
              className="co-hero__subtitle"
              variants={fadeUp}
            >
              Full-Stack Web Developer
              <span className="co-hero__divider">·</span>
              Biomedical Engineer
            </motion.h2>

            {/* Description */}
            <motion.p
              className="co-hero__desc"
              variants={fadeUp}
            >
              I build modern, scalable web applications and tech systems that solve real-world problems. Combining full-stack development with my Biomedical Engineering background, I create reliable, user-focused digital solutions that improve business operations, streamline workflows, and turn complex challenges into practical technology.
            </motion.p>

            {/* Technologies */}
            <motion.div
              className="co-hero__tags"
              variants={fadeUp}
            >
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="co-hero__tag"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              className="co-hero__cta"
              variants={fadeUp}
            >
              <a
                href="#projects"
                className="co-hero__btn co-hero__btn--primary"
              >
                View My Work
                <ArrowRight size={18} />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="co-hero__btn co-hero__btn--secondary"
              >
                <FileText size={17} />
                Resume
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              className="co-hero__socials"
              variants={fadeUp}
            >
              <span className="co-hero__social-label">
                Connect
              </span>

              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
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
                  className="co-hero__social"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* =========================
              RIGHT IMAGE
          ========================== */}

          <motion.div
            className="co-hero__visual"
            initial={{
              opacity: 0,
              x: 25,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
              delay: 0.2,
            }}
          >
            <div className="co-hero__photo-wrapper">
              <img
                src={profilePic}
                alt="Charles Otieno - Full-Stack Web Developer and Biomedical Engineer"
                className="co-hero__photo"
              />

              <div className="co-hero__photo-overlay" />
            </div>

            {/* Small information underneath */}
            <div className="co-hero__visual-info">
              <div>
                <span className="co-hero__visual-label">
                  Based in
                </span>

                <strong>
                  Nairobi, Kenya
                </strong>
              </div>

              <div>
                <span className="co-hero__visual-label">
                  Focus
                </span>

                <strong>
                  Software Development & Digital Solutions
                </strong>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;