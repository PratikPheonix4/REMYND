import { site } from "../config/site";

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Pricing</span>
          <h2 id="pricing-heading">Simple packs, one location or many</h2>
          <p>Setup includes your Google Form, QR card, WhatsApp reminders and the owner app.</p>
        </div>
        <div className="pricing-grid">
          {site.pricing.packs.map((pack) => (
            <div
              key={pack.name}
              className={`pack${pack.name === "Standard" ? " featured" : ""}`}
            >
              <div className="pack-head">
                <span className="pack-name">{pack.name}</span>
                <span className="pack-price">{pack.monthly}</span>
              </div>
              <div className="pack-loc">{pack.locations} · {pack.setup} setup</div>
              <ul>
                {pack.includes.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="meta-note">
          ⓘ {site.pricing.metaNote}
        </p>
      </div>
    </section>
  );
}
