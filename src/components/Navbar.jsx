import React, { useEffect, useState } from "react";

const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const Navbar = ({ scrolled = false }) => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#about");

  // Close menu when switching to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 861px)");

    const handleChange = (event) => {
      if (event.matches) {
        setOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (!open) {
      document.body.style.overflow = "";
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  // Close menu with Escape key
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  // Track active section
  useEffect(() => {
    const sections = NAV_ITEMS.map(({ href }) =>
      document.querySelector(href)
    ).filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(`#${visibleSections[0].target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => {
    setOpen(false);
  };

  const handleNavClick = (href) => {
    setActiveSection(href);
    closeMenu();
  };

  return (
    <>
      {/* Self-contained styling: bold, white + light-green theme. */}
      <style>{`
        .navbar {
          background: rgba(11, 18, 32, 0.92) !important;
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(124, 231, 178, 0.15);
        }
        .navbar.scrolled {
          background: rgba(11, 18, 32, 0.97) !important;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
        }
        .navbar .nav-links a {
          color: #ffffff !important;
          font-weight: 700 !important;
          letter-spacing: 0.2px;
          transition: color 0.25s ease;
        }
        .navbar .nav-links a:hover {
          color: #7CE0A6 !important;
        }
        .navbar .nav-links a.active {
          color: #7CE0A6 !important;
        }
        .navbar .nav-links a.active::after,
        .navbar .nav-links a:hover::after {
          background: #7CE0A6 !important;
        }
        .navbar .nav-toggle span {
          background: #ffffff !important;
        }
        @media (max-width: 860px) {
          .navbar .nav-links {
            background: #0B1220 !important;
          }
          .navbar .nav-links a {
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          }
        }
      `}</style>

      <nav
        className={`navbar ${scrolled ? "scrolled" : ""} ${
          open ? "menu-open" : ""
        }`}
        aria-label="Main navigation"
      >
        <div className="container nav-container">
          {/* Logo */}
          <a
            href="#top"
            className="logo"
            onClick={closeMenu}
            aria-label="Charles Otieno - Home"
            style={{
              display: "inline-flex",
              alignItems: "baseline",
              gap: "0.35em",
              textDecoration: "none",
              background: "none",
              WebkitBackgroundClip: "border-box",
              backgroundClip: "border-box",
            }}
          >
            <span
              style={{
                color: "#ffffff",
                WebkitTextFillColor: "#ffffff",
                fontWeight: 800,
                letterSpacing: "-0.3px",
              }}
            >
              Charles
            </span>
            <span
              style={{
                color: "#2dd4bf",
                WebkitTextFillColor: "#2dd4bf",
                fontWeight: 800,
                letterSpacing: "-0.3px",
              }}
            >
              Otieno
            </span>
          
          </a>

          {/* Navigation */}
          <ul
            className={`nav-links ${open ? "open" : ""}`}
            id="main-navigation"
          >
            {NAV_ITEMS.map(({ href, label }) => {
              const isActive = activeSection === href;

              return (
                <li key={href}>
                  <a
                    href={href}
                    className={isActive ? "active" : ""}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleNavClick(href)}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile menu button */}
          <button
            type="button"
            className={`nav-toggle ${open ? "open" : ""}`}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen((prev) => !prev)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`nav-overlay ${open ? "open" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />
    </>
  );
};

export default Navbar;