import Image from "next/image";
import { BRANDS } from "@/components/Social";

// Drawn with CSS and SVG only (no photos). Sizes scale with the container.

export function NfcWaves({ className, size }: { className?: string; size?: number }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 8.5a5 5 0 0 1 0 7" />
      <path d="M10 6a9 9 0 0 1 0 12" />
      <path d="M14 3.5a13 13 0 0 1 0 17" />
    </svg>
  );
}

/** WhatsApp order link with the message filled in. */
export const NFC_WHATSAPP = "https://wa.me/251987199362?text=Hello%2C%20I%20want%20to%20order%20X%20TAP%20cards.";

/** The X TAP card (the real card design). Front has "Tap to connect"; back has the QR code. */
export function NfcCard({ side = "front", label }: { side?: "front" | "back"; label?: string }) {
  const text = side === "front" ? "X TAP by Amolex" : "X TAP by Amolex, back of the card with the QR code";
  return (
    <div className="nfc-box" {...(label === "" ? { "aria-hidden": true } : { role: "img", "aria-label": label ?? text })}>
      <div className="nfc-card">
        <Image className="nfc-card-art" src={`/nfc/card-${side}.webp`} alt="" width={1312} height={828} sizes="(max-width: 900px) 92vw, 560px" priority={side === "front"} />
      </div>
    </div>
  );
}

const I = {
  phone: <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 6-10 7L2 6" /></>,
  globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>,
  share: <><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="m16 6-4-4-4 4M12 2v13" /></>,
  chat: <><path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1z" /><path d="M9.2 9.4c.2 1.7 1.7 3.6 3.6 4.4l1.2-1.1 1.8.8c-.2 1-1 1.7-2 1.6-2.9-.3-5.3-2.7-5.6-5.6-.1-1 .6-1.8 1.6-2l.8 1.8z" /></>,
  save: <><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /><path d="M19 3v6M16 6h6" /></>,
};
const Svg = ({ k }: { k: keyof typeof I }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{I[k]}</svg>
);
const Brand = ({ k }: { k: string }) => <svg viewBox="0 0 24 24" aria-hidden="true">{BRANDS[k]}</svg>;

const contacts: { label: string; icon: React.ReactNode }[] = [
  { label: "Call", icon: <Svg k="phone" /> },
  { label: "WhatsApp", icon: <Svg k="chat" /> },
  { label: "Telegram", icon: <Brand k="telegram" /> },
  { label: "Email", icon: <Svg k="mail" /> },
  { label: "Website", icon: <Svg k="globe" /> },
  { label: "Facebook", icon: <Brand k="facebook" /> },
  { label: "Instagram", icon: <Brand k="instagram" /> },
  { label: "LinkedIn", icon: <Brand k="linkedin" /> },
];

/** The page that opens after a tap (sample: placeholders, not a real person). */
export function NfcProfile() {
  return (
    <div className="nfc-profile">
      <div className="nfc-p-head">
        <span className="nfc-p-status"><b>9:41</b><i /></span>
        <div className="nfc-p-id">
          <span className="nfc-p-photo">YN</span>
          <span style={{ flex: 1, minWidth: 0 }}><span className="nfc-p-name">Your name</span><span className="nfc-p-role">Your job title</span></span>
          <span className="nfc-p-logo"><Image src="/logo-light.png" alt="" width={600} height={224} /></span>
        </div>
      </div>
      <div className="nfc-p-body">
        <div className="nfc-p-grid">
          {contacts.map((c) => (
            <span key={c.label} className="nfc-p-item"><span className="nfc-p-ico">{c.icon}</span>{c.label}</span>
          ))}
        </div>
        <div className="nfc-p-map"><span className="nfc-p-pin"><Svg k="pin" /></span><span className="nfc-p-maplabel">Office location</span></div>
      </div>
      <div className="nfc-p-bar">
        <span className="nfc-p-btn ghost"><Svg k="share" /> Share</span>
        <span className="nfc-p-btn"><Svg k="save" /> Save Contact</span>
      </div>
    </div>
  );
}

/** Phone frame. Pass extra layers (like a lock screen) as children. */
export function NfcPhone({ children, label = "Phone showing the contact page that opens after a tap" }: { children?: React.ReactNode; label?: string }) {
  return (
    <div className="nfc-box" {...(label === "" ? { "aria-hidden": true } : { role: "img", "aria-label": label })}>
      <div className="nfc-phone">
        <div className="nfc-screen">
          <NfcProfile />
          {children}
        </div>
      </div>
    </div>
  );
}
