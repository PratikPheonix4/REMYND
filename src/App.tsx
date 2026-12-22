import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { OwnerApp } from "./components/OwnerApp";
import { Pricing } from "./components/Pricing";
import { Reviews } from "./components/Reviews";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Owner app", href: "#owner-app" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function App() {
  return (
    <>
      <a href="#how-it-works" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container">
          <a href="#" className="brand" aria-label="GymRenewal home">
            GymRenewal
          </a>
          <nav>
            <ul className="nav-list">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <HowItWorks />
        <OwnerApp />
        <Pricing />
        <Reviews />
        <FAQ />
        <Contact />
      </main>
    </>
  );
}
