import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { NfcSections } from "@/components/nfc/NfcSections";
import { NFC_WHATSAPP, NfcCard, NfcPhone } from "@/components/nfc/NfcVisuals";

// X TAP home page (design B): the card moves to the phone, a tap signal
// appears and the contact page opens. With reduced motion, the final frame
// is shown without animation.
export const metadata: Metadata = {
  title: { absolute: "X TAP NFC Business Cards in Addis Ababa | X TAP by Amolex" },
  description: "X TAP NFC business cards for companies in Addis Ababa. One tap opens your page and saves your contact. One payment, no yearly fee. From 5,000 birr per card.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="hero nfc-hero-b">
        <div className="container grid-b">
          <div className="stack" style={{ gap: 22 }}>
            <span className="pill">X TAP by Amolex Digital Tech</span>
            <h1 className="nfc-h1">NFC business cards in Addis Ababa</h1>
            <p className="nfc-big">One tap. <em>Your contact</em> is in their phone.</p>
            <p className="lead" style={{ fontSize: 20 }}>Your customer taps your card with their phone and your page opens. They save your number without typing it. No app needed.</p>
            <div className="row" style={{ gap: 12, marginTop: 4 }}>
              <a href="/demo" className="btn btn-primary btn-lg">Try the demo <Icon name="arrow" size={18} /></a>
              <a href="#order" className="btn btn-outline-green btn-lg"><Icon name="users" size={18} /> Order for my team</a>
            </div>
            <a href={NFC_WHATSAPP} target="_blank" rel="noopener noreferrer" className="nfc-wa"><Icon name="msg" size={20} /> WhatsApp us</a>
          </div>
          <div className="nfc-scene" role="img" aria-label="An X TAP card tapped on a phone opens a contact page with a Save Contact button">
            <div className="phone-wrap">
              <NfcPhone label="">
                <div className="screen-idle" aria-hidden="true"><b>9:41</b></div>
              </NfcPhone>
            </div>
            <div className="tap" aria-hidden="true"><span /><span /><span /></div>
            <div className="card-wrap"><NfcCard label="" /></div>
          </div>
        </div>
      </section>
      <NfcSections />
    </>
  );
}
