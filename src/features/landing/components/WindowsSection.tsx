import Image from "next/image";
import { BenefitList } from "./BenefitList";
import { CtaButtons } from "./CtaButtons";
import { windowsBenefits } from "../data/content";

export function WindowsSection() {
  return (
    <section aria-labelledby="windows-title" className="bg-brand-mist">
      <div className="relative">
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-14 pb-8 md:py-28">
          <div className="md:w-[55%]">
            <h2
              id="windows-title"
              className="text-4xl font-bold leading-tight text-black md:text-[2.75rem]"
            >
              New windows. Lower bills.
              <br />
              Better comfort.
            </h2>
            <p className="mt-4 max-w-md font-medium leading-relaxed">
              Old or damaged windows let air escape, drive up your energy
              bills, and make rooms harder to heat or cool. At New Edge
              Improvement, we install windows that seal properly, reduce noise,
              and hold up through every season. You pick the style that fits
              your home and we handle everything from the first measurement to
              the final cleanup.
            </p>
          </div>
        </div>

        <div className="relative h-72 md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-1/2">
          <Image
            src="/images/windows.webp"
            alt="Bright room with three new white double-hung windows"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-brand-mist via-transparent to-transparent md:bg-linear-to-r md:via-brand-mist/30" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <BenefitList items={windowsBenefits} />
        <CtaButtons className="mt-10" />
      </div>
    </section>
  );
}
