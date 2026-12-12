import { site } from "@/data/site";

const quick = [
  ["#collection", "Collection"],
  ["#ranges", "Ranges"],
  ["#showroom", "Showroom"],
  ["#visit", "Visit us"],
  ["#contact", "Enquiry"],
];

export default function Footer() {
  const social = Object.entries(site.social).filter(([, url]) => url);
  return (
    <footer data-theme="dark" className="overflow-hidden bg-ink text-white/70">
      <div className="wrap grid gap-10 pt-16 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-medium tracking-tight text-white">{site.name}</p>
          <p className="mt-3 max-w-xs text-sm">{site.tagline}.</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Quick links</p>
          <ul className="mt-4 space-y-2 text-sm">
            {quick.map(([href, label]) => (<li key={href}><a href={href} className="hover:text-white">{label}</a></li>))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Contact</p>
          <address className="mt-4 space-y-2 text-sm not-italic">
            <p>{site.address.line}</p>
            <p>{site.hours.label}</p>
            <p><a href={`tel:${site.phoneTel}`} className="hover:text-white">{site.phoneDisplay}</a></p>
          </address>
          {social.length > 0 && (
            <ul className="mt-4 flex gap-4 text-sm capitalize">
              {social.map(([name, url]) => (<li key={name}><a href={url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">{name}</a></li>))}
            </ul>
          )}
        </div>
      </div>
      <p aria-hidden="true" className="select-none whitespace-nowrap text-center font-display text-[24vw] font-semibold leading-[0.8] tracking-[-0.06em] text-white/[0.06]">rajshree</p>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/40">© {new Date().getFullYear()} {site.name}. All rights reserved.</div>
    </footer>
  );
}
