<div align="center">

# ⚽ Ultimate Portfolio — a FIFA-style Astro template

**Turn your developer portfolio into a player card.**
Pick your position, set your ratings, and let recruiters scout you like a first-round transfer.

`OVR 90` · `ST: Full-Stack` · `Astro 7` · `Tailwind 4` · `0 kB framework JS`

</div>

---

## 🎮 Starting XI (Features)

| Game mode            | What it is on the page                                                        |
| -------------------- | ----------------------------------------------------------------------------- |
| **Player Card**      | Gold-and-volt Ultimate-Team-style card with overall rating, position and 6 stats |
| **Career Mode**      | Your About section with interests as "player traits"                          |
| **Attributes**       | Stat bars (1–99) plus your tech stack grouped by role                         |
| **Match Highlights** | Project cards with category filters, featured badges, live and source links   |
| **News Feed**        | Blog or article cards that link out to your posts                             |
| **Transfer Window**  | Contact form ("Send Offer") with a mailto fallback, no backend required       |
| **Bottom menu bar**  | Game-console style nav with scroll-spy highlighting                           |
| **Availability**     | "Open to Transfers" badge, optionally live-updated from a JSON URL            |

Also included: SEO tags, Open Graph, `schema.org` Person JSON-LD, sitemap, `robots.txt`, skip link, `aria-live` form status, and reduced-motion support.

## 🚀 Kick Off

Requirements: Node.js `>=22.12` and npm.

```sh
git clone https://github.com/<you>/<your-fork>.git
cd <your-fork>
npm install
npm run dev        # http://localhost:4321
```

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Start the dev server                    |
| `npm run build`   | Build the static site into `./dist`     |
| `npm run preview` | Preview the production build locally    |

## 🧢 Sign Your Player (Customize in 5 steps)

Everything personal lives in **three data files**. You should not need to touch a component.

1. **Profile** → [`src/data/profile.ts`](src/data/profile.ts)
   Name, position, club, tagline, rotating roles, the six card stats, about text, interests, skill groups, social links, contact details, SEO and section titles.
2. **Projects** → [`src/data/projects.ts`](src/data/projects.ts)
   Each entry: `id`, `title`, `description`, `image`, `tags`, `category` (`web` · `app` · `iot` · `other`), optional `demoUrl`, `codeUrl`, `featured`, `priority`, `date`.
3. **Blog** → [`src/data/blog.ts`](src/data/blog.ts)
   Each entry: `id`, `title`, `url`, `category`, `date`, `readTime`, `summary`.
4. **Avatar** → replace [`src/assets/avatar.png`](src/assets/avatar.png) with a square photo or illustration (1024×1024 works well), and swap [`public/favicon.png`](public/favicon.png).
5. **Site URL** → set `site` in [`astro.config.mjs`](astro.config.mjs) and the `Sitemap:` line in [`public/robots.txt`](public/robots.txt).

### Tips

- **Overall rating** is the average of your six stats. Set `overall` in `profile.ts` to override it.
- **Stat labels** are three letters on the card (`FRN`, `BCK`…). Rename them to fit your role: a designer might use `UIX`, `BRD`, `MOT`.
- **Hide a section** by deleting its line in [`src/pages/index.astro`](src/pages/index.astro) and its entry in [`Nav.astro`](src/components/Nav.astro).
- **Colors** are theme tokens in [`src/styles/global.css`](src/styles/global.css) (`--color-volt` is the card and accent colour). Change it once, the whole kit updates.
- **Rotating roles** under your name expect exactly 3 entries.

### Optional: live availability badge

Host a JSON file anywhere (a GitHub Gist raw URL works well) and put its URL in `availability.statusUrl`:

```json
{ "openToWork": true, "message": "Open to Transfers" }
```

The badge updates on page load with no redeploy. Leave `statusUrl` empty to disable.

### Optional: contact form endpoint

By default **Send Offer** opens the visitor's mail client addressed to `contact.email`. To post to your own backend instead, set `contact.formEndpoint`. The form sends JSON: `name`, `email`, `phone`, `linkedin`, `message`.

## 🏟️ Stadium Layout (Project Structure)

```text
├── public/                  Static assets (favicon, robots.txt)
├── src/
│   ├── assets/              Avatar image
│   ├── components/          Hero (player card), Nav, Journey, Skills,
│   │                        ProjectsSection, BlogSection, ContactSection, Section
│   ├── data/
│   │   ├── profile.ts       ⭐ Your player profile
│   │   ├── projects.ts      Match highlights
│   │   └── blog.ts          News feed
│   ├── layouts/Layout.astro SEO head, JSON-LD, availability loader
│   ├── pages/index.astro    Single-page entry point
│   └── styles/global.css    Tailwind theme tokens and player-card styles
├── astro.config.mjs         Site URL, sitemap and Tailwind integration
└── wrangler.jsonc           Cloudflare deploy config
```

## 🏆 Full Time (Deployment)

The build is plain static HTML, so it deploys to anything: Cloudflare Pages, Vercel, Netlify or GitHub Pages. This repo ships a [`wrangler.jsonc`](wrangler.jsonc) for Cloudflare. Remember to set your production URL in `astro.config.mjs` so canonical links, Open Graph URLs and the sitemap are correct.

## 🛠️ Tech Stack

| Layer     | Technology                                 |
| --------- | ------------------------------------------ |
| Framework | Astro 7 (static output)                    |
| Styling   | Tailwind CSS 4 via `@tailwindcss/vite`     |
| Fonts     | Archivo Black, Inter (Google Fonts)        |
| SEO       | `@astrojs/sitemap`, JSON-LD, Open Graph    |

## 👤 Created by

**Farhan Mahmood** · [LinkedIn](https://www.linkedin.com/in/farhan-mahmood-n/)

## 📜 License

Use it, fork it, make it yours. Please keep the footer credit, and a star on the repo is a nice assist. ⭐

*This is an unofficial fan-style design. It is not affiliated with or endorsed by EA SPORTS, FIFA, Konami or eFootball.*
