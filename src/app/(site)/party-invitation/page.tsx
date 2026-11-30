import { LandingPage, landingMetadata } from "@/components/landing-page";

export const metadata = landingMetadata("party-invitation");

export default function Page() {
  return <LandingPage slug="party-invitation" />;
}
