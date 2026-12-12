import Image from "next/image";
import { rooms } from "@/data/hero";
import Reveal from "./Reveal";

export default function Rooms() {
  return (
    <section id="rooms" className="pb-20 sm:pb-28">
      <div className="wrap">
        <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="tag">05 / inspiration</p>
            <h2 className="h2 mt-5">ideas for every room</h2>
          </div>
          <p className="max-w-xs text-sm text-walnut-soft">Get a feel for how our furniture looks at home, then come and see it in person.</p>
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3 md:items-start">
          {rooms.map((r, i) => (
            <li key={r.label} className={i === 1 ? "md:-mt-6" : i === 2 ? "md:mt-10" : "md:mt-4"}>
              <Reveal delay={i * 100}>
                <figure>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem]">
                    <Image src={r.src} alt={r.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition duration-700 hover:scale-105" />
                  </div>
                  <figcaption className="mt-3 text-xs text-walnut-soft">
                    <span className="font-semibold text-walnut">Room 0{i + 1}</span> · {r.label}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
