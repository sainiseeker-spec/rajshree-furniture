import { categories } from "@/data/categories";
import { waLink } from "@/data/site";
import PhotoBox from "./PhotoBox";
import Reveal from "./Reveal";

export default function Categories() {
  return (
    <section id="ranges" className="py-20 sm:py-28">
      <div className="wrap">
        <Reveal>
          <p className="tag">02 / shop by range</p>
          <h2 className="h2 mt-5">find the right piece for every room</h2>
        </Reveal>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {categories.map((c, i) => (
            <li key={c.name}>
              <Reveal delay={(i % 3) * 90}>
                <a href={waLink(`Hello Rajshree Furniture, I am interested in ${c.name}.`)} target="_blank" rel="noopener noreferrer" className="group relative block overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]">
                  <PhotoBox src={c.image} alt={c.name} icon={c.icon} tone={i} className="aspect-[4/5]" />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-white sm:p-7">
                    <div>
                      <h3 className="font-display text-xl font-medium leading-tight tracking-tight sm:text-4xl">{c.name.toLowerCase()}</h3>
                      <p className="mt-1 hidden text-sm text-white/75 sm:block">{c.blurb}</p>
                    </div>
                    <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-walnut transition group-hover:bg-clay group-hover:text-white sm:h-11 sm:w-11">↗</span>
                  </div>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
