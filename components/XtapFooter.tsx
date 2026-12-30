import Link from "next/link";
import { Icon } from "@/components/Icon";
import { SocialLinks } from "@/components/Social";
import { site, tel } from "@/lib/site";

export function XtapFooter() {
  return (
    <footer className="xt-foot">
      <div className="container xt-foot-grid">
        <div className="stack" style={{ gap: 12 }}>
          <span className="xt-logo-tile">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logos/xtap-logo.svg" alt="X TAP by Amolex" width={1056} height={287} />
          </span>
          <p style={{ color: "#b9cbc1", maxWidth: 320 }}>NFC business cards in Addis Ababa, made by <a href={site.companyUrl} style={{ color: "#fff" }}>{site.company}</a>.</p>
          <a href={site.whatsappOrder} target="_blank" rel="noopener noreferrer" className="nfc-wa"><Icon name="msg" size={20} /> WhatsApp us</a>
        </div>
        <div className="stack" style={{ gap: 10 }}>
          <p className="xt-foot-h">Contact</p>
          <a href={tel(site.phones[0])} className="row" style={{ gap: 8 }}><Icon name="phone" size={16} /> {site.phones[0]}</a>
          <a href={`mailto:${site.email}`} className="row" style={{ gap: 8, flexWrap: "nowrap" }}><Icon name="mail" size={16} /> <span>contact@<wbr />amolexdigitaltech.com</span></a>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="row" style={{ gap: 8, flexWrap: "nowrap", alignItems: "flex-start" }}><Icon name="pin" size={16} /> {site.addressShort}</a>
          <div style={{ marginTop: 6 }}><SocialLinks tone="dark" size={16} compact /></div>
        </div>
        <div className="stack" style={{ gap: 10 }}>
          <p className="xt-foot-h">X TAP</p>
          <Link href="/#how">How it works</Link>
          <Link href="/#price">Price</Link>
          <Link href="/demo">Demo</Link>
          <Link href="/#order">Order</Link>
          <Link href="/privacy">Privacy</Link>
        </div>
      </div>
      <div className="container xt-foot-bottom">
        <span>© {new Date().getFullYear()} {site.company}. All rights reserved.</span>
      </div>
    </footer>
  );
}
