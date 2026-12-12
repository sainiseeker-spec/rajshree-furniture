"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { heroItems, type HeroItem } from "@/data/hero";
import { site, waLink } from "@/data/site";
import WhatsAppIcon from "./WhatsAppIcon";

function Piece({
  item, className, depth, speed, rot, delay, sizes, priority, spin,
}: {
  item: HeroItem; className: string; depth: number; speed: number; rot: number; delay: number; sizes: string; priority?: boolean; spin?: boolean;
}) {
  // Moves with the scroll and the pointer. `spin` also turns the piece around its vertical axis.
  const transform = `translate3d(calc(var(--mx,0) * ${-depth}px), calc(var(--p,0) * ${speed}px + var(--my,0) * ${-depth * 0.6}px), 0) ${
    spin ? "rotateY(calc(-12deg + var(--p,0) * 46deg + var(--mx,0) * 8deg)) rotateX(calc(var(--my,0) * -3deg))" : `rotate(${rot}deg)`
  }`;
  return (
    <div className={`absolute animate-pop ${className}`} style={{ animationDelay: `${delay}ms` }}>
      <div className="h-full w-full will-change-transform" style={{ transform }}>
        <div className="h-full w-full animate-float" style={{ animationDelay: `${delay}ms` }}>
          <div className={`relative h-full w-full ${item.cutout ? "" : "overflow-hidden rounded-[1.4rem] shadow-[0_40px_70px_-25px_rgba(20,18,16,0.5)] md:rounded-[2rem]"}`}>
            <Image src={item.src} alt={item.alt} fill sizes={sizes} priority={priority} className={item.cutout ? "object-contain" : "object-cover"} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, mx = 0, my = 0;
    const apply = () => {
      raf = 0;
      const el = root.current;
      if (!el) return;
      el.style.setProperty("--p", Math.min(1, window.scrollY / window.innerHeight).toFixed(3));
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const move = (e: PointerEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
      req();
    };
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("scroll", req);
      window.removeEventListener("pointermove", move);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-cream pt-[84px]">
      <h1 className="relative z-0 select-none text-center font-display text-[min(21vw,320px,32svh)] font-semibold leading-[0.82] tracking-[-0.06em] text-walnut animate-rise">
        rajshree
        <span className="sr-only"> Furniture, Jaipur</span>
      </h1>

      {/* Floating furniture, overlapping the wordmark */}
      <div className="relative z-10 -mt-[3vw] min-h-[330px] flex-1 [perspective:1400px]" aria-hidden="false">
        <Piece item={heroItems.farLeft} className="-left-[7vw] top-[6%] hidden h-[34%] w-[15vw] md:block" depth={14} speed={-40} rot={-5} delay={500} sizes="15vw" />
        <Piece item={heroItems.left} className="left-[3%] top-[44%] h-[40%] w-[27vw] md:left-[8%] md:top-[30%] md:h-[58%] md:w-[15vw]" depth={22} speed={-70} rot={-6} delay={350} sizes="(min-width: 768px) 15vw, 27vw" />
        <Piece item={heroItems.center} className="inset-x-0 mx-auto top-[2%] aspect-[4/3] w-[min(76vw,70svh)] md:w-[min(40vw,640px,58svh)]" depth={8} speed={-20} rot={0} delay={150} sizes="(min-width: 768px) 40vw, 76vw" priority spin />
        <Piece item={heroItems.right} className="right-[3%] top-[8%] h-[44%] w-[24vw] md:right-[9%] md:top-[2%] md:h-[66%] md:w-[12vw]" depth={20} speed={-60} rot={5} delay={450} sizes="(min-width: 768px) 12vw, 24vw" />
        <Piece item={heroItems.farRight} className="-right-[6vw] top-[52%] hidden h-[32%] w-[14vw] md:block" depth={12} speed={-30} rot={6} delay={600} sizes="14vw" />
      </div>

      <div className="wrap relative z-20 grid items-end gap-5 pb-7 pt-3 md:grid-cols-3 md:pb-9">
        <div className="order-2 flex items-center gap-3 md:order-1">
          <a href="#collection" className="group flex items-center gap-1.5 rounded-full bg-walnut py-1.5 pl-5 pr-1.5 text-sm font-medium text-white transition hover:bg-clay">
            Shop the collection
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 transition group-hover:bg-white group-hover:text-walnut">↗</span>
          </a>
          <a href={waLink("Hello Rajshree Furniture, I would like to visit your showroom.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-medium">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-walnut/20 bg-white"><WhatsAppIcon className="h-4 w-4" /></span>
            <span className="hidden sm:inline">WhatsApp us</span>
          </a>
        </div>
        <div className="order-1 text-center md:order-2">
          <p className="text-base font-medium sm:text-lg">Furniture for every room of your home.</p>
          <p className="mt-1 text-xs text-walnut-soft sm:text-sm">
            Sofas, beds, dining sets and more. <span className="font-semibold text-walnut">Sirsi Road, Jaipur.</span>
          </p>
        </div>
        <div className="order-3 hidden items-center justify-end gap-3 md:flex md:pr-16">
          <div className="text-right">
            <p className="font-display text-2xl font-medium leading-none tracking-tight">{site.hours.label}</p>
            <p className="mt-1 text-[11px] leading-tight text-walnut-soft">Showroom hours</p>
          </div>
        </div>
      </div>
    </section>
  );
}
