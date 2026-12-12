import Image from "next/image";
import { finishes } from "@/data/hero";
import Reveal from "./Reveal";

export default function Finishes() {
  return (
    <section id="finishes" className="pb-20 sm:pb-28">
      <div className="wrap">
        <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="tag">04 / custom orders</p>
            <h2 className="h2 mt-5">made your way</h2>
          </div>
          <p className="max-w-xs text-sm text-walnut-soft">Choose the wood, fabric and finish you like. We can make furniture to your size and style.</p>
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {finishes.map((f, i) => (
            <li key={f.title} className={i === 1 ? "md:mt-14" : i === 2 ? "md:mt-5" : ""}>
              <Reveal delay={i * 100}>
                <figure className="rounded-[1.75rem] bg-cream-card p-3 shadow-[0_20px_50px_-30px_rgba(20,18,16,0.4)]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.3rem]">
                    <Image src={f.src} alt={f.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <figcaption className="px-2 pb-2 pt-4">
                    <p className="font-display text-xl font-medium tracking-tight">{f.title}</p>
                    <p className="mt-1 text-sm text-walnut-soft">{f.text}</p>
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
