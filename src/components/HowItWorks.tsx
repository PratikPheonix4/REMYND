import { site } from "../config/site";

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">How it works</span>
          <h2 id="how-it-works-heading">From scan to reminder, in four steps</h2>
          <p>
            Members scan a QR card, details land in your sheet, a WhatsApp
            nudge arrives before expiry, and you see who is expiring.
          </p>
        </div>
        <div className="steps">
          {site.howItWorks.map((step, index) => (
            <div key={step.step} className="step">
              <span className="step-number">{index + 1}</span>
              <div>
                <span className="step-label">{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
