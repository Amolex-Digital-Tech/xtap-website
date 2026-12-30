import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfileView } from "@/components/profile/ProfileView";
import { getProfile, profiles } from "@/lib/profiles";

type Props = { params: Promise<{ slug: string }> };

// One page per card. Only slugs in lib/profiles.ts exist; anything else is a 404.
export const dynamicParams = false;
export function generateStaticParams() {
  return profiles.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProfile((await params).slug);
  if (!p) return {};
  return {
    title: p.active ? p.name : "Card not active",
    description: p.active ? [p.title, p.company].filter(Boolean).join(", ") : undefined,
    // Customers' pages are for people who tap the card, not for search engines.
    robots: { index: false, follow: false },
  };
}

export default async function ProfilePage({ params }: Props) {
  const p = getProfile((await params).slug);
  if (!p) notFound();
  return <ProfileView p={p} />;
}
