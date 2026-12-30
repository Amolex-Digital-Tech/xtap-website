import type { Metadata } from "next";
import { ProfileView } from "@/components/profile/ProfileView";
import { getProfile } from "@/lib/profiles";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Demo: the page your customers see",
  description: "Try X TAP: this is the page that opens when someone taps an X TAP card. Save the contact, call, or message on WhatsApp.",
  alternates: { canonical: "/demo" },
};

export default function Demo() {
  const p = getProfile("demo")!;
  return (
    <>
      <ProfileView p={p} sample />
      <a href={site.whatsappOrder} target="_blank" rel="noopener noreferrer" className="nfc-wa demo-wa">Order X TAP cards on WhatsApp</a>
    </>
  );
}
