# Nissim Work website

Static, bilingual (English and Korean) website for Nissim Work (닛심워크), hosted free on GitHub Pages.

Live site: https://nissim.work/

## Files

- `index.html`: one page, all sections, with English and Korean text kept side by side, and JSON-LD for the business, the founder, the three services and the FAQ
- `assets/site.css`: styles
- `assets/site.js`: language switch, remembering the last choice in the browser
- `assets/`: images (including the founder and Empowered By Industry event photos, and the five game screenshots `game-*.jpg`), logo files, favicons and the two Korean font files
- `robots.txt`: allows search engines and AI crawlers, points to the sitemap
- `sitemap.xml`: the single canonical URL, with hreflang alternates for both languages
- `llms.txt`: a plain text summary for AI agents
- `CNAME`: written by GitHub when the custom domain was saved in Settings, Pages. Do not delete it.

## Language switch

English is the default. The `EN` / `한국어` buttons in the header swap the text without reloading the page, and the choice is remembered in that browser.

## Pointing nissim.work at this site

The domain is registered at Name.com and its DNS is served by Name.com's nameservers, so both records below are made in the Name.com control panel.

1. Sign in at name.com, then open `My Domains` at the top right, click `nissim.work`, then `Manage DNS Records`.
2. Make sure nothing else claims the bare domain first. There should be no `ANAME` record with an empty Host, and no URL forwarding turned on for `nissim.work`. Either one overrides the A records below.
3. Add four `A` records. Type `A`, leave the `Host` field empty (Name.com uses a blank host for the bare domain, not the @ symbol), put the address in `Answer`, leave TTL at 300, then `Add Record`. Repeat four times:

   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153

4. Find the existing `CNAME` record whose Host is `www` and whose Answer is `ghs.googlehosted.com`. Edit that Answer to `nissimworks.github.io` and save. Do not create a second www record.
5. Leave the `TXT` record with the Google site verification string in place.
6. In GitHub, open the repository, `Settings`, then `Pages`, type `nissim.work` in `Custom domain` and save. GitHub commits a `CNAME` file to the repository on its own.
7. Wait for the DNS check to pass, then tick `Enforce HTTPS`. The certificate usually appears within an hour of DNS resolving.

DNS can take up to a day to propagate, usually minutes.

Note: once the custom domain is saved, the `nissimworks.github.io/nissim-work/` address starts redirecting to `nissim.work`. Review the site on the github.io address before the switch, and on the domain after it.

## Publishing

Any commit to `main` is published automatically by GitHub Pages, usually within a minute.
