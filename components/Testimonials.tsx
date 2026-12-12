import { testimonials } from "@/data/testimonials";
import Reveal from "./Reveal";

export default function Testimonials() {
  const isProd = process.env.NODE_ENV === "production";
  const real = testimonials.filter((t) => !t.placeholder);
  // Placeholder reviews are only shown while developing, never on the live site.
  const list = isProd ? real : testimonials;
  if (list.length === 0) return null;

  return (
    <section id="reviews" className="pb-20 sm:pb-28">
      <div className="wrap">
        <Reveal>
          <p className="tag">07 / happy customers</p>
          <h2 className="h2 mt-5">what our customers say</h2>
        </Reveal>
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {list.map((t, i) => (
            <li key={`${t.name}-${i}`}>
              <Reveal delay={i * 100} className="h-full">
                <figure className="relative flex h-full min-h-[220px] flex-col justify-between rounded-[1.75rem] bg-cream-card p-7 shadow-[0_20px_50px_-30px_rgba(20,18,16,0.35)]">
                  {t.placeholder && <span className="absolute right-4 top-4 rounded bg-clay px-2 py-0.5 text-[10px] font-bold uppercase text-white">Sample, dev only</span>}
                  <blockquote className="font-display text-xl font-medium leading-snug tracking-tight">“{t.text}”</blockquote>
                  <figcaption className="mt-6 text-xs text-walnut-soft">{t.name}{t.place && ` · ${t.place}`}</figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
