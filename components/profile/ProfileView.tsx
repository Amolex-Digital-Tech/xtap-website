import Image from "next/image";
import { Icon } from "@/components/Icon";
import { BRANDS } from "@/components/Social";
import type { Profile } from "@/lib/profiles";
import { site, tel } from "@/lib/site";
import { ShareButton } from "./ShareButton";

const Brand = ({ k }: { k: string }) => <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">{BRANDS[k]}</svg>;
const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

/** The page a customer sees after tapping an X TAP card. */
export function ProfileView({ p, sample = false }: { p: Profile; sample?: boolean }) {
  if (!p.active) {
    return (
      <main className="pf pf-off">
        <div className="pf-off-box">
          <p className="pf-name" style={{ color: "var(--ink)" }}>This card is not active</p>
          <p>If you found this card, please contact {site.name}.</p>
          <a className="pf-save" href={tel(site.phones[0])}><Icon name="phone" size={20} /> Call {site.phones[0]}</a>
        </div>
      </main>
    );
  }

  const actions = [
    p.phone && { label: "Call", href: tel(p.phone), icon: <Icon name="phone" size={24} /> },
    p.whatsapp && { label: "WhatsApp", href: `https://wa.me/${p.whatsapp}`, icon: <Icon name="msg" size={24} />, ext: true },
    p.telegram && { label: "Telegram", href: p.telegram, icon: <Brand k="telegram" />, ext: true },
    p.email && { label: "Email", href: `mailto:${p.email}`, icon: <Icon name="mail" size={24} /> },
    p.website && { label: "Website", href: p.website, icon: <Icon name="globe" size={24} />, ext: true },
    ...(p.socials ?? []).map((s) => ({ label: s.name, href: s.href, icon: <Brand k={s.icon} />, ext: true })),
  ].filter(Boolean) as { label: string; href: string; icon: React.ReactNode; ext?: boolean }[];

  return (
    <main className="pf">
      <div className="pf-col">
        <header className="pf-head">
          {sample && <p className="pf-sample">Demo profile</p>}
          <div className="pf-id">
            {p.photo ? (
              <Image className="pf-photo" src={p.photo} alt={`Photo of ${p.name}`} width={192} height={192} priority />
            ) : (
              <span className="pf-photo pf-initials" aria-hidden="true">{p.logo ? <Image src={p.logo} alt="" width={600} height={224} /> : initials(p.name)}</span>
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
              <h1 className="pf-name">{p.name}</h1>
              {p.title && <p className="pf-role">{p.title}</p>}
              {p.company && p.company !== p.name && <p className="pf-role">{p.company}</p>}
            </div>
            {p.logo && p.photo && (
              <span className={`pf-logo${p.logoOnDark ? " dark" : ""}`}><Image src={p.logo} alt={`${p.company ?? ""} logo`} width={600} height={224} /></span>
            )}
          </div>
        </header>

        <section className="pf-body" aria-label="Contact options">
          <div className="pf-grid">
            {actions.map((a) => (
              <a key={a.label} className="pf-item" href={a.href} {...(a.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="pf-ico">{a.icon}</span>{a.label}
              </a>
            ))}
          </div>

          {p.address && (
            <a className="pf-map" href={p.mapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.address)}`} target="_blank" rel="noopener noreferrer">
              <span className="pf-pin"><Icon name="pin" size={22} /></span>
              <span className="pf-map-text"><b>Office location</b>{p.address}</span>
            </a>
          )}

          <p className="pf-made">Made with <a href={site.url}>X TAP by Amolex</a></p>
        </section>

        <div className="pf-bar">
          <ShareButton title={p.name} className="pf-btn ghost"><Icon name="send" size={18} /> Share</ShareButton>
          <a className="pf-btn" href={`/p/${p.slug}/contact.vcf`} download={`${p.name}.vcf`}><Icon name="users" size={18} /> Save Contact</a>
        </div>
      </div>
    </main>
  );
}
