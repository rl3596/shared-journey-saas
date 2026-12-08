import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isLandingPageEnabled } from "@/lib/flags";
import LandingHeader from "@/components/landing/landing-header";
import LandingHero from "@/components/landing/landing-hero";
import FeatureTour from "@/components/landing/feature-tour";
import PrivacySection from "@/components/landing/privacy-section";
import SignupCta from "@/components/landing/signup-cta";
import LandingFooter from "@/components/landing/landing-footer";

const TITLE = "Remember — a shared journal for the people you keep";
const DESCRIPTION =
  "A private Space for couples, families and close friends: a timeline of milestones, a map of everywhere you’ve been, a schedule across time zones, and notes that arrive live.";

export const metadata: Metadata = {
  // Vercel serves the bare domain and redirects www to it, so the canonical
  // and Open Graph URLs must use the bare domain too.
  metadataBase: new URL("https://letsremember.app"),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Remember",
    title: TITLE,
    description: DESCRIPTION,
  },
};

/**
 * Public landing page. Signed-in users never see it — the proxy sends them to
 * /home — and the LANDING_PAGE_ENABLED flag can switch it off entirely.
 */
export default function LandingPage() {
  // The proxy already keeps visitors off "/" when the flag is off; this is a
  // second line of defence.
  if (!isLandingPageEnabled()) redirect("/login");

  return (
    <>
      <LandingHeader />
      <main>
        <LandingHero />
        <FeatureTour />
        <PrivacySection />
        <SignupCta />
      </main>
      <LandingFooter />
    </>
  );
}
