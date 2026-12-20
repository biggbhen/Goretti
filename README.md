# Creator website

A glossy, blue, multi-page brand site for a content creator: Home, About, Services, Work and Contact. Built with [Astro](https://astro.build) and plain CSS, following the "Sapphire Gloss" brand style guide.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Make it hers

Almost everything you need to change is in **`src/data/site.ts`**: name, email, social links, stats, services and prices, portfolio videos, brands and budget ranges. Text that only appears once (bio, FAQ) is in the page files under `src/pages/`.

- **Videos:** put `.mp4` files in `public/videos/` and poster images in `public/posters/`, then set `video` and `poster` on each item in `work`. The first item with a video also plays as the Home hero reel. Keep clips short (under 15 s) and compressed (under 5 MB) so the site stays fast.
- **Portrait:** add `public/images/portrait.jpg` and swap the placeholder in `src/pages/about.astro`.
- **Contact form:** create a free form at [Formspree](https://formspree.io) and paste its endpoint into `formEndpoint`. Until then the form opens an email draft.
- **Brand look:** colours, fonts, radii and shadows are CSS variables at the top of `src/styles/global.css`.

## Deploy

Import the repo into Vercel or Netlify. Build command `npm run build`, output folder `dist`. Then set `site` in `astro.config.mjs` to the final domain.
