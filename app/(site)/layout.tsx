import { XtapFooter } from "@/components/XtapFooter";
import { XtapHeader } from "@/components/XtapHeader";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <XtapHeader />
      <main>{children}</main>
      <XtapFooter />
    </>
  );
}
