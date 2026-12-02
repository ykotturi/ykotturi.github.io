# Website to-do list

Open tasks for the site. This file is excluded from the Jekyll build (see `exclude` in `_config.yml`), so it does not appear on the website.

## Open

- [ ] **Accessibility: darken the link colour.** The site's link colour, `#52adc8` (`$info-color` in `_sass/_variables.scss`), has a contrast ratio of 2.57:1 on white; WCAG AA requires 4.5:1 for body text. `#237a94` (4.9:1) keeps the same hue. Links inside paragraphs would then also need an underline, because a darker link colour is too close to the grey body text to be distinguished by colour alone.
- [ ] **Accessibility: smaller contrast fixes.** News dates in the home-page sidebar (`#8a96a0`, 3.0:1; `#6b7680` gives 4.6:1), the "current" badge on the Teaching page (white on `#28a745`, 3.1:1; `#1e7e34` gives 5.1:1), and the citation text on `/cv/` (`#9ba1a6`, 2.6:1).
- [ ] **Accessibility: captions for the AI Help Desk video.** `files/ahd-testimonial.mp4` has no caption track. Add a WebVTT file and a `<track kind="captions">` element in `_pages/aihelpdesk.md`.

## Done

- [x] **Serve the site at yasminekotturi.com.** DNS at Namecheap (BasicDNS): four A records for `@` (185.199.108–111.153) and a CNAME for `www` to `ykotturi.github.io`. Custom domain saved in the repository's Pages settings (`CNAME` file); `url` in `_config.yml` set to `https://yasminekotturi.com`. ykotturi.github.io redirects to the new domain. Remaining: tick **Enforce HTTPS** in Settings, Pages once GitHub has issued the certificate.

- [x] **Zines page: upload a better photo of the zine.** The cover on the Zines page (`/zines/`), `images/zine-ai-policy-thumb.jpg`, is now a photo of printed copies on a campus table, cropped to 3:4 (600 × 800 px).
