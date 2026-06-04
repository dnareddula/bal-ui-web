import React from 'react';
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
        background: "linear-gradient(160deg, #1a1a1a, #0d0d0d)"
      }}
    >
      <section>
        <h1 style={{ color: heroContent.accentColor, fontSize: "2.4rem", marginBottom: "12px" }}>
          {heroContent.headline}
        </h1>
        <p style={{ color: "#d4d4d4", fontSize: "1.1rem", margin: "0 0 20px" }}>
          {heroContent.subline}
        </p>
      </section>
    </main>
  );
}