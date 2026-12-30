import { getProfile, profiles, toVCard } from "@/lib/profiles";
import { site } from "@/lib/site";

// "Save Contact": a vCard the phone opens in its contacts app.
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return profiles.filter((p) => p.active).map((p) => ({ slug: p.slug }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const p = getProfile((await params).slug);
  if (!p || !p.active) return new Response("Not found", { status: 404 });
  const file = p.name.replace(/[^\w\- ]+/g, "").trim() || "contact";
  return new Response(toVCard(p, `${site.url}/p/${p.slug}`), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${file}.vcf"`,
      "Cache-Control": "public, max-age=300",
    },
  });
}
