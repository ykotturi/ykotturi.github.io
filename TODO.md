# Website to-do list

Open tasks for the site. This file is excluded from the Jekyll build (see `exclude` in `_config.yml`), so it does not appear on the website.

## Open

- [ ] **Switch the main address to yasminekotturi.com once security vendors clear the domain.** Fortinet (re-review requested Dec 2026), alphaMountain, Gridinsoft and Seclookup rated the domain malicious from its old hosting (Fortinet since 2018); Forcepoint rated it suspicious. Check at virustotal.com. When it is clean, redo: Namecheap DNS (four A records for `@`: 185.199.108–111.153; CNAME `www` to `ykotturi.github.io`), add the custom domain in Settings, Pages, tick Enforce HTTPS, then set `url` in `_config.yml` to `https://yasminekotturi.com`. Until then, ykotturi.github.io is the main address and yasminekotturi.com forwards to it (Namecheap redirect).

## Done

- [x] **Zines page: upload a better photo of the zine.** The cover on the Zines page (`/zines/`), `images/zine-ai-policy-thumb.jpg`, is now a photo of printed copies on a campus table, cropped to 3:4 (600 × 800 px).
