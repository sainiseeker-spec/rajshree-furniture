import { categories } from "@/data/categories";

export default function Marquee() {
  return (
    <section aria-label="Our ranges" className="overflow-hidden border-y border-walnut/10 py-5">
      <div className="flex w-max animate-marquee font-display text-2xl font-medium tracking-tight sm:text-3xl">
        {[0, 1].map((k) => (
          <ul key={k} aria-hidden={k === 1} className="flex shrink-0 items-center gap-10 pr-10">
            {categories.map((c) => (
              <li key={c.name} className="flex items-center gap-10 whitespace-nowrap">
                {c.name.toLowerCase()}
                <span className="h-2 w-2 rounded-full bg-clay" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
