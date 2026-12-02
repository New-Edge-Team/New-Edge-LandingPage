import { LeadForm } from "./LeadForm";
import { siteConfig } from "@/shared/config/site";

export function InspectionSection() {
  return (
    <section
      id="inspection"
      aria-labelledby="inspection-title"
      className="scroll-mt-4 bg-brand-forest"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1fr_1.4fr] md:items-center md:py-24">
        <div className="text-white">
          <h2 id="inspection-title" className="text-4xl font-bold leading-tight">
            Get your free inspection.
          </h2>
          <p className="mt-4 font-medium text-white/85">
            Tell us about your home and we&rsquo;ll call you to schedule a visit.
            No cost, no obligation.
          </p>
          <p className="mt-6 font-medium text-white/85">
            Prefer to talk now?{" "}
            <a
              href={siteConfig.phoneHref}
              className="font-semibold text-brand-lime underline underline-offset-4"
            >
              Call {siteConfig.phoneDisplay}
            </a>
          </p>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
