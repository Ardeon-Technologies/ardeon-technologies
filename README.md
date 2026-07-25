# Ardeon Technologies — Website

Static marketing website for **ardeontechnologies.com** — a technology solutions provider
delivering **infrastructure**, **security**, **data**, and **software solutions** across
healthcare and life sciences, logistics and supply chain, retail and e-commerce, the public sector,
education, and travel and hospitality.

Tagline: *Innovate. Integrate. Impact.*

## Positioning

The site is organised around four connected practices. Keep this structure when editing —
the home page, service catalogue, about page, and contact form all mirror it:

| Pillar | Covers |
| --- | --- |
| **01 Infrastructure** | Setup & migration, cloud & DevOps, managed operations, network, virtualization/on-prem, SRE & observability |
| **02 Security** | Zero-trust architecture, IAM, threat detection, vulnerability management, data protection, compliance & audit readiness |
| **03 Data** | Data engineering & ETL, platforms & warehousing, integration & migration, governance & quality, BI & self-service, AI/ML & agents |
| **04 Software Solutions** | Custom applications, system integration, modernisation & legacy migration, QA & test automation, open source |

23 services total. When adding one, put it in the pillar section in `services.html`, and add a
matching `<option>` to the correct `<optgroup>` in the `contact.html` form.

## Pages

- `index.html` — Home (hero, four pillars, industries strip, infrastructure-as-code, stats, compliance badges, tech stack, process, open source, insights)
- `services.html` — Full catalogue grouped by the four pillars + engagement models
- `solutions.html` — Packaged solutions (cloud/infra, security, data platform, applications, applied AI) + cross-industry automation use cases
- `industries.html` — 6 sectors served + what stays constant across them
- `about.html` — Company story, capabilities, values, numbers
- `contact.html` — Contact form (industry + service area), address, map, FAQ

## Assets

- `assets/css/style.css` — Design system and all styles
- `assets/js/main.js` — Nav, scroll reveals, FAQ accordion, form handler

Components worth knowing:

- `.pillar` / `.pillar-items` / `.pillar-item` — the four pillar cards on the home page
- `.ind-grid` / `.ind-card` — the industry cards (icon + description + pills), no images required
- `.card` / `.icard` / `.insight-card` — generic content cards
- Theme is driven by CSS custom properties in `:root` (`--primary`, `--navy`, `--grad-brand`, …), so colours change in one place

## Run locally

Any static server works, e.g.:

```
python -m http.server 8080
```

Then open http://localhost:8080

## Deploy

Upload the folder to any static host (Netlify, Vercel, S3 + CloudFront, GitHub Pages, Nginx)
and point `ardeontechnologies.com` at it. Remember to refresh `sitemap.xml` `lastmod` dates
when content changes materially.

## Notes

- **Microsoft Bookings is the primary call to action.** The discovery-call link
  (`bookings.cloud.microsoft/book/discovery1@ardeontechnologies.com/`) appears as the
  primary button in every CTA band, in the home hero, in a dedicated band above the contact form, in
  the contact details column, and in every footer — 15 places. This is the canonical
  `bookings.cloud.microsoft` host, so no redirect hop is involved. The `?ismsaljsauthenabled=true`
  query parameter is Microsoft's, kept as published. All links carry `target="_blank" rel="noopener"`.
  To change the address, search for `discovery1@ardeontechnologies.com` across the HTML — note the
  mailbox is `discovery1`, not `discovery`.
- **The contact form has no backend.** On submit, the handler in `assets/js/main.js` composes the
  enquiry and offers four routes to send it: Gmail web compose, Outlook web compose, `mailto:` for a
  desktop client, and copy-to-clipboard. It deliberately does *not* auto-navigate — an earlier
  version set `window.location.href` to a `mailto:` link, which does nothing at all and gives no
  error when the browser has no registered mail handler.
- Consequence to keep in mind: **nothing is captured unless the visitor presses send in whichever
  app they picked.** You have no record of anyone who composes and abandons. A form service
  (Formspree, Web3Forms, FormSubmit) or a serverless endpoint is the real fix — add a `fetch` to
  the endpoint inside the submit handler; the composed body is already built by `bodyOf()`.
- URL ceilings differ per target (`MAX_URL` 1900 for `mailto:`, `MAX_WEB_URL` 7000 for webmail), so
  `fit()` binary-searches the cut point for each rather than estimating: one character can
  percent-encode to nine. Over-long messages are truncated *visibly* with a marker instead of being
  silently dropped. `safeSlice` trims a trailing lone surrogate before encoding — without it,
  `encodeURIComponent` throws and the form breaks entirely for any message containing an emoji.
- The clipboard button uses `navigator.clipboard` and falls back to revealing and selecting the
  `#send-plain` textarea when that API is unavailable (non-HTTPS) or the permission is refused.
- Section imagery is loaded from the Unsplash CDN; swap for owned/licensed assets before launch
  if preferred. Industry cards use inline SVG icons instead of photos, so they never depend on
  an external image host.
- Compliance claims in the footer and badge strips (ISO 27001, SOC 2, PCI DSS, HIPAA, GDPR and
  India's DPDP Act 2023) are worded as *aligned / aware / readiness* rather than *certified*. Do not
  upgrade that wording to "certified" unless the certification actually exists — DPDP in particular
  has no certification scheme, so "DPDP-certified" would be meaningless as well as untrue.
- Statistics in the `.stats` blocks (15+ years, 6 industries, 99.9%, 24/7) are marketing
  figures carried over from the previous version of the site — confirm they are accurate before
  launch.
- Address: KGS, 16th E Cross, 1st Main, Pai Layout, Mahadevapura, Bengaluru, Karnataka 560016, India.
