# Ardeon Technologies — Website

Static marketing website for **ardeontechnologies.com** — healthcare data & app solutions.

## Pages
- `index.html` — Home (hero, services, interoperability, tech stack, process, open source)
- `services.html` — Full service catalog + engagement models
- `solutions.html` — Packaged interoperability / data / AI / app solutions
- `industries.html` — Verticals served
- `about.html` — Company story, values
- `contact.html` — Contact form, address, map, FAQ

## Assets
- `assets/css/style.css` — Design system and all styles
- `assets/js/main.js` — Nav, scroll reveals, FAQ accordion, form handler

## Run locally
Any static server works, e.g.:

```
python -m http.server 8080
```

Then open http://localhost:8080

## Deploy
Upload the folder to any static host (Netlify, Vercel, S3 + CloudFront, GitHub Pages, Nginx) and point `ardeontechnologies.com` at it.

## Notes
- The contact form is a front-end demo (shows a success message). Wire the `submit` handler in `assets/js/main.js` to a backend, form service, or email API for production.
- Section imagery is loaded from Unsplash CDN; swap for owned/licensed assets before launch if preferred.
- Address: Pai Layout, Mahadevapura, Bengaluru, Karnataka 560016, India.
