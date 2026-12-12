# Rajshree Furniture website

Next.js (App Router) + TypeScript + Tailwind CSS.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production check
```

## What to edit (no component changes needed)
| File | What it controls |
|---|---|
| `data/site.ts` | Name, phone, WhatsApp, address, hours, map pin, about text, social links |
| `data/hero.ts` | The floating pictures in the first screen, plus the "made your way" and "ideas for every room" pictures |
| `data/categories.ts` | The 6 range cards and the scrolling range names |
| `data/products.ts` | The collection viewer (name, range, description, photo) |
| `data/testimonials.ts` | Add REAL reviews. The section stays hidden on the live site until you do |

Photos go in `public/images/...`. Image sizes: product photos work best at 1000 px wide or more.

### Better hero (floating furniture look)
The first screen shows photos on rounded cards. For furniture that floats directly over the big "rajshree" name,
use transparent PNG cut-outs of each piece, save them in `public/images/hero/`, then in `data/hero.ts` point `src` to them and add `cutout: true`.

## Environment variables (optional)
- `NEXT_PUBLIC_SITE_URL`: your live address (SEO, sitemap, social preview)
- `NEXT_PUBLIC_FORMSPREE_ID`: send enquiries to your email via Formspree. If empty, the form opens WhatsApp with the message pre-filled.

## Deploy: GitHub → Vercel
1. Create an empty repo on github.com.
2. Upload the files INSIDE this folder (`app`, `components`, `data`, `public`, `package.json` ...) to the top level of the repo.
3. On vercel.com: Add New → Project → import the repo. Leave Root Directory empty. Framework preset: Next.js. Deploy.
4. Custom domain: Project → Settings → Domains.
