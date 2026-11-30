import type { Metadata } from "next";

import { ImportSaved } from "./import-saved";

export const metadata: Metadata = { title: "One moment", robots: { index: false, follow: false } };

export default function ImportPage() {
  return <ImportSaved />;
}
