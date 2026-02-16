import { HeroSection } from "@/components/wedding/hero-section";
import { Countdown } from "@/components/wedding/countdown";
import { DetailsSection } from "@/components/wedding/details-section";
import { RsvpSection } from "@/components/wedding/rsvp-section";
import { Footer } from "@/components/wedding/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <Countdown />
      <DetailsSection />
      <RsvpSection />
      <Footer />
    </main>
  );
}
