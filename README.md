# Lomna Machine Products Ltd — Website

Multi-page marketing site for a precision custom machine shop (est. 1973) in Etobicoke, ON.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · shadcn/ui-style components · Framer Motion
**Design direction:** *Blueprint* (technical) — porcelain `#F2F5F9`, navy ink `#0F1A2B`, blueprint-blue accent `#1E6FD9`, deep-navy sections `#0E1A2C`; **Space Grotesk** (headings), **IBM Plex Sans** (body), **IBM Plex Mono** (kickers/labels). Small 4px radius, hairline rules, clean grid.

## Run it

```bash
cd lomna
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Pages

| Route | Page |
|-------|------|
| `/` | Home / Landing (hero, capabilities, why-us, featured work, process) |
| `/services` | Services & Capabilities + materials, industries, FAQ |
| `/about` | Company history since 1973, timeline, values, TSSA callout |
| `/work` | Gallery with category filter + lightbox |
| `/contact` | Click-to-call, address, hours, embedded map (no form) |

Plus auto-generated `sitemap.xml`, `robots.txt`, and LocalBusiness JSON-LD.

## 👉 Where to drop your assets

### 1. Logo
Currently a styled `LOMNA` wordmark placeholder. To use your real logo:
1. Put the file in `public/` (e.g. `public/logo.svg` or `public/logo.png`).
2. Edit `src/components/site/logo.tsx` — replace the placeholder markup with:
   ```tsx
   import Image from "next/image";
   <Image src="/logo.svg" alt="Lomna Machine Products Ltd" width={150} height={40} priority />
   ```

### 2. Hero background photo
The Home hero uses a full-bleed background photo (`public/hero-welding.jpg`, a
licensed placeholder of a welder). To use your own, drop a landscape/portrait
shop photo into `public/` and either overwrite `hero-welding.jpg` or update the
`src` in `src/components/site/hero.tsx`. Adjust `object-[center_42%]` there to
reframe which part of the photo shows.

### 3. Project / shop photos
1. Drop images into `public/work/` (e.g. `public/work/part-01.jpg`).
2. Open `src/lib/site.ts` and set the `src` on each `workItems` entry:
   ```ts
   { title: "Precision Turned Shafts", category: "Machining", src: "/work/part-01.jpg" },
   ```
   Any item without a `src` shows a blueprint placeholder, so you can add photos gradually.
3. The Home "Why Lomna" and Services capability images use the `<Media>` placeholder too — pass a `src` prop where they're used to swap them in.

### 4. Business details
All copy, phone, address, hours, nav, services, and FAQ live in **`src/lib/site.ts`** — edit there and every page updates. (Note: the email is a placeholder — set a real one.)

## Notes
- Colors and fonts are centralized as CSS variables in `src/app/globals.css` (`:root`) and wired via `src/app/layout.tsx`.
- Animations respect `prefers-reduced-motion`.
- Fully responsive; verified with no horizontal overflow down to 375px.
