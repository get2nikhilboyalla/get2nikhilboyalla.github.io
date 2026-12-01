# get2nikhilboyalla.github.io

Personal site of Nikhil Kumar Reddy Boyalla, data engineer. Live at **https://get2nikhilboyalla.github.io**.

Built with [Astro](https://astro.build) and deployed to GitHub Pages by GitHub Actions on every push to `main`, plus a daily rebuild that pulls new Substack posts.

## Edit content

| What | Where |
|---|---|
| Name, links, Substack handle | `src/site.config.ts` |
| Projects (one Markdown file each) | `src/content/projects/` |
| Home page impact points | `src/pages/index.astro` |
| Experience and skills | `src/pages/about.astro` |
| Colors and type | `src/styles/global.css` |

Project `status`: `live` or `building` gets its own page; `planned` is listed only.

## Analytics

Private, cookie-free visitor stats via [GoatCounter](https://www.goatcounter.com). Dashboard: https://nikhilboyalla.goatcounter.com (owner login only). The script is at the end of `src/layouts/Base.astro`. Nothing is shown on the site itself.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```
