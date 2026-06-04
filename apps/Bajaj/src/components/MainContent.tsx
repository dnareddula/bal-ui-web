import React from "react";
import { heroContent } from "../content/heroContent";

export default function MainContent() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "24px",
        background: `linear-gradient(135deg, ${heroContent.accentColor}, #0f4db8)`,
        position: "relative"
      }}
    >
      <nav
        aria-label="Bajaj quick navigation"
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          gap: "24px",
          flexWrap: "wrap"
        }}
      >
        <a href="#" style={{ color: "#ffffff", textDecoration: "none", fontWeight: 700 }}>
          2 Wheeler
        </a>
        <a href="#" style={{ color: "#ffffff", textDecoration: "none", fontWeight: 700 }}>
          3 Wheeler
        </a>
        <a href="#" style={{ color: "#ffffff", textDecoration: "none", fontWeight: 700 }}>
          Shareholders
        </a>
      </nav>

      <section>
        <h3 style={{ color: "#ffffff", fontSize: "2.4rem", marginBottom: "12px" }}>
          {heroContent.subline}
        </h3>
      </section>
    </main>
  );
}