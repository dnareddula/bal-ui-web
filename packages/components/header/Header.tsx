import React from "react";

type HeaderProps = {
  brand: string;
  accentColor: string;
};

const navLinks = ["Home", "Models", "About", "Contact"];

export default function Header({ brand, accentColor }: HeaderProps) {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 20,
        backgroundColor: "#ffffff",
        borderBottom: `3px solid ${accentColor}`,
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)"
      }}
    >
      <nav
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px"
        }}
      >
        <strong style={{ color: accentColor, fontSize: "1.1rem", letterSpacing: "0.04em" }}>
          {brand}
        </strong>
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            alignItems: "center",
            gap: "20px",
            margin: 0,
            padding: 0,
            color: "#1f2937",
            fontWeight: 600
          }}
        >
          {navLinks.map((link) => (
            <li key={link}>
              <a href="#" style={{ textDecoration: "none", color: "inherit" }}>
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
