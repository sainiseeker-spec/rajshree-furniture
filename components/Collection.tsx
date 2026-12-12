"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { waLink } from "@/data/site";

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function Collection() {
  const [filter, setFilter] = useState("All");
  const [idx, setIdx] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  const chips = ["All", ...categories.map((c) => c.name)].filter((n) => n === "All" || products.some((p) => p.category === n));
  const list = filter === "All" ? products : products.filter((p) => p.category === filter);
  const i = Math.min(idx, list.length - 1);
  const sel = list[i];

  const pick = (n: number) => {
    const next = (n + list.length) % list.length;
    setIdx(next);
    const c = rail.current?.children[next] as HTMLElement | undefined;
    if (c && rail.current) rail.current.scrollTo({ left: c.offsetLeft - rail.current.clientWidth / 2 + c.clientWidth / 2, behavior: "smooth" });
  };
  const changeFilter = (n: string) => {
    setFilter(n);
    setIdx(0);
    rail.current?.scrollTo({ left: 0 });
  };

  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (stage.current) stage.current.style.transform = `perspective(1200px) rotateY(${x * 7}deg) rotateX(${-y * 5}deg)`;
  };
  const untilt = () => {
    if (stage.current) stage.current.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
  };

  return (
    <section id="collection" data-theme="dark" className="bg-ink py-20 text-white sm:py-28">
      <div className="wrap">
        <p className="text-[11px] uppercase tracking-[0.18em] text-white/50">01 / the collection</p>
        <h2 className="h2 mt-5">our collection</h2>
        <p className="mt-5 text-sm text-white/50">Pick a piece to preview it.<span className="hidden md:inline"> Move your mouse over the picture to tilt it.</span></p>

        <div className="rail -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="group" aria-label="Filter by range">
          {chips.map((n) => (
            <button key={n} type="button" aria-pressed={filter === n} onClick={() => changeFilter(n)} className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${filter === n ? "border-white bg-white text-walnut" : "border-white/25 text-white/70 hover:border-white hover:text-white"}`}>
              {n}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,730px)] lg:gap-12">
          {/* Viewer */}
          <div>
            <div onPointerMove={tilt} onPointerLeave={untilt} className="relative [perspective:1200px]">
              <div ref={stage} className="transition-transform duration-300 ease-out will-change-transform" style={{ transform: "perspective(1200px)" }}>
                <div key={sel.name} className="relative h-[340px] animate-fade overflow-hidden rounded-[1.75rem] bg-white/5 sm:h-[440px] lg:h-[360px] xl:h-[400px]">
                  {sel.image && <Image src={sel.image} alt={sel.name} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" priority={i === 0} />}
                </div>
              </div>
            </div>
            <div key={`${sel.name}-info`} className="animate-fade pt-6">
              <h3 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{sel.name}</h3>
              <p className="mt-1.5 max-w-md text-sm text-white/55">{sel.category} · {sel.description}</p>
              <p className="mt-4 text-lg font-medium">Price on request</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a href={waLink(`Hello Rajshree Furniture, please share details and price of: ${sel.name}`)} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                  Enquire on WhatsApp
                </a>
                <div className="flex gap-2">
                  <button type="button" onClick={() => pick(i - 1)} aria-label="Previous piece" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:bg-white hover:text-walnut">←</button>
                  <button type="button" onClick={() => pick(i + 1)} aria-label="Next piece" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:bg-white hover:text-walnut">→</button>
                </div>
              </div>
            </div>
          </div>

          {/* Tall cards */}
          <div ref={rail} className="rail relative -mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" role="listbox" aria-label="Products">
            {list.map((p, n) => {
              const on = n === i;
              return (
                <button key={p.name} type="button" role="option" aria-selected={on} onClick={() => pick(n)} className={`flex h-[420px] w-[165px] shrink-0 snap-start flex-col rounded-[1.6rem] p-3.5 text-left text-walnut transition duration-300 sm:h-[450px] sm:w-[172px] ${on ? "bg-cream-deep" : "bg-white hover:-translate-y-1"}`}>
                  <span className="flex items-start justify-between gap-2">
                    <span className="font-display text-lg font-medium leading-tight tracking-tight">{p.name.toLowerCase()}</span>
                    <span className="text-[10px] text-walnut-soft">{pad(n)}</span>
                  </span>
                  <span className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-walnut-soft">{p.category.toLowerCase()} · {p.description}</span>
                  <span className="relative mt-3 flex-1 overflow-hidden rounded-2xl">
                    {p.image && <Image src={p.image} alt="" fill sizes="172px" className="object-cover" />}
                  </span>
                  <span className={`mx-auto mt-3 flex h-9 w-9 items-center justify-center rounded-full text-sm text-white transition ${on ? "bg-clay" : "bg-walnut"}`}>↗</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
