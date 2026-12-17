# Friends of Palestine Society Reading website

The website for the Friends of Palestine Society at the University of Reading, built with [Next.js](https://nextjs.org).
This is Draft 12 of the site.

## Pages

| Address | Page |
| --- | --- |
| `/` | Home |
| `/events/` and `/past-events/` | Upcoming and past events (one "Events" menu item, with an Upcoming/Past switch) |
| `/national-march/` | National March for Palestine |
| `/about/` | Who we are |
| `/learn/` | Learn home: Start here, Explore, Injustice explained, Take action |
| `/learn/key-questions/`, `/learn/misconceptions/`, `/learn/glossary/` | Start here |
| `/learn/timeline/`, `/learn/culture/`, `/learn/watch/` | Explore |
| `/learn/jerusalem/`, `/learn/al-aqsa/`, `/learn/checkpoints/` … `/learn/war-crimes/` | Injustice explained (15 pages) |
| `/learn/bds/`, `/learn/boycott/` | Take action |

## Where to change things

| To change… | Edit |
| --- | --- |
| Events and the "Who we are" text | The Google Sheet (no code needed). The site reads it in the visitor's browser. |
| The backup events, "Who we are" text and placeholder pictures, shown if the sheet can't be reached | `content/site.ts` |
| The Google Sheet links | `SHEETS` in `content/site.ts` |
| The Injustice explained pages (intro, key figures, points, links, sources) | `content/issues.ts` (Al-Aqsa: `app/learn/al-aqsa/page.tsx`) |
| A Learn page's title, sub-menu label, the line under its title, or its order | `content/pages.ts` |
| Any other page's text | that page's file: `app/page.tsx` (Home) and `app/<address>/page.tsx` for the others, e.g. `app/learn/timeline/page.tsx` |
| Learn page header, breadcrumbs, sub-menu and previous/next buttons | `components/LearnFrame.tsx` |
| Live death tolls | `components/LiveTolls.tsx` |
| Glossary search, "Open all", jump buttons, home page tabs | `components/Behaviors.tsx` |
| Colours, fonts, layout | `app/globals.css` (colours are at the top) |
| Menu links | `components/Header.tsx` |
| Photos and pictures | `public/images/` (the two header photos are set in `app/layout.tsx`) |

### Adding an Injustice explained page
Add an entry to `ISSUES` in `content/issues.ts` and one to `LEARN_PAGES` in `content/pages.ts` (group `"issues"`, with the same id). The page, its tile on the Learn home page, the sub-menu and the previous/next buttons all follow automatically.

### Live death tolls
The Timeline, the Gaza page and the home page read the Gaza Ministry of Health figures published daily by [Tech for Palestine](https://data.techforpalestine.org/docs/summary/). Each figure shows whichever is higher: the live figure or the built-in one in `components/LiveTolls.tsx` (death tolls only go up). If the feed can't be reached, the figures written in the pages show.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install      # first time only
npm run dev      # then open http://localhost:3000
```

To check the finished site before publishing:

```bash
npm run build    # creates the "out" folder
npm run preview  # serves "out" at http://localhost:3000
```

## Publish on GitHub Pages (free)

1. Create a repository on GitHub and upload this folder's contents (everything except `node_modules`, `.next` and `out`).
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to the `main` branch (or run the workflow from the **Actions** tab). The workflow in `.github/workflows/deploy.yml` builds the site and publishes it. It takes about two minutes.
4. The address appears under **Settings → Pages**, for example `https://yourname.github.io/fop-reading/`.

Every push to `main` republishes the site. Events and the "Who we are" text come from the Google Sheet, so they don't need a push.

## Or publish on Vercel

Import the repository at [vercel.com/new](https://vercel.com/new). It detects Next.js; leave the settings as they are.

## Photo credits

These must stay on the site:

- Home and Al-Aqsa: [Jerusalem from the Mount of Olives](https://commons.wikimedia.org/wiki/File:Jerusalem_Temple_Mount_view_from_Mount_of_Olives_(6035890417).jpg) by brionv, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0), via Wikimedia Commons (resized).
- Learn: [olive harvest near Nablus](https://commons.wikimedia.org/wiki/File:Olives_Land_nablus_4.jpg) by Oday Yaish, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0), via Wikimedia Commons (resized).

The event pictures in `public/images/*.svg` are placeholder illustrations made for the site.
