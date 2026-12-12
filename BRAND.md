# Sign Max

Sign Max (خطاط ماكس) is a sign and advertising studio on Sheikh Villa Road in the Old Industrial Area of Umm Al Quwain. The studio presents shop signs, graphic design and advertising & printed displays.

## Brand idea

The design takes its cues from a fresh print proof. Wide black headings, magenta accents and registration marks carry through the site. Print White, Proof Pink and Vinyl Grey form the main surfaces. Colour bars and crop marks frame the photographs.

## Print White, Proof Pink, Print Black & Magenta Ink

| Token | Hex | Use |
|---|---|---|
| print white | #FAF8F4 | main page background |
| proof pink | #F6E3E0 | alternating section bands, cards |
| vinyl grey | #E8E8E4 | calm panels, image mats, footer |
| print black | #151515 | Menu, closing section and floating WhatsApp link |
| magenta ink | #C8247A | Registration marks, offset numerals and colour bars |
| process yellow | #F2C230 | Colour bars and highlights |
| ink black | #151515 | headings, body text, links |
| deep magenta | #9A1B5E | small labels, captions, numerals, secondary accents |
| soft ink | #4A4A48 | secondary text, descriptions |

### Calculated WCAG contrast
| Text colour | print white #FAF8F4 | proof pink #F6E3E0 | vinyl grey #E8E8E4 |
|---|---:|---:|---:|
| ink black #151515 | 17.22 | 14.77 | 14.86 |
| deep magenta #9A1B5E | 7.35 | 6.31 | 6.35 |
| soft ink #4A4A48 | 8.37 | 7.18 | 7.23 |

Print White and Print Black have a contrast ratio of 17.22:1. The lowest specified text contrast is 6.31:1 for deep magenta on Proof Pink. The calculations in `qa/contrast.py` use the tokens in `site.css`.

## Typography

- **Unbounded** sets the wordmark, headings and offset numerals in the display weight.
- **DM Sans** sets the body copy and controls. Text is at least 16px on phones.
- **Noto Kufi Arabic** sets the existing right-to-left name under the header wordmark. The menu moves that same span into its footer while open.

The three WOFF2 files live in `fonts/`. Pages preload all three because they appear in the opening view.

## Registration marks, colour bars and offset numerals

- **Section edges** use a thin black line, four colour chips on the left and an 18px registration mark on the right.
- **Image frames** have square corners, 12px crop marks and a four-chip strip at the bottom left.
- **Step numbers** use black Unbounded numerals with a magenta impression offset by 3px.
- **Photo heroes** fill the viewport on Home. On phones, inner heroes use 77svh with a 520px minimum. Headings and the short description sit directly on the photograph. Home adds the “Our story” link. The lower gradient follows the copy. An 80px fade supports the fixed header. The centre of the photo stays clear. See `qa/hero-contrast.mjs` and `qa/hero-brightness.mjs` for the rendered checks.
- **Navigation** opens a full-screen Print Black menu from the right. The active page has a magenta rule. The dialog keeps keyboard focus inside, closes on Escape and returns focus to the menu button. Reduced motion uses a fade.
- **Services** pair a large Shop signs poster with two stacked posters for Graphic design and Advertising & printed displays. On phones they form one column. The entire poster is a link.
- **The print run** shows a 4:5 photograph, a number and text for each step. The desktop row stacks image-first on phones.
- **Contact** closes every page with WhatsApp, a phone link, the location, Maps and “Read our reviews on Google”. The floating WhatsApp link appears after the hero.
- **Footer** follows the 21st.dev Footer with Big Wordmark component (`@vilqor/wordmark-footer`). It pairs the name and introduction with three navigation columns on Vinyl Grey. On mobile each group opens with a 56px summary. The location and phone sit above the decorative Sign Max wordmark.
- **Missing pages** use the same navigation, closing section and footer. A short message and links to Home, Services and Contact sit on Print White.

## Contact and content

Use the name **Sign Max**. Contact shows Sheikh Villa Road, Old Industrial Area, Umm Al Quwain. Other pages use Umm Al Quwain. The phone number is [055 807 2764](tel:+971558072764). The owner still needs to confirm the number for [WhatsApp](https://wa.me/971558072764).

The links to [Google Maps](https://www.google.com/maps/search/?api=1&query=%D8%AE%D8%B7%D8%A7%D8%B7%20%D9%85%D8%A7%D9%83%D8%B3%20Sign%20Max&query_place_id=ChIJoy0fKTD59T4RAX9voXV_0kE) and Google reviews use the same place ID. The rating was not read live, so the site displays the reviews link without a number.

The images illustrate “Style inspiration”. They show possible treatments for signs, designs and printed displays. They do not document the client’s work.

## Pages

Home, Services, Shop signs, Graphic design, Advertising & printed displays, How a sign comes together, Preparing your artwork, Studio notes, About, FAQ & booking and Contact. See [README.md](README.md) for file names and deployment.

## Services

The service labels draw on the sign-writer name and the advertising agency and design agency categories. The owner has yet to confirm the service list.

| # | Page label | File | Image slot | Source |
|---|---|---|---|---|
| 1 | Shop signs | services/shop-signs.html | svc-signs | name خطاط (sign writer) |
| 2 | Graphic design | services/graphic-design.html | svc-design | category design agency |
| 3 | Advertising & printed displays | services/advertising-displays.html | svc-print | category advertising agency |

## Awwwards design sources

| Reference | URL | Design cue |
|---|---|---|
| Elite Signs | https://www.awwwards.com/sites/elite-signs | Poster-like service sections |
| Peach Design Sign Makers | https://www.awwwards.com/sites/peach-design-sign-makers | Direct studio structure and strong headings |
| The Sign | https://www.awwwards.com/sites/the-sign | Large type and proof-like image framing |

## 21st.dev design sources

The footer uses the component reference. The other components follow the designs with fresh code. [SECTIONS.md](SECTIONS.md) records the sources by page.

| Section | Awwwards reference | 21st.dev component | URL | Status |
|---|---|---|---|---|
| Header + proof-sheet menu | The Sign | @xevrion xevrion-gooey-menu (Gooey Menu, redrawn as a full-screen right panel with large type, no gooey blobs) | https://21st.dev/@xevrion/components/xevrion-gooey-menu | design followed, coded fresh |
| Home hero (full-bleed photo, no box) | Elite Signs | @shadcnblockscom shadcnblocks-com-hero115 (Hero 115, full-bleed photo, text directly on it, NO box or buttons) | https://21st.dev/@shadcnblockscom/components/shadcnblocks-com-hero115 | design followed, coded fresh |
| Section edges (colour bar) | The Sign | @rmahammad animated-grid (Animated Grid, as a static colour-bar hairline, no animation) | https://21st.dev/@rmahammad/components/animated-grid | design followed, coded fresh |
| Brand story / About | Peach Design Sign Makers | @radu colorful-bento-grid (Colorful Bento Grid, as a story bento with image + text, no stats) | https://21st.dev/@radu/components/colorful-bento-grid | design followed, coded fresh |
| Poster-bento services (home + index) | Elite Signs | @manuarora700 bento-grid (Bento Grid, one large + two stacked cards) | https://21st.dev/@manuarora700/components/bento-grid | design followed, coded fresh |
| How a sign comes together / service steps (print run) | Peach Design Sign Makers | @shadcnui-blocks timeline-01 (Experience Timeline, as a horizontal/vertical print run with offset numerals) | https://21st.dev/@shadcnui-blocks/components/timeline-01 | design followed, coded fresh |
| What's included | Elite Signs | @shadcnblockscom shadcnblocks-com-feature108 (Feature 108, as plain tabs-free blocks, no icons) | https://21st.dev/@shadcnblockscom/components/shadcnblocks-com-feature108 | design followed, coded fresh |
| Sign-details row | The Sign | @soralabs scroll-gallery (Scroll Gallery, as a plain CSS scroll-snap row, NO autoscroll) | https://21st.dev/@soralabs/components/scroll-gallery | design followed, coded fresh |
| Preparing your artwork / who it's for | Peach Design Sign Makers | @Astryxdesign astryx-checkbox-list-item (Checkbox List Item, as a static list, no checkboxes) | https://21st.dev/@Astryxdesign/components/astryx-checkbox-list-item | design followed, coded fresh |
| Studio notes gallery | The Sign | @educalvolpz interactive-image-selector (Interactive Image Selector, as a static grid) | https://21st.dev/@educalvolpz/components/interactive-image-selector | design followed, coded fresh |
| FAQ & booking | Peach Design Sign Makers | @cnippet-dev cnippet-accordion (Accordion) | https://21st.dev/@cnippet-dev/components/cnippet-accordion | design followed, coded fresh |
| Closing + contact | Elite Signs | @designali-in call-to-action-01 (Call to Action 01, WITHOUT logos) | https://21st.dev/@designali-in/components/call-to-action-01 | design followed, coded fresh |
| Big Wordmark footer | The Sign | @vilqor/wordmark-footer (Footer with Big Wordmark, id 46554) | https://21st.dev/@vilqor/components/wordmark-footer | Code fetched: Yes |
| Floating WhatsApp | Elite Signs | @radiumcoders motion-btn (Motion Button, as a single round icon, a plain link) | https://21st.dev/@radiumcoders/components/motion-btn | design followed, coded fresh |
