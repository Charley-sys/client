// src/data/skills.js
// Central source of truth for the Skills section. Add/edit skill groups
// here — components/Skills.jsx renders whatever this file exports.

export const skillsData = [
  {
    category: "Website Design & Frontend Development",
    icon: "🌐",
    color: "#185FA5",
    bg: "#E6F1FB",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript", level: 92 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Responsive Web Design", level: 92 },
      { name: "Tailwind CSS", level: 88 },
      { name: "UI / UX Design", level: 85 },
      { name: "Accessibility Standards", level: 78 },
    ],
  },
  {
    category: "CMS & Full-Stack Development",
    icon: "⚙️",
    color: "#0F6E56",
    bg: "#E1F5EE",
    skills: [
      { name: "WordPress", level: 88 },
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "REST APIs", level: 90 },
      { name: "Content Management Systems", level: 88 },
      { name: "Website Deployment", level: 85 },
    ],
  },
  {
    category: "SEO, Performance & Security",
    icon: "🚀",
    color: "#993C1D",
    bg: "#FAECE7",
    skills: [
      { name: "Search Engine Optimization (SEO)", level: 85 },
      { name: "Performance Optimization", level: 82 },
      { name: "Google Analytics Setup", level: 80 },
      { name: "Mobile Optimization", level: 90 },
      { name: "Website Security Best Practices", level: 80 },
      { name: "Technical Documentation", level: 88 },
      { name: "Cross-Browser Testing", level: 84 },
    ],
  },
  {
    category: "Professional Tools & Collaboration",
    icon: "🛠️",
    color: "#534AB7",
    bg: "#EEEDFE",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Figma", level: 82 },
      { name: "Project Coordination", level: 85 },
      { name: "Client Communication", level: 88 },
      { name: "Technical Support & Training", level: 84 },
      { name: "Cloud Hosting Platforms", level: 75 },
    ],
  },
];

export const techStack = [
  "WordPress",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "JavaScript",
  "Tailwind CSS",
  "REST APIs",
  "SEO",
  "Google Analytics",
  "Responsive Design",
  "UI/UX Design",
  "Git & GitHub",
  "Figma",
  "Website Security",
  "CMS Management",
];

export default skillsData;
