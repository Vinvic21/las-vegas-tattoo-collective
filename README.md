# Las Vegas Tattoo Collective LLC at Sick One Tattoo website

React 18 + Vite 5, plain CSS (claymorphism), no routing and no extra UI libraries.
Single page with anchor navigation, so it loads directly on any static host.

## Run locally
```bash
npm install
npm run dev        # development server
npm run build      # production build into dist/
npm run preview    # serve dist/ locally
```

## Deploy (Vercel or Cloudflare Pages)
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Environment variables: none
- No redirects or rewrites are needed (there is no client-side routing).

## After deployment
1. Open the live HTTPS URL and check the page, every nav link, the tel: link and the images.
2. Add the canonical tag to `index.html`: `<link rel="canonical" href="https://YOUR-DOMAIN/" />`
   and, optionally, `"url": "https://YOUR-DOMAIN/"` in the JSON-LD. Add `og:url` too.
3. Optional `public/sitemap.xml` (one URL, the homepage) and a `Sitemap:` line in `robots.txt`.
4. Add the site in Google Search Console and verify ownership (DNS record or HTML tag).
5. In the Google Business Profile, add the URL under Website. Google decides on approval.

## Business details to verify with the owner
- Authorisation to publish this as the official website and to use all photos (client tattoos).
- "Open 24 hours" is from the Maps listing (holiday hours may differ). The structured data uses 00:00-23:59 for every day.
- The flash-tattoo special ($50 full colour, 14 Dec - 31 Jan) comes from the owner's Maps post. It shows only until `endsOn` in `src/data/businessInfo.js` (set to 2027-01-31, which assumes the year; confirm it, or delete `promo`).
- Prices from customer reports on the listing are not shown.
- No photos of the shop were supplied, so there is no interior or exterior section and the hero uses a tattoo photo. Add real shop photos in `public/images/` when available.
- No website, email or social profile was supplied, so none is linked and there is no contact form.
- Artist names and "walk-in friendly" appear only in customer reviews, so they are not used.
- Photos left out on purpose: a duplicate of the parachute-skeleton piece, a name lettering piece, characters from a film, two small body-area tattoos and a cartoon dragon.
- Photos are low resolution; replace with originals in `public/images/` for sharper results.

## Edit content
All business facts, services and gallery items live in `src/data/businessInfo.js`.
The JSON-LD in `index.html` must be kept in step with that file by hand.
