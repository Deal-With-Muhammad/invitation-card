import { LandingPage, landingMetadata } from "@/components/landing-page";

export const metadata = landingMetadata("save-the-date");

export default function Page() {
  return <LandingPage slug="save-the-date" />;
}
