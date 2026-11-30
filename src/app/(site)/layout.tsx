import { SiteFooter } from "@/components/site-footer";
import { PreviewProvider } from "@/components/preview-sheet";
import { SiteHeader } from "@/components/site-header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <PreviewProvider>
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </div>
    </PreviewProvider>
  );
}
