export interface HeroContent {
  brand: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  ctaLink: string;
  accentColor: string;
}
 
export const heroContent: HeroContent = {
  brand: "KTM",
  headline: "Ready to Race",
  subline: "Pure performance. pure adrenaline. pure ktm.",
  ctaLabel: "Explore Bikes",
  ctaLink: "/models",
  accentColor: "#ff6600"
};
