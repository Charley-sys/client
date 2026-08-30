

import soilIQImg from "../assets/images/SoilIQ.jpg";
import medinineImg from "../assets/images/medinine.png";
import hospitalMSImg from "../assets/images/hospitalMS.jpg";
import mamaHealthImg from "../assets/images/mamaHealth.jpg";
import equipLynkImg from "../assets/images/equiplynk.jpeg";
import joftechImg from "../assets/images/joftech.png";
import davaldoImg from "../assets/images/davaldo.png";
import axifamImg from "../assets/images/axifam.png";
import zaneMalikImg from "../assets/images/zanemalik.png";
import advancedmedImg from "../assets/images/advancedmed.png";
import nextgenxImg from "../assets/images/nextgenx.png";
import baylemImg from "../assets/images/baylem.png";

const projects = [
  // ============================================================
  // STARTUPS & PRODUCTS
  // ============================================================

  {
    title: "EquipLynk",
    category: "startup",
    type: "Startup",
    status: "Building",
    description:
      "Smart medical equipment lifecycle management SaaS designed for medical equipment manufacturers, distributors, service companies, and healthcare facilities to centralize equipment records, manage installations and deployments, track maintenance and service history, automate preventive maintenance, monitor service contracts and warranties, manage service requests, and optimize the complete equipment lifecycle from installation to retirement.",
    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "Express.js",
      "REST APIs",
      "Healthcare SaaS",
    ],
    demo: null,
    link: null,
    image: equipLynkImg,
    accent: "#5EEAD4",
    featured: true,
  },

  {
    title: "SoilIQ",
    category: "startup",
    type: "Startup",
    status: "Active Development",
    description:
      "AI-powered smart agriculture platform that helps farmers analyze soil data, receive crop recommendations, and make better agricultural decisions through accessible digital tools.",
    tech: [
      "React",
      "Node.js",
      "MongoDB",
      "AI Integration",
      "REST APIs",
      "AgriTech",
    ],
    demo: "https://soiliqui.vercel.app/",
    link: "https://github.com/Charley-sys/SoilIQ",
    image: soilIQImg,
    accent: "#2DD4BF",
    featured: true,
  },

  // ============================================================
  // CLIENT PROJECTS
  // ============================================================

  {
    title: "NextGenX Technologies Website",
    category: "client",
    type: "Company Project",
    status: "Live",
    description:
      "The official NextGenX Technologies digital platform, designed to present the company's software development, digital solutions, automation, systems integration, technology consulting and intelligent technology services.",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "SEO",
      "Google Analytics",
    ],
    demo: "https://nextgenxtechnologies.co.ke/",
    link: null,
    image: nextgenxImg,
    accent: "#14B8A6",
    featured: true,
  },

  {
    title: "Baylem Ltd Pathology Portfolio",
    category: "client",
    type: "Client Project",
    status: "Live",
    description:
      "A professional digital portfolio developed for Baylem Ltd to showcase pathology, mortuary and laboratory equipment, solutions and technical capabilities to healthcare institutions and organizations.",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Responsive Design",
      "UI/UX",
      "SEO",
    ],
    demo: "https://baylem-pathology-portfolio-website.vercel.app/",
    link: null,
    image: baylemImg,
    accent: "#2563EB",
    featured: true,
  },

  {
    title: "Joftech Power Solutions Website",
    category: "client",
    type: "Client Project",
    status: "Live",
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
    link: null,
    image: joftechImg,
    accent: "#185FA5",
    featured: false,
  },

  {
    title: "Davaldo Construction Company Website",
    category: "client",
    type: "Client Project",
    status: "Live",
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
    link: null,
    image: davaldoImg,
    accent: "#993C1D",
    featured: false,
  },

  {
    title: "Medinine Surgical Supplies Platform",
    category: "client",
    type: "Client Project",
    status: "Live",
    description:
      "Healthcare and medical supplies website developed to showcase products, improve customer engagement, and provide a responsive digital experience for healthcare-related services.",
    tech: [
      "React",
      "Node.js",
      "Responsive Design",
      "Healthcare Technology",
      "SEO",
    ],
    demo: "https://medininesurgicalsupplies.co.ke/",
    link: null,
    image: medinineImg,
    accent: "#0F6E56",
    featured: false,
  },

  {
    title: "Axifam Studios Website",
    category: "client",
    type: "Client Project",
    status: "Live",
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
    link: null,
    image: axifamImg,
    accent: "#534AB7",
    featured: false,
  },

  {
    title: "Zane Malik Adventures",
    category: "client",
    type: "Client Project",
    status: "Live",
    description:
      "A professionally developed travel and adventure website designed to showcase safari experiences, destinations, tour packages, and travel services through a modern, engaging, and responsive digital experience.",
    tech: ["React", "Responsive Design", "UI/UX", "SEO"],
    demo: "https://zanemaliksafaris.com/",
    link: null,
    image: zaneMalikImg,
    accent: "#C2410C",
    featured: false,
  },

  {
    title: "Advanced MedSupply",
    category: "client",
    type: "Client Project",
    status: "Live",
    description:
      "Professional medical supplies and healthcare solutions website developed to showcase medical products, improve product visibility, strengthen customer engagement, and provide healthcare organizations with a modern and responsive digital experience.",
    tech: ["React", "Responsive Design", "UI/UX", "SEO"],
    demo: "https://advancedmedsupply.co.ke/",
    link: null,
    image: advancedmedImg,
    accent: "#0F6E56",
    featured: false,
  },

  // ============================================================
  // SOFTWARE & CASE STUDIES
  // ============================================================

  {
    title: "Hospital Management Dashboard (MediCare+)",
    category: "software",
    type: "Healthcare SaaS",
    status: "In Development",
    description:
      "A healthcare management platform under development to address fragmented hospital workflows by bringing patient records, appointments, staff operations, pharmacy management, lab management, and essential hospital activities into a centralized digital system.",
    tech: [
      "React JS",
      "Node.js",
      "MongoDB",
      "Express.js",
      "Dashboard UI/UX",
      "REST APIs",
    ],
    demo: null,
    link: null,
    image: hospitalMSImg,
    accent: "#534AB7",
    featured: false,
  },

  {
    title: "Mama Health Mobile App",
    category: "software",
    type: "HealthTech Product",
    status: "In Development",
    description:
      "A maternal healthcare platform under development to improve access to pregnancy and maternal care by helping expectant mothers manage appointments, monitor pregnancy progress, receive important reminders, and stay connected with essential healthcare information throughout their journey.",
    tech: [
      "React JS",
      "Mobile UI/UX",
      "Node.js",
      "MongoDB",
      "REST APIs",
      "Healthcare Technology",
    ],
    demo: null,
    link: null,
    image: mamaHealthImg,
    accent: "#993C1D",
    featured: false,
  },
];

export default projects;