# Website to-do list

Open tasks for the site. This file is excluded from the Jekyll build (see `exclude` in `_config.yml`), so it does not appear on the website.

## Open

- [ ] **Serve the site at yasminekotturi.com** (keep ykotturi.github.io working; GitHub redirects it to the custom domain automatically, path by path). Do the steps in this order:
  1. **DNS, at the domain registrar.** For the root domain (`@`), add four A records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`. For `www`, add a CNAME record pointing to `ykotturi.github.io`. Remove any other A or CNAME records for `@` and `www`.
  2. **Optional, recommended: verify the domain on GitHub** (account Settings, Pages, Add a domain), so no other GitHub account can claim it.
  3. **Repository Settings, Pages, Custom domain:** enter `yasminekotturi.com` and save, but only once the DNS records from step 1 are in place. Saving this makes GitHub start redirecting ykotturi.github.io to the new domain. When the DNS check passes, tick **Enforce HTTPS**.
  4. **Then change `url` in `_config.yml`** to `https://yasminekotturi.com`. Do not change it earlier: the site builds the addresses of its CSS, scripts and images from `url`, so changing it before the domain works would break the styling and images.

## Done

- [x] **Zines page: upload a better photo of the zine.** The cover on the Zines page (`/zines/`), `images/zine-ai-policy-thumb.jpg`, is now a photo of printed copies on a campus table, cropped to 3:4 (600 × 800 px).
