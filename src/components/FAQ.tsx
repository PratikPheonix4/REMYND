import { useState } from "react";

const faqs = [
  {
    question: "How do members join?",
    answer:
      "Each member scans a QR card at the gym and fills a short Google Form. Their details land in the gym's own Google Sheet automatically.",
  },
  {
    question: "How do reminders work?",
    answer:
      "A daily n8n workflow checks the sheet and sends a WhatsApp reminder before each member's plan expires.",
  },
  {
    question: "Can I see who is expiring?",
    answer:
      "Yes. The owner app lists every member with search, filters and a one-tap WhatsApp link, plus a mark-paid button.",
  },
  {
    question: "What does it cost?",
    answer:
      "See the pricing packs above. WhatsApp message charges from Meta are extra and paid by the gym directly to Meta.",
  },
  {
    question: "Can I try it for one location first?",
    answer:
      "Yes — the Standard pack covers one location, and the Custom pack is built for multiple branches.",
  },
];

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">FAQ</span>
          <h2 id="faq-heading">Questions &amp; answers</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq) => {
            const id = `faq-${faqs.indexOf(faq)}`;
            const open = openId === id;
            return (
              <div key={id} className="faq-item" data-open={open ? "true" : undefined}>
                <button
                  type="button"
                  className="faq-button"
                  id={id}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${id}`}
                  onClick={() => setOpenId(open ? null : id)}
                >
                  {faq.question}
                  <span className="faq-icon">{open ? "−" : "+"}</span>
                </button>
                <div
                  className="faq-panel"
                  id={`faq-panel-${id}`}
                  hidden={!open}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
