# Website Steffi Eulitz

Static site (Eleventy) with Decap CMS. Content lives in `src/content/{de,en,es}`, shared data in `src/_data`.

- Build: `npm install && npm run build` (output folder `_site`)
- CMS: `/admin/` on the live site (login with GitHub), configured in `src/static/admin/config.yml`
- Worker (`worker/index.js`, `wrangler.jsonc`) serves the site and handles the CMS login
  (needs the secrets `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`) 
