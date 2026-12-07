# Dereje Mamo Hora Consultancy (DMHC) Website

The website for DMHC: *Evidence. Partnership. Impact.*

Built with [Astro](https://astro.build), a framework for fast content websites. The finished site is plain HTML and CSS, so any static host can serve it.

## Requirements

- [Node.js](https://nodejs.org) 22.23 or newer (LTS recommended)

## Getting started

```bash
npm install      # first time only: installs Astro
npm run dev      # starts the site at http://localhost:4321 and reloads on save
```

Other commands:

| Command           | What it does                                        |
| ----------------- | --------------------------------------------------- |
| `npm run build`   | Builds the finished site into the `dist/` folder    |
| `npm run preview` | Serves the built `dist/` folder to check it locally |

## Project structure

```
public/                  Files served as-is: favicons, social preview image (og-image.png), web manifest
src/
  assets/                Logo, emblem and field photos (assets/photos/); Astro converts these to WebP at build time
  data/site.js           ALL site text: company info, services, founder, selected work, clients, contact details
  data/photos.js         Field photos with their descriptions and gallery captions
  pages/                 One file per page (each file becomes a URL)
    index.astro          /           Home
    about.astro          /about      About, values, founder, coverage
    services.astro       /services   Services and technical areas
    work.astro           /work       Selected assignments and photo gallery
    contact.astro        /contact    Contact details and message form
    404.astro            Page-not-found page
    robots.txt.ts        Generates /robots.txt for search engines
  layouts/Layout.astro   Shared page wrapper (head, header, footer)
  components/            Reusable pieces: Header, Footer, ServiceList, Photo, CallToAction, Icon
  styles/global.css      All styling (brand colours and fonts are at the top)
```

## Editing content

Most changes only need `src/data/site.js`:

- **Contact details:** edit `contact` (email, phone, WhatsApp, LinkedIn, office addresses). Empty values are hidden on the live site.
- **Services, clients, regions:** add or remove items in their lists, and the pages update automatically.
- **Photos:** add the image to `src/assets/photos/`, then list it in `src/data/photos.js`.
- **Founder photo:** add the image to `public/images/` and set `founder.photo`, e.g. `'/images/dereje.jpg'`.

## Before launch

- [x] Fill in the contact details in `src/data/site.js`
- [ ] Set `site` in `astro.config.mjs` to the live web address. This turns on the sitemap, canonical links and full-URL social preview images.

## Built in

- Optimized images (WebP, sized per screen), self-hosted font, no third-party requests
- Smooth page transitions, skip-to-content link and visible keyboard focus
- Social preview image, favicons, sitemap, robots.txt and Google structured data (Organization)
