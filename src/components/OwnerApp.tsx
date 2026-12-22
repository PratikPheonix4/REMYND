import { useState, useMemo } from "react";
import { site, WHATSAPP_LINK } from "../config/site";

export function OwnerApp() {
  const [tab, setTab] = useState(site.ownerApp.tabs[0]);
  const [search, setSearch] = useState("");
  const [paidByPhone, setPaidByPhone] = useState<Record<string, boolean>>({});

  const togglePaid = (phone: string) => {
    setPaidByPhone((prev) => ({ ...prev, [phone]: !prev[phone] }));
  };

  const isPaid = (member: (typeof site.ownerApp.members)[number]) =>
    paidByPhone[member.phone] ?? member.paid;

  const filtered = useMemo(() => {
    const term = search.toLowerCase();
    return site.ownerApp.members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(term) ||
        member.status.toLowerCase().includes(term);
      const matchesTab =
        tab === site.ownerApp.tabs[0] ? member.status.includes("Expiring") :
        tab === site.ownerApp.tabs[1] ? member.status.includes("Expired") :
        !isPaid(member);
      return matchesSearch && matchesTab;
    });
  }, [search, tab, paidByPhone]);

  return (
    <section id="owner-app" aria-labelledby="owner-app-heading">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">Owner app</span>
          <h2 id="owner-app-heading">{site.ownerApp.title}</h2>
          <p>{site.ownerApp.subtitle}</p>
        </div>

        <div className="phone-frame">
          <div className="phone-screen">
            <div className="phone-header">
              <span className="phone-title">GymRenewal</span>
              <button
                type="button"
                aria-label="Open menu"
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: 24,
                  lineHeight: 1,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                ≡
              </button>
            </div>
            <p className="phone-sub">12 members · 3 expiring this week</p>

            <div className="phone-search">
              <input
                type="search"
                placeholder="Search members"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Search members"
              />
              <button type="button" aria-label="Clear">╳</button>
            </div>

            <div className="phone-tabs">
              {site.ownerApp.tabs.map((label) => (
                <button
                  key={label}
                  type="button"
                  className={`phone-tab${tab === label ? " active" : ""}`}
                  aria-pressed={tab === label}
                  onClick={() => setTab(label)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="phone-list">
              {filtered.length === 0 ? (
                <p style={{ padding: 18, textAlign: "center", color: "#666", fontSize: 14 }}>
                  No members match this filter.
                </p>
              ) : (
                filtered.map((member) => (
                  <div key={member.phone} className="member">
                    <div className="member-info">
                      <div className="name">{member.name}</div>
                      <div className="status">{member.status}</div>
                    </div>
                    <div className="member-actions">
                      <button
                        type="button"
                        className={isPaid(member) ? "paid" : "pending"}
                        aria-pressed={isPaid(member)}
                        onClick={() => togglePaid(member.phone)}
                      >
                        {isPaid(member) ? "Paid" : "Mark paid"}
                      </button>
                      <a
                        href={`${WHATSAPP_LINK}?text=Hi ${member.name.split(" ")[0]}, your plan renewal is due. Reply to renew.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wa"
                        aria-label={`WhatsApp ${member.name}`}
                      >
                        💬
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <p style={{ textAlign: "center", color: "var(--color-ink-faint)", fontSize: 13 }}>
          Fictional members shown for demonstration.
        </p>
      </div>
    </section>
  );
}
