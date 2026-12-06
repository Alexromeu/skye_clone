# Planted Abroad — site clone

A React rebuild of **https://www.beplantedabroad.com** (therapist Skye, Phenomenal U PLLC).
The original is hosted on Squarespace and the client has no source files, so this project
recreates it to move off the paid builder. **The live site is the spec**: match its text, images
and layout unless the user asks for a change.

## Commands

```bash
npm install
npm run dev       # Vite dev server (default http://localhost:5173)
npm run build     # production build -> dist/
npm run preview
```

There are no tests or linters. Verify changes with `npm run build` and by viewing the page.

## Stack

Vite 6 + React 18 + react-router-dom 6 (`BrowserRouter`), plain JavaScript (JSX, no TypeScript), one global
stylesheet (`src/styles/global.css`). No CSS framework, no state library.

`BrowserRouter` means the host must rewrite every unknown path to `index.html`
(SPA fallback), or direct visits to e.g. `/about` will 404.

## Layout

- `src/site.js` — single source for shared data: `img()` helper, nav/footer links, phone, email,
  announcement-bar text, booking URLs, and `SP_WIDGET` (SimplePractice account IDs).
- `src/App.jsx` — routes. `ScrollManager` resets scroll / follows `#hash` on navigation.
- `src/components/ui.jsx` — building blocks used by every page:
  - `Section theme="…" bg={…} overlay={0–1}` — full-bleed section. Themes mirror the original's
    Squarespace section themes: `white | white-bold | light | light-bold | bright | bright-inverse | dark | black | black-bold`.
  - `Button to=…` — internal paths use `<Link>`, external URLs open in a new tab.
  - `Reveal` — fade-in on scroll (the original's global "fade" animation).
  - `Deco` — absolutely positioned decorative image (`.deco`); parent needs positioning (`.rel`).
  - `Accordion` — FAQ accordions.
- `src/components/Scribble.jsx` — hand-drawn underline / curve / circle that draws itself around a
  phrase when it scrolls into view (rebuild of Squarespace's text "highlight" plugin). Wrapped phrases
  get one mark per line. The text column needs `className="scribble-host"`.
- `src/pages/*.jsx` — one file per page.
- `src/components/SimplePracticeWidget.jsx` — see below.
- `reference/simplepractice-widget.js` — de-minified copy of SimplePractice's original
  `integration-1.0.js`, kept for reference only (not imported).

## Routes keep the original Squarespace slugs

URLs must stay identical to the live site so existing links/SEO keep working. Some are odd:

| Path | Page |
|---|---|
| `/`, `/home` | Home |
| `/services`, `/new-dropdown` | Couples |
| `/lifetransitions` | Life Transitions |
| `/new-page-1` | Grief + Loss |
| `/expats` | Expats |
| `/course`, `/resources` | FAQs |
| `/specialties`, `/getstarted`, `/about` | as named |
| `/usclients` | US clients page — exists on the live site but is **not in the nav** (intentional) |
| `/privacy-policy`, `/terms-and-conditions` | Legal pages (new, not on the live site; drafts pending attorney review) |
| `*` | NotFound (copy of the live 404 page) |

Not rebuilt on purpose: `/store` (empty), `/cart` (header cart icon removed; falls through to NotFound), `/coming-soon` (old pre-launch page), `/colors` (template page).

## Images

`public/images/<id>-<original-name>`, where `<id>` is the first 8 characters of the Squarespace asset
UUID (or the 13-digit timestamp for older assets) and `+` in the original name became `-`.
The same picture often exists several times with different IDs (e.g. `IMG_0322.png`) because
the original site uploaded it separately per block. Reference images with `img('<file>')`.

To fetch a missing original image: find its URL in the live page HTML
(`images.squarespace-cdn.com/content/v1/690f55e3b25cd17d9a10c4c6/<uuid>/<name>`) and
download it with `?format=1500w`.

## Content rules

- Page text is copied **verbatim** from the live site, including known issues the client hasn't
  decided on yet: the Home "Life Transitions" block repeats the Grief text, the Life Transitions
  page has the typos "adhering you" / "role a gratitude journal", and the footer says © 2022.
  Don't "fix" these unless asked.
- Exception: Home specialty "Learn More" buttons link to their real pages (on the live site
  two link nowhere and one links to `/`).

## Booking: SimplePractice

- Most "Request a Consultation" buttons link to `CONSULT_URL` (the contact form, new tab), the same as the live site.
- The **Request Appointment** button on `/getstarted` uses `<SimplePracticeButton>`, a React
  port of SimplePractice's widget script. It preloads the booking form in a hidden iframe and opens it as a
  full-screen modal. Pass `contact` for the contact form instead of appointments.
- Only the modal shell (overlay, sizing, open/close, scroll lock) is ours; the form inside the
  iframe is SimplePractice's and can't be styled from here.
- Firefox logs "Cookie … rejected because it is in a cross-site context" warnings for
  `simplepractice-session`, `clientPortalLocale`, `datagrail_*` when the modal loads. They are
  set by SimplePractice's servers, are expected for any embedded widget, and can't be fixed in
  this code. If submissions ever fail inside the modal, the fallback is opening the form in a
  new tab (top-level, first-party cookies).
- This site itself sets no cookies. `CookieNotice` is an informational notice (not a consent wall) about
  SimplePractice's and Thrizer's cookies; dismissal is stored in `localStorage` under `pa-cookie-notice-v2`
  (bump the version when the notice text changes).

## Insurance benefits: Thrizer

- `/course` shows Thrizer's out-of-network "Check Your Insurance Benefits" form after the Rates group, as on
  the live site. `<ThrizerWidget>` renders the iframe that `eligibility.thrizer.com/embed.js` would; the URL is
  `THRIZER_URL` in `site.js`. The form and its purple theme are Thrizer's.
- Don't size the frame from Thrizer's postMessage heights: its page has `min-height: 100vh`, so the
  reported height echoes the frame's own height and never shrinks (it locked at 2000px / stuck short).
  Heights are set in `global.css` with container queries per form layout (<640 / 640–767 / ≥768px frame
  width = 875 / 663 / 457px form); re-measure if Thrizer changes the form.

## SEO

- `src/seo.js` holds per-route title/description/noindex and `CANONICAL_ALIASES` (old duplicate slugs →
  canonical URL). `src/components/Seo.jsx` applies them on each route change. Add an entry for any new page.
- `index.html` has the home page's tags (fallback for crawlers without JS) and the JSON-LD
  (practice + Skye Glover, LPC, Dallas TX).
- `public/sitemap.xml` lists canonical URLs only (not aliases or `/usclients`); update it and its
  `lastmod` when pages are added. `public/robots.txt` points to it. `public/og-image.jpg` is the share image.
