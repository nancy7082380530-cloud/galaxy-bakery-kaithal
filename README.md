# GB Galaxy Bakery — Kaithal

Complete, responsive, mobile-first single-page website for **GB Galaxy Bakery** (also listed as Galaxy Bakery Kaithal), Kaithal, Haryana, India.

Built with plain HTML + CSS + vanilla JavaScript — no framework, no build step. Deployable free on GitHub Pages or Netlify.

## Files

| File | Purpose |
|------|---------|
| `index.html` | Semantic single-page structure (all 12 sections) |
| `style.css` | Mobile-first responsive design |
| `script.js` | Renders everything from `data.js` + interactions |
| `data.js` | **Single source of truth** — all business data in one object |
| `/images/*` | Placeholder images (SVG) — replace with real photos |
| `README.md` | This file |

## 1. Edit business data (one place only)

Open `data.js` and edit the `window.GB_DATA` object:

- **`business`** — name, tagline, owner, address, phone/WhatsApp, email, hours, ratings, social links, facilities, SEO metadata, JSON-LD schema
- **`stats`** — stats strip figures
- **`about`** — story, mission, details, facilities
- **`menuTabs`** — menu tabs with items and price tags
- **`services`, `occasions`** — service and occasion cards
- **`orderForm`** — cake order form fields and WhatsApp number
- **`gallery`** — gallery items (point at real images in `/images`)
- **`reviews`** — testimonial cards
- **`faqs`** — accordion questions/answers
- **`contact`** — contact details
- **`footer`** — footer text

Values marked **TODO** are unconfirmed placeholders (hours, exact ratings, maps embed, real photos). Confirm with the owner before publishing.

## 2. Replace placeholder images

Files in `/images` are SVG placeholders:

- `og-bakery.svg` — Open Graph / schema image
- `hero.svg` — hero image
- `about.svg` — about image
- `g1.svg` … `g8.svg` — gallery images

Swap in real photos with the same filenames, or update the paths in `data.js` and `index.html`.

## 3. Local preview

No build step required. Open `index.html` in a browser, or serve locally:

```bash
# Python 3
python3 -m http.server 8000

# Node (http-server)
npx http-server .
```

Then visit `http://localhost:8000`.

## 4. Deploy to GitHub Pages (free)

1. Create a new repository on GitHub (e.g. `galaxy-bakery-kaithal`).
2. Push this folder to the `main` branch:

```bash
git init
git add .
git commit -m "Initial release: GB Galaxy Bakery site"
git branch -M main
git remote add origin https://github.com/YOURUSER/galaxy-bakery-kaithal.git
git push -u origin main
```

3. In the GitHub repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **Deploy from a branch**.
5. Branch: `main`, folder: `/ (root)`. Click **Save**.
6. Your site publishes at `https://YOURUSER.github.io/galaxy-bakery-kaithal/`.

### GitHub Actions option (optional)

Add `.github/workflows/pages.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
jobs:
  deploy:
    environment: github-pages
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: '.'
      - uses: actions/deploy-pages@v4
```

## 5. Deploy to Netlify (free)

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Log in to [netlify.com](https://www.netlify.com) and click **Add new site → Import an existing project**.
3. Select your repository. Build command: leave empty. Publish directory: `/` (root).
4. Click **Deploy site**.

## 6. SEO & accessibility

- Semantic HTML5 (`header`, `nav`, `main`, `section`, `footer`, `article`, `figure` patterns)
- Skip-to-content link, ARIA labels, keyboard-navigable gallery lightbox and tabs
- `loading="lazy"` on below-the-fold images
- Meta tags: title, description, keywords, Open Graph, Twitter card, canonical
- JSON-LD `Bakery` schema injected from `data.js` (`script` type `application/ld+json`)
- Target keywords: cake shop in Kaithal, birthday cake Kaithal, wedding cake Kaithal, bakery near me Kaithal, eggless cake Kaithal, pizza Kaithal

## 7. Order form behavior

The cake order form has no backend. On submit it builds a pre-filled message and opens `https://wa.me/919315657771?text=…` (WhatsApp). Edit the WhatsApp number in `data.js` → `orderForm.whatsappNumber` or `business.phoneWhatsApp`.

## 8. Browser support

Modern evergreen browsers. Falls back gracefully if `IntersectionObserver` is missing (all reveal elements show immediately).

## License

MIT — replace all business data, photos, and URLs with your own before publishing.
