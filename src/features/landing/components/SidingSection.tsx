import Image from "next/image";
import { BenefitList } from "./BenefitList";
import { CtaButtons } from "./CtaButtons";
import { sidingBenefits } from "../data/content";

export function SidingSection() {
  return (
    <section aria-labelledby="siding-title" className="bg-white">
      <div className="relative">
        <div className="relative z-10 mx-auto max-w-6xl px-6 pt-14 pb-8 md:py-24">
          <div className="md:ml-auto md:w-1/2 md:pl-6">
            <h2
              id="siding-title"
              className="text-4xl font-bold leading-tight text-black md:text-[2.75rem]"
            >
              New siding that
              <br />
              protects your home.
            </h2>
            <p className="mt-4 font-medium leading-relaxed">
              Your siding is the first line of defense against wind, rain, and
              moisture. When it cracks, warps, or fades, water gets in and
              damage follows.
            </p>
            <p className="mt-3 font-medium leading-relaxed">
              At New Edge Improvement we install durable siding that keeps your
              home protected and looks sharp for years. We work with a range of
              styles and colors so the result matches what you actually want.
            </p>
          </div>
        </div>

        <div className="relative h-72 md:absolute md:inset-y-0 md:left-0 md:h-auto md:w-1/2">
          <Image
            src="/images/siding.webp"
            alt="Home exterior with new blue horizontal siding and stone base"
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-b from-white via-transparent to-transparent md:bg-linear-to-l md:via-white/30" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <BenefitList items={sidingBenefits} />
        <CtaButtons className="mt-10" />
      </div>
    </section>
  );
}
