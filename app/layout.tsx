import type { Metadata, Viewport } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/cinzel";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "X TAP NFC Business Cards in Addis Ababa | X TAP by Amolex", template: "%s | X TAP by Amolex" },
  description: "X TAP NFC business cards for companies in Addis Ababa. One tap opens your page and saves your contact. One payment, no yearly fee. From 5,000 birr per card.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0e3e2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
