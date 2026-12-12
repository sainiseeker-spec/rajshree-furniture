"use client";
import { useEffect, useRef, useState } from "react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { site } from "@/data/site";

const hours = Number(site.hours.closes.slice(0, 2)) - Number(site.hours.opens.slice(0, 2));

const stats = [
  { value: categories.length, label: "product ranges" },
  { value: products.length, label: "featured pieces" },
  { value: hours, label: `hours open each day (${site.hours.label})` },
];

function Count({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(to); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setN(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{n}</>;
}

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} data-theme="dark" aria-label="Rajshree Furniture at a glance" className="bg-ink py-20 text-white sm:py-28">
      <div className="wrap">
        <dl className="grid gap-12 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-display text-[clamp(4rem,9vw,8rem)] font-semibold leading-none tracking-[-0.05em]"><Count to={s.value} run={run} /></dd>
              <dt className="mt-3 max-w-[14rem] text-sm text-white/50">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
