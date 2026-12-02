import {
  Hero,
  TrustBar,
  WindowsSection,
  SidingSection,
} from "@/features/landing";
import { InspectionSection } from "@/features/lead-form";

export default function Home() {
  return (
      <main>
        <Hero />
        <TrustBar />
        <WindowsSection />
        <SidingSection />
        <InspectionSection />
      </main>
  );
}
