import type { Metadata } from "next";
import { site, tel } from "@/lib/site";

// DRAFT: describes how this website handles information. Please have it
// reviewed before launch.
export const metadata: Metadata = {
  title: "Privacy",
  description: "How X TAP by Amolex uses the details you send us and the information on your X TAP profile page.",
  alternates: { canonical: "/privacy" },
};

const sections: [string, string[]][] = [
  ["Who we are", [`X TAP is a product of ${site.company}, ${site.address}.`]],
  ["What you send us", [
    "When you use the order form or message us, we receive your name, company, phone number or Telegram username, the number of cards and your message.",
    "We use these details only to contact you about your order. They reach our team by email and Telegram.",
  ]],
  ["Your profile page", [
    "Your X TAP page shows the details you ask us to put on it, such as your name, job title, photo, phone number and links. Anyone who taps your card or scans its QR code can see them.",
    "Your page is not listed on search engines. You can ask us to change or remove any detail at any time.",
    "If you lose a card, tell us and we turn it off.",
  ]],
  ["Contact us", [`To ask a question or change your details, call ${site.phones[0]} or email ${site.email}.`]],
];

export default function Privacy() {
  return (
    <section className="hero" style={{ background: "var(--grey)" }}>
      <div className="container stack" style={{ maxWidth: 760, gap: 28 }}>
        <h1 className="h2">Privacy</h1>
        {sections.map(([h, ps]) => (
          <div key={h} className="stack" style={{ gap: 10 }}>
            <h2 style={{ fontSize: 22 }}>{h}</h2>
            {ps.map((t) => <p key={t} style={{ fontSize: 17 }}>{t}</p>)}
          </div>
        ))}
        <p className="small">Call <a href={tel(site.phones[0])}>{site.phones[0]}</a> · <a href={`mailto:${site.email}`}>{site.email}</a></p>
      </div>
    </section>
  );
}
