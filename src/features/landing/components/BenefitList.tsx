import type { Benefit } from "../data/content";

export function BenefitList({ items }: { items: Benefit[] }) {
  return (
    <ol className="grid gap-8 md:grid-cols-3">
      {items.map((item, i) => (
        <li key={item.title} className="flex gap-2">
          <span className="text-lg font-bold text-brand-lime">{i + 1}.</span>
          <div>
            <h3 className="text-lg font-semibold text-black">{item.title}</h3>
            <p className="mt-1 max-w-xs text-sm font-medium leading-relaxed">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}
