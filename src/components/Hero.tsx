import { LandingPageFrame } from "../shaders/landing-pages/LandingPageFrame";
import { usePageTypography } from "../shaders/landing-pages/pageTypography";
import { SYLVA_TYPOGRAPHY } from "../shaders/landing-pages/pageRecipes";

/**
 * Hero: the "living-green" SylvaHero variant, served from the authored
 * gym-hero.html copy (public/landing-pages/gym-hero.html). The HTML file is
 * never rewritten — typography is applied to the live frame via the shared
 * ThreeUI typography contract, exactly as the authored package intends.
 *
 * Visible copy lives inside gym-hero.html (headline, subline, the four
 * text-only cards). This component only wires the frame in.
 */
export function Hero() {
  const customization = usePageTypography(SYLVA_TYPOGRAPHY, {
    headingFont: "lexend",
    bodyFont: "lexend",
    headingWeight: "300",
    bodyWeight: "300",
    primaryColor: "#ffffff",
  });

  return (
    <section className="hero-section" aria-label="Hero">
      <LandingPageFrame
        sourceUrl="/landing-pages/gym-hero.html"
        title="Living green hero — automatic WhatsApp renewal reminders for gyms"
        customization={customization}
      />
    </section>
  );
}
