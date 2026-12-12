# Sign Max

Sign Max offers shop signs, graphic design and advertising & printed displays in the Old Industrial Area of Umm Al Quwain. This static site includes 11 pages and a custom error page.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| Services | `services.html` |
| Shop signs | `services/shop-signs.html` |
| Graphic design | `services/graphic-design.html` |
| Advertising & printed displays | `services/advertising-displays.html` |
| How a sign comes together | `how-a-sign-comes-together.html` |
| Preparing your artwork | `preparing-your-artwork.html` |
| Studio notes | `studio-notes.html` |
| About | `about.html` |
| FAQ & booking | `faq.html` |
| Contact | `contact.html` |

## Deploy on Vercel

Import the repository root with the **Other** framework preset. Leave the install and build commands empty. Set the output directory to `.` so Vercel serves the files directly. The deployment excludes the documentation, scripts, QA tools and test reports.

The configured origin is `https://sign-max.vercel.app`. Home uses the canonical path `/` and other pages keep their `.html` extensions. Missing URLs use `404.html` with root-relative assets and a `noindex` directive. The sitemap lists only the 11 content pages.

To switch domains, replace the example below with the new HTTP or HTTPS origin, run the command from the repository root and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The script reads the current origin from the canonical link in `index.html`. It updates the root and service pages, including `404.html`, along with `sitemap.xml`, `robots.txt` and this README. Use an origin without a path, query or fragment. Repeating the command for the same origin leaves the files untouched.

## Mobile loading

Each photo has responsive WebP variants in `srcset`, a `sizes` value, explicit `width` and `height`, and descriptive alt text. The hero image and its matching responsive preload both use `fetchpriority="high"`. Home selects a separate crop for wide screens. Below the hero, images use `loading="lazy"` and `decoding="async"`.

The single stylesheet, `site.css`, defines three self-hosted WOFF2 fonts with `font-display: swap`. Every page preloads the display face for the wordmark and headings, the text face for the menu and copy, and the Arabic face for the name in the header. The browser defers `site.js` until it finishes parsing the page.

## Contact and images

The owner still needs to confirm **055 807 2764** for WhatsApp. The Google rating was not read live, so the closing section links to “Read our reviews on Google” and shows no star rating.

The photographs are “Style inspiration”. They illustrate design ideas and do not document the client’s work.

## Local checks

Run these commands from the repository root with Node.js, Chrome, Hallmark and the local dependencies in `qa/node_modules`. The image checks also use Python 3, Pillow and NumPy.

```sh
node qa/sloplint.mjs
node qa/check.mjs
node qa/hero-contrast.mjs
node qa/hero-brightness.mjs
python3 qa/contrast.py
node qa/lh.mjs
```

The browser checks start and stop their own local servers. Lighthouse saves mobile results for each page in `lighthouse/` and a combined table in `lighthouse-summary.md`. Repeat the mobile checks on the deployed host before launch.
