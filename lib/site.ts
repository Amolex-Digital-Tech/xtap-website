// Everything about the X TAP website in one place.
// X TAP is a product of Amolex Digital Tech.

export const site = {
  name: "X TAP by Amolex",
  url: "https://xtap.amolexdigitaltech.com",
  company: "Amolex Digital Tech",
  companyUrl: "https://www.amolexdigitaltech.com",
  email: "contact@amolexdigitaltech.com",
  phones: ["+251 987 199 362", "+251 907 192 311", "+251 974 238 620"],
  phoneMain: "+251987199362",
  address: "Amhara Bank HQ Building (ORDA Building), 15th Floor, Legehar, Addis Ababa, Ethiopia",
  addressShort: "ORDA Building, 15th Floor, Legehar",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Amhara+Bank+Headquarters+ORDA+Building%2C+Legehar%2C+Addis+Ababa",
  /** WhatsApp chat with the order message filled in. */
  whatsappOrder: "https://wa.me/251987199362?text=Hello%2C%20I%20want%20to%20order%20X%20TAP%20cards.",
};

/** Turns "+251 987 199 362" into a working "tel:+251987199362" link. */
export const tel = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

// Amolex social media pages. Only profiles confirmed as Amolex's own are listed.
// TODO: add Instagram, TikTok and Telegram once the correct links are confirmed.
export const socials = [
  { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/profile.php?id=61564791870925" },
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/107979125/" },
] as const;
