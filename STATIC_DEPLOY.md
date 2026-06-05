# Static Export → Hostinger (or any shared hosting)

This project is a TanStack Start SSR app, but you can also export it as a
plain static site for shared hosting like Hostinger.

## Build locally

```bash
bun install
bun run build:static
```

This produces a `dist-static/` directory containing:

```
dist-static/
├── index.html              ← /
├── about/index.html        ← /about
├── philosophy/index.html
├── portfolio/index.html
├── contact/index.html
├── assets/...              ← hashed JS/CSS/images
├── robots.txt
└── .htaccess               ← Apache routing rules
```

## Upload to Hostinger

1. Open **hPanel → Files → File Manager**
2. Go to `public_html/` and delete the default `default.php` / placeholder
   files (do NOT delete `.htaccess` if you have other rules)
3. Upload **the contents** of `dist-static/` into `public_html/`
   (the files must sit directly inside `public_html/`, not in a subfolder)
4. Visit your domain — the home page should load immediately

## Why it works

- Hostinger shared hosting serves static files only; it returned 403 before
  because there was no `index.html`
- The build script spins up the app locally, fetches every route, and writes
  a prerendered HTML file for each
- `.htaccess` makes Apache serve `/about/index.html` for `/about`, and falls
  back to `/index.html` for any client-side route so deep links work
