# Launching calculators.solar

## 1. Cloudflare: create the production project
- Workers & Pages > Create > Pages > Connect to Git > Quick-Solar.
- Project name: `calculators-solar` (any name works).
- Production branch: `main`. Build command: blank. Build output directory: `prod`.
- After the first deploy: project > Custom domains > add `calculators.solar` and `www.calculators.solar`.

## 2. Move the domain off the dev project
- Open the dev project > Custom domains, and remove `calculators.solar` there first.
- Dev stays on its pages.dev address and keeps its search-engine block.

## 3. Redirect www to the bare domain
- Cloudflare dashboard for the domain > Rules > Redirect Rules.
- If hostname equals `www.calculators.solar`, redirect to `https://calculators.solar` keeping the path, status 301.

## 4. Email
- If the domain's DNS is on Cloudflare: Email > Email Routing, create `admin@calculators.solar`, forward it to your inbox, and send yourself a test.

## 5. Check the live site
- `/robots.txt` allows crawling and lists the sitemap. `/sitemap.xml` lists 9 pages. `/404.html` appears for a bad address.
- View source on a tool page: canonical points to calculators.solar, and there is no "dev" wording anywhere.
- Test every calculator on a phone.

## 6. Search Console
- Add `calculators.solar` as a property (Domain verification works through Cloudflare DNS), then submit `https://calculators.solar/sitemap.xml`.

## 7. AdSense (later)
- Apply only once the content is solid. Then add `prod/ads.txt` (see `docs/ads.txt.example`), the consent tool, and the ad code. Follow `docs/ADSENSE_CHECKLIST.md`.
