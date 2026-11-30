import { LandingPage, landingMetadata } from "@/components/landing-page";

export const metadata = landingMetadata("housewarming-invitation");

export default function Page() {
  return <LandingPage slug="housewarming-invitation" />;
}
