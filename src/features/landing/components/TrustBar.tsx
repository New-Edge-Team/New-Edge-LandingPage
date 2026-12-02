import { CalendarDays, Folder, ShieldCheck, House } from "lucide-react";

const items = [
  { icon: CalendarDays, top: "Serving Illinois", bottom: "Since 2006" },
  { icon: Folder, top: "Free", bottom: "Inspections" },
  { icon: ShieldCheck, top: "Insurance claim", bottom: "assistance" },
  { icon: House, top: "9,000+", bottom: "roofs restored" },
];

export function TrustBar() {
  return (
    <section aria-label="Why homeowners choose us" className="bg-brand-forest">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4 md:py-10">
        {items.map(({ icon: Icon, top, bottom }) => (
          <li key={top} className="flex items-center gap-3 text-white">
            <Icon
              aria-hidden
              strokeWidth={1.5}
              className="size-8 shrink-0 text-brand-lime md:size-9"
            />
            <span className="text-base font-semibold leading-snug md:text-lg">
              {top}
              <br />
              {bottom}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
