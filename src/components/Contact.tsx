import { site } from "../config/site";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-card">
          <h2 id="contact-heading">Get in touch</h2>
          <p className="contact-line">
            Want to set up renewal reminders for your gym? Message us on
            WhatsApp or email.
          </p>
          <a
            href={site.contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-wa"
            aria-label="Open WhatsApp chat"
          >
            💬 Message on WhatsApp
          </a>
          <p className="contact-line">
            {site.contact.name} ·{" "}
            <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
