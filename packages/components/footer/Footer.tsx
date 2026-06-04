import React from "react";

type FooterProps = {
  brand: string;
  accentColor: string;
  tagline: string;
  links: string[];
};

export default function Footer({ brand, accentColor, tagline, links }: FooterProps) {
  return (
    <footer
      style={{
        backgroundColor: "#0f172a",
        color: "#ffffff",
        borderTop: `3px solid ${accentColor}`,
        padding: "24px 20px"
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gap: "14px"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
          <strong style={{ color: accentColor, letterSpacing: "0.04em" }}>{brand}</strong>
          <span style={{ opacity: 0.9 }}>{tagline}</span>
        </div>

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
          {links.map((link) => (
            <a key={link} href="#" style={{ color: "#ffffff", textDecoration: "none", fontWeight: 600 }}>
              {link}
            </a>
          ))}
        </div>

        <div style={{ borderTop: "1px solid #334155", paddingTop: "10px", fontSize: "0.82rem", opacity: 0.8 }}>
          © {new Date().getFullYear()} {brand}
        </div>
      </div>
    </footer>
  );
}