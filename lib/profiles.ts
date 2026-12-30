import { site } from "./site";

// Customer profile pages: each X TAP card opens /p/<slug>.
// To add a customer, copy an entry, change the details and deploy.
// Lost card? Set active: false and the page stops showing the details.

export type Profile = {
  slug: string;
  active: boolean;
  name: string;
  title?: string;
  company?: string;
  /** Square photo in public/profiles/ (or the company logo for a company card). */
  photo?: string;
  /** Company logo in public/profiles/. */
  logo?: string;
  /** A company card rather than a person: saved as a company contact. */
  isCompany?: boolean;
  /** Logo drawn light on dark? Then it gets a dark tile. */
  logoOnDark?: boolean;
  phone?: string;
  /** WhatsApp number, digits only with country code, e.g. 251987199362 */
  whatsapp?: string;
  /** Telegram link, e.g. https://t.me/username */
  telegram?: string;
  email?: string;
  website?: string;
  address?: string;
  mapsUrl?: string;
  socials?: { name: string; icon: "facebook" | "instagram" | "linkedin" | "tiktok" | "telegram"; href: string }[];
};

export const profiles: Profile[] = [
  // The demo uses Amolex's own details, so "Save Contact" saves a real contact.
  {
    slug: "demo",
    active: true,
    isCompany: true,
    name: "Amolex Digital Tech",
    title: "Digital marketing and technology",
    company: "Amolex Digital Tech",
    logo: "/logo-light.png",
    logoOnDark: true,
    phone: site.phones[0],
    whatsapp: "251987199362",
    telegram: "https://t.me/+251987199362",
    email: site.email,
    website: site.companyUrl,
    address: site.address,
    mapsUrl: site.mapsUrl,
    socials: [
      { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/profile.php?id=61564791870925" },
      { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/107979125/" },
    ],
  },
];

export const getProfile = (slug: string) => profiles.find((p) => p.slug === slug);

const esc = (s = "") => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");

/** vCard 3.0 text for the phone's contacts app. */
export function toVCard(p: Profile, pageUrl: string) {
  const [first, ...rest] = p.name.split(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    p.isCompany ? "N:;;;;" : `N:${esc(rest.join(" "))};${esc(first)};;;`,
    p.isCompany && "X-ABShowAs:COMPANY",
    `FN:${esc(p.name)}`,
    p.company && `ORG:${esc(p.company)}`,
    p.title && `TITLE:${esc(p.title)}`,
    p.phone && `TEL;TYPE=CELL,VOICE:${p.phone.replace(/[^\d+]/g, "")}`,
    p.email && `EMAIL;TYPE=INTERNET:${p.email}`,
    p.website && `URL:${p.website}`,
    p.address && `ADR;TYPE=WORK:;;${esc(p.address)};;;;`,
    `NOTE:${esc(`Saved from X TAP: ${pageUrl}`)}`,
    "END:VCARD",
  ].filter(Boolean);
  return lines.join("\r\n") + "\r\n";
}
