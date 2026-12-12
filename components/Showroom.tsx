import Image from "next/image";
import { site } from "@/data/site";
import Reveal from "./Reveal";

export default function Showroom() {
  return (
    <section id="showroom" className="pb-20 sm:pb-28">
      <div className="wrap">
        <Reveal>
          <div className="grid overflow-hidden rounded-[2rem] md:grid-cols-[1fr_1.05fr]">
            <div className="relative min-h-[360px] bg-cream-deep md:min-h-[560px]">
              <Image src="/images/products/rattan-accent-chair.jpg" alt="Rattan accent chair in a bright living room" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
              <div className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-xs font-medium text-walnut backdrop-blur">
                Rattan Accent Chair <span className="text-walnut-soft">· Sofas</span>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-10 bg-clay p-7 text-white sm:p-10 lg:p-14">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/60">03 / our showroom</p>
                <p className="mt-6 font-display text-[clamp(1.7rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.02em]">{site.about[0]}</p>
              </div>
              <div className="flex items-end justify-between gap-6">
                <p className="max-w-md text-sm leading-relaxed text-white/75">{site.about[1]}</p>
                <a href="#visit" aria-label="Plan your visit" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-clay transition hover:bg-walnut hover:text-white">↗</a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
