"use client";
import { useEffect, useState } from "react";
import { site, waLink } from "@/data/site";
import WhatsAppIcon from "./WhatsAppIcon";

const pills = [
  { id: "top", label: "Home", href: "#top" },
  { id: "collection", label: "Collection", href: "#collection" },
  { id: "showroom", label: "Showroom", href: "#showroom" },
];
const menu = [
  { href: "#top", label: "Home" },
  { href: "#collection", label: "Collection" },
  { href: "#ranges", label: "Ranges" },
  { href: "#showroom", label: "Showroom" },
  { href: "#why-us", label: "Why us" },
  { href: "#visit", label: "Visit" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("top");
  const [onDark, setOnDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = ["top", "collection", "ranges", "showroom"];
    const update = () => {
      let cur = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) cur = id;
      }
      setActive(cur === "ranges" ? "collection" : cur);
      const dark = [...document.querySelectorAll("[data-theme='dark']")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 36 && r.bottom >= 36;
      });
      setOnDark(dark);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [open]);

  const light = onDark && !open; // white text on dark sections
  const tone = light ? "text-white" : "text-walnut";
  const ring = light ? "border-white/30 hover:bg-white hover:text-walnut" : "border-walnut/25 hover:bg-walnut hover:text-white";

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="relative mx-auto flex h-[72px] w-full max-w-[1800px] items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#top" onClick={() => setOpen(false)} aria-label={`${site.name} home`} className={`pointer-events-auto flex items-center gap-2.5 transition-colors ${open ? "text-white" : tone}`}>
            <span className="flex h-8 w-8 items-center justify-center rounded-[10px] border-2 border-current font-display text-[10px] font-bold tracking-tight">{site.short}</span>
            <span className="font-display text-lg font-medium tracking-tight">rajshree</span>
          </a>

          <nav aria-label="Main" className="pointer-events-auto absolute left-1/2 top-3.5 hidden -translate-x-1/2 md:block">
            <ul className="flex gap-0.5 rounded-full bg-walnut p-1 ring-1 ring-white/20">
              {pills.map((p) => (
                <li key={p.id}>
                  <a href={p.href} aria-current={active === p.id ? "true" : undefined} className={`block rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] transition ${active === p.id ? "bg-white text-walnut" : "text-white/60 hover:text-white"}`}>
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
            <a href={`tel:${site.phoneTel}`} aria-label={`Call ${site.phoneDisplay}`} className={`hidden h-9 w-9 items-center justify-center rounded-full border transition sm:flex ${open ? "border-white/30 text-white" : `${tone} ${ring}`}`}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg>
            </a>
            <a href={waLink("Hello Rajshree Furniture, I would like to know more about your furniture.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp us" className={`hidden h-9 w-9 items-center justify-center rounded-full border transition sm:flex ${open ? "border-white/30 text-white" : `${tone} ${ring}`}`}>
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <a href="#contact" className={`hidden text-sm font-medium transition-colors sm:block ${open ? "text-white" : tone}`}>Contact</a>
            <button type="button" onClick={() => setOpen((v) => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu" className={`flex h-10 w-10 items-center justify-center rounded-full ring-1 transition ${light || open ? "bg-white text-walnut ring-white/30" : "bg-walnut text-white ring-walnut"}`}>
              <span className="relative block h-2.5 w-4">
                <span className={`absolute left-0 h-0.5 w-4 rounded bg-current transition ${open ? "top-1 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-4 rounded bg-current transition ${open ? "top-1 -rotate-45" : "top-2"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" aria-hidden={!open} className={`fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 text-white transition duration-500 ${open ? "visible opacity-100" : "invisible opacity-0"}`}>
        <ul>
          {menu.map((m, i) => (
            <li key={m.href} className="overflow-hidden border-b border-white/10">
              <a href={m.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-3 font-display text-5xl font-medium tracking-tight transition hover:pl-2 sm:text-6xl">
                {m.label.toLowerCase()}
                <span className="text-xs text-white/40">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-sm text-white/70">
          <p>{site.address.line}</p>
          <p className="mt-1">{site.hours.label}</p>
          <a href={`tel:${site.phoneTel}`} tabIndex={open ? 0 : -1} className="mt-3 inline-block text-lg font-medium text-white">{site.phoneDisplay}</a>
        </div>
      </div>
    </>
  );
}
