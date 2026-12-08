# GB Galaxy Bakery — Kaithal

Multi-page responsive website for **GB Galaxy Bakery** (also listed as Galaxy Bakery Kaithal), Kaithal, Haryana, India.

Built with plain HTML + CSS + vanilla JavaScript — no framework, no build step. Deployable free on GitHub Pages or Netlify.

## Pages

| File | Section |
|------|---------|
| `index.html` | Home — Hero + Stats strip |
| `about.html` | About Us — Story, photo collage, stats, why choose us, facilities, owner note |
| `menu.html` | Menu — Tabbed menu with dish cards, prices, images |
| `services.html` | Services + Occasions |
| `order.html` | Cake Order Form — WhatsApp order |
| `gallery.html` | Gallery with lightbox |
| `reviews.html` | Customer reviews |
| `faq.html` | FAQ accordion |
| `contact.html` | Contact — Address, phone, WhatsApp, email, Google Maps |

## Shared Files

| File | Purpose |
|------|---------|
| `data.js` | **Single source of truth** — all business data in one object (`window.GB_DATA`) |
| `style.css` | Shared styles for all pages |
| `script.js` | Page-aware rendering — detects which page is loaded and renders only relevant sections |
| `/images/*` | Placeholder images (SVG) — replace with real photos |
| `README.md` | This file |

## 1. Edit business data (one place only)

Open `data.js` and edit the `window.GB_DATA` object:

- **`business`** — name, tagline, owner, address, phone/WhatsApp, email, hours, ratings, social links, facilities, SEO metadata, JSON-LD schema
- **`about`** — story, label, mission, stats, whyChooseUs, ownerNote, details, facilities
- **`menuTabs`** — menu tabs with items (name, price, image, desc, popular)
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
- `hero.svg`, `cake.jpg`, `pastry.jpg`, `pizza.jpg` — hero images
- `about-1.jpg`, `about-2.jpg`, `about-3.jpg` — about collage
- `menu-*.jpg` — menu item images (30 files)

Swap in real photos with the same filenames, or update the paths in `data.js`.

## 3. Local preview

No build step required. Serve locally:

```bash
# Python 3
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

Or open any HTML file directly in your browser (e.g. `index.html`).

## 4. Deploy to GitHub Pages (free)

1. Create a new repository on GitHub.
2. Push all files:

```bash
git init
git add .
git commit -m "Initial release: GB Galaxy Bakery site"
git branch -M main
git remote add origin https://github.com/YOURUSER/galaxy-bakery-kaithal.git
git push -u origin main
```

3. In GitHub repo, go to **Settings → Pages**.
4. Source: **Deploy from a branch**, Branch: `main`, Folder: `/ (root)`.
5. Site publishes at `https://YOURUSER.github.io/galaxy-bakery-kaithal/`.

## 5. Deploy to Netlify (free)

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Log in to [netlify.com](https://www.netlify.com) → **Add new site → Import an existing project**.
3. Select your repository. Build command: leave empty. Publish directory: `/` (root).
4. Click **Deploy site**.

## 6. Order form behavior

The cake order form (on `order.html`) has no backend. On submit it builds a pre-filled message and opens `https://wa.me/919315657771?text=…` (WhatsApp). Edit the WhatsApp number in `data.js` → `orderForm.whatsappNumber`.

## 7. SEO & accessibility

- Semantic HTML5 on every page
- Skip-to-content link, ARIA labels, keyboard-navigable
- `loading="lazy"` on below-the-fold images
- Meta tags: title, description, keywords, Open Graph, Twitter card, canonical (per page)
- JSON-LD `Bakery` schema injected from `data.js`
- Target keywords: cake shop in Kaithal, birthday cake Kaithal, wedding cake Kaithal, bakery near me Kaithal, eggless cake Kaithal, pizza Kaithal

## License

MIT — replace all business data, photos, and URLs with your own before publishing.
