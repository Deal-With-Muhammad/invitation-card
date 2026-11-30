import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      /** An app launcher web component (no longer shown on this site). */
      "dwm-apps": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { current?: string };
    }
  }
}
