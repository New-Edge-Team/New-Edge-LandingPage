import Image from "next/image";
import { CtaButtons } from "./CtaButtons";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[680px] items-center overflow-hidden md:min-h-[780px] lg:min-h-[calc(100svh_-_125px)]">
        <Image
            src="/images/hero.webp"
            alt="Two-story home with blue siding and new windows at dusk"
            fill
            priority
            sizes="(max-width: 1023px) 1400px, 100vw"
            quality={85}
            className="-z-20 object-cover object-[65%_center] lg:object-center"
        />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/75 via-black/40 to-transparent" />

      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="max-w-xl text-white">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Your home deserves better.
            <br />
            We make it happen.
          </h1>
          <p className="mt-4 font-medium text-white/90">
            New Edge Improvement installs high-quality windows and siding for
            homeowners who want the job done right. We have served your
            community since 2006 and treat every project like it&rsquo;s our
            own home.
          </p>
          <CtaButtons align="start" className="mt-8" />
        </div>
      </div>
    </section>
  );
}
