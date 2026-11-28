# Nissim Work website

Static, bilingual (English and Korean) website for Nissim Work (닛심워크), hosted free on GitHub Pages.

Live preview: https://nissimworks.github.io/nissim-work/

## Files

- `index.html` one page, all sections, with English and Korean text kept side by side
- `assets/site.css` styles
- `assets/site.js` language switch, remembering the last choice in the browser
- `assets/` images, logo files and favicons
- `CNAME` is intentionally absent for now. It is added only when the domain is switched to GitHub Pages.

## Language switch

English is the default. The `EN` / `한국어` buttons in the header swap the text without reloading. The choice is remembered per browser.

## Pointing nissim.work at this site

The domain is registered at Name.com and its DNS is managed by Name.com. Two changes are needed there, plus one setting on GitHub.

1. Name.com, Domain Names, nissim.work, DNS Records. Add four `A` records for the host `@`:

   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153

2. Change the existing `CNAME` record for the host `www` so it points to `nissimworks.github.io` instead of `ghs.googlehosted.com`.

3. In the repository, Settings, Pages, Custom domain, enter `nissim.work` and save. This writes the `CNAME` file. Then tick `Enforce HTTPS` once the certificate is issued (usually within an hour).

4. Optional but recommended: keep the domain verified in the GitHub account settings so a future DNS mishap cannot release it.

## Publishing

Any commit to `main` is published automatically by GitHub Pages.
