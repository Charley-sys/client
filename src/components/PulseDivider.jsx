// src/components/PulseDivider.jsx
// Signature graphic motif: a vital-sign / EKG line, nodding to Charles's
// dual background in biomedical engineering and software systems.
// Used sparingly beneath section headers as a recurring visual signature.
import React from "react";

const PulseDivider = ({ align = "center", className = "" }) => (
  <svg
    className={`pulse-divider ${className}`}
    style={align === "left" ? { margin: "0 0 2.25rem" } : undefined}
    viewBox="0 0 120 22"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M0 11 H32 L38 2 L46 20 L53 11 L60 15 L66 11 H120" />
  </svg>
);

export default PulseDivider;
