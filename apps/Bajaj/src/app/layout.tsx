import { ReactNode } from "react";
import { Footer, Header } from "packages/components";
import { heroContent } from "../content/heroContent";

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Segoe UI, sans-serif", minHeight: "100vh" }}>
        <Header brand={heroContent.brand} accentColor={heroContent.accentColor} />
        {children}
        <Footer
          brand={heroContent.brand}
          accentColor={heroContent.accentColor}
          tagline={heroContent.subline}
          links={["2 Wheeler", "3 Wheeler", "Shareholders"]}
        />
      </body>
    </html>
  );
}
