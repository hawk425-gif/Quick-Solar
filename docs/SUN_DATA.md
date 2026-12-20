# Worst-month sun hours (NLR PVWatts)

The System Size Calculator fills in "peak sun hours" with the lowest month of the year for the chosen location, using the US National Laboratory of the Rockies (NLR, formerly NREL) PVWatts service. Monthly "solar radiation" in kWh/m2/day is the same number as peak sun hours.

## How it works
1. The page resolves a ZIP or city to latitude and longitude (bundled data, no outside calls).
2. It calls our own `/api/sun?lat=..&lon=..` (the function in `functions/api/sun.js`).
3. The function calls NLR's PVWatts v8 service with the secret key, at a tilt equal to the latitude, facing the equator, and returns the 12 monthly values, the lowest one and the annual average.
4. Answers are cached for 30 days per 0.1 degree square, so repeat lookups cost nothing.
5. If anything fails, the page falls back to the rough built-in annual average and says so.

## One-time setup (do for BOTH Cloudflare Pages projects, dev and prod)
1. Get a free API key at https://developer.nlr.gov (sign up page on that site).
2. Cloudflare dashboard > Workers & Pages > the project > Settings > Variables and Secrets.
3. Add a variable named `NLR_API_KEY`, type Secret, value = your key. Add it for Production (and Preview if you want branch previews to work).
4. Deploy again (Deployments > Retry, or push a commit). Secrets only reach new deployments.
5. Test: open `https://YOUR-SITE/api/sun?lat=45.78&lon=-108.5`. You should see JSON starting with `{"ok":true`.

## Troubleshooting
- `{"ok":false,"error":"not configured"}` (503): the secret is missing or the project has not been redeployed since adding it.
- `{"ok":false,"error":"no data"}` (502): NLR had no data for that point, rejected the key, or is down. Check the key at developer.nlr.gov.
- `bad coordinates` (400): the request had a bad latitude or longitude.
- The free key allows about 1,000 requests an hour. Caching keeps normal use far below that. If traffic grows, add a Cloudflare rate-limiting rule for `/api/sun`.

## Notes
- Tilt is set to the latitude (a fixed mount). A steeper winter tilt would raise the worst-month figure a little.
- The key is only in Cloudflare. Never commit it to the repo or paste it into a page.
- NLR's own site: https://pvwatts.nlr.gov/
