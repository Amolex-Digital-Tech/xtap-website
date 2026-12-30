import { Icon } from "@/components/Icon";
import { OrderForm } from "@/components/OrderForm";
import { NFC_WHATSAPP, NfcCard, NfcPhone, NfcWaves } from "./NfcVisuals";

// Everything below the top section, shared by both NFC page designs.
// Text is exactly as supplied by Amolex.

const steps = [
  { icon: "nfc", title: "Tap", text: "Hold the card near a phone, or scan the QR code." },
  { icon: "globe", title: "Open", text: "Your page appears with your contact details." },
  { icon: "check", title: "Save", text: "They press Save Contact, then confirm." },
];

const shows = [
  { icon: "users", text: "Photo, name and job title." },
  { icon: "award", text: "Company logo." },
  { icon: "phone", text: "Call, WhatsApp, Telegram and email buttons." },
  { icon: "pin", text: "Office location on the map." },
  { icon: "globe", text: "Website and social media links." },
];

const who = [
  { icon: "building", title: "Real estate agents" },
  { icon: "briefcase", title: "Hotels" },
  { icon: "trend", title: "Sales teams" },
  { icon: "heart", title: "Clinics" },
  { icon: "msg", title: "Event teams" },
];

const faqs = [
  { q: "Does my customer need an app?", a: "No. The page opens in the phone's browser." },
  { q: "Does it work on every phone?", a: "It works by tap on phones with NFC. Other phones can scan the QR code." },
  { q: "Does it work without internet?", a: "The page needs internet. A saved contact stays on the phone and works offline." },
  { q: "What if I lose a card?", a: "Tell us and we turn it off. A replacement is half the price of your card, and your page stays the same." },
  { q: "Can someone change my card?", a: "No. We lock the link before we deliver it." },
  { q: "Is there a yearly fee?", a: "No. You pay once, and your page stays online with no yearly fee." },
  { q: "What does lifetime service mean?", a: "We keep your page online and update your contact details for as long as we offer X TAP. New designs and extra features are priced separately." },
  { q: "Is there a minimum order?", a: "No. You can order one card." },
];

export function NfcSections() {
  return (
    <>
      {/* How it works */}
      <section id="how" className="section">
        <div className="container stack" style={{ gap: 40 }}>
          <h2 className="h2">How it works</h2>
          <ol className="nfc-steps rv">
            {steps.map((s, i) => (
              <li key={s.title} className="nfc-step">
                <span className="nfc-step-num" aria-hidden="true">
                  {s.icon === "nfc" ? <NfcWaves size={28} /> : <Icon name={s.icon} size={26} />}
                </span>
                <div>
                  <h3>{i + 1}. {s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What your page shows */}
      <section id="demo" className="section bg-grey">
        <div className="container nfc-showcase">
          <div className="nfc-showcase-phone rv"><NfcPhone /></div>
          <div className="stack" style={{ gap: 20 }}>
            <h2 className="h2">What your page shows</h2>
            <ul className="nfc-features rv-list">
              {shows.map((f) => (
                <li key={f.text}>
                  <span className="tile tile-green" style={{ width: 48, height: 48 }}><Icon name={f.icon} size={22} /></span>
                  <b style={{ alignSelf: "center" }}>{f.text}</b>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* For companies */}
      <section className="section">
        <div className="container nfc-team">
          <div className="stack" style={{ gap: 18 }}>
            <h2 className="h2">Your staff can change. Your cards don&apos;t have to.</h2>
            <p style={{ fontSize: 18 }}>
              The card carries your logo, not a person&apos;s name. When a phone number or job title changes, we update the page and the card stays the same. When someone leaves, we can connect the card to a new employee.
            </p>
          </div>
          <div className="nfc-fan" aria-label="Three matching X TAP cards with the company logo" role="img">
            {[0, 1, 2].map((i) => (
              <div key={i}><NfcCard label="" /></div>
            ))}
          </div>
        </div>
      </section>

      {/* Price */}
      <section id="price" className="section" style={{ paddingTop: 0 }}>
        <div className="container nfc-price rv">
          <div className="stack" style={{ gap: 16 }}>
            <h2 className="h2">One payment. No yearly fee.</h2>
            <p className="nfc-price-num"><span>From</span> 5,000 birr <span>per card</span></p>
            <p className="small">Order one card or as many as you need.</p>
            <a href="#order" className="btn btn-primary btn-lg" style={{ alignSelf: "flex-start" }}>Order now <Icon name="arrow" size={18} /></a>
          </div>
          <div className="stack" style={{ gap: 22 }}>
            <ul className="nfc-included">
              {["Card design with your logo", "Your profile page", "Setup and testing", "Updates to your details"].map((t) => (
                <li key={t}><span><Icon name="check" size={18} /></span>{t}</li>
              ))}
            </ul>
            <div className="nfc-delivery">
              <p className="nfc-delivery-h"><Icon name="clock" size={18} /> Delivery</p>
              <p><b>Fewer than 20 cards:</b> about 48 hours after you approve the design.</p>
              <p><b>20 cards or more:</b> we agree the delivery date with you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* NFC or paper? */}
      <section className="section bg-grey">
        <div className="container stack" style={{ gap: 28, maxWidth: 1000 }}>
          <h2 className="h2">NFC or paper?</h2>
          <div className="nfc-vs rv">
            <div className="card stack" style={{ padding: "clamp(24px, 4vw, 36px)", gap: 12 }}>
              <span className="tile tile-gold" style={{ width: 52, height: 52 }}><Icon name="layout" size={24} /></span>
              <h3 style={{ fontSize: 24 }}>Paper</h3>
              <p style={{ fontSize: 17 }}>Works without internet or a phone, but the details can&apos;t change after printing, and the number is typed by hand.</p>
            </div>
            <div className="card card-mint stack" style={{ padding: "clamp(24px, 4vw, 36px)", gap: 12 }}>
              <span className="tile tile-white" style={{ width: 52, height: 52, color: "var(--green)" }}><NfcWaves size={26} /></span>
              <h3 style={{ fontSize: 24 }}>X TAP</h3>
              <p style={{ fontSize: 17, color: "var(--ink)" }}>Saves the contact in a few taps and can be updated, but the page needs internet.</p>
            </div>
          </div>
          <p style={{ fontSize: 19, fontWeight: 700, color: "var(--ink)", textAlign: "center" }}>Many companies use both.</p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section">
        <div className="container nfc-who">
          <h2 className="h2">Who it&apos;s for</h2>
          <ul className="rv-list">
            {who.map((w) => (
              <li key={w.title}>
                <span className="tile tile-gold" style={{ width: 52, height: 52 }}><Icon name={w.icon} size={24} /></span>
                <b style={{ alignSelf: "center" }}>{w.title}</b>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Questions */}
      <section id="questions" className="section bg-grey">
        <div className="container stack" style={{ gap: 24, maxWidth: 860 }}>
          <h2 className="h2">Questions</h2>
          <div className="stack nfc-faq" style={{ gap: 12 }}>
            {faqs.map((f, i) => (
              <details key={f.q} className="card" open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* Order (visual only) */}
      <section id="order" className="section">
        <div className="container nfc-order">
          <div className="stack" style={{ gap: 18 }}>
            <h2 className="h2">Tell us how many cards you need</h2>
            <p style={{ fontSize: 18 }}>Send your details and we&apos;ll call you to confirm your design and total price.</p>
            <div style={{ width: "min(100%, 360px)", marginTop: 8 }}><NfcCard /></div>
            <a href={NFC_WHATSAPP} target="_blank" rel="noopener noreferrer" className="nfc-wa"><Icon name="msg" size={20} /> Order on WhatsApp</a>
          </div>
          <OrderForm />
        </div>
      </section>
    </>
  );
}
