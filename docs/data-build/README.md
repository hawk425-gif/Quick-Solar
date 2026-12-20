# Location data

The calculators look up ZIP codes and city names from files in `assets/data/`. Nothing is requested from third parties while someone uses the site.

## Sources
- **US ZIP codes:** US Census Bureau ZIP Code Tabulation Areas, via the npm package `us-zips` (MIT). The latitude is the centre of each area. Government data, no attribution required, but we credit it.
- **Cities:** GeoNames (geonames.org), via the npm package `all-the-cities` (MIT code, GeoNames data under CC BY 4.0). Attribution is required and is on the About page and under the calculators.

## Rebuilding
    npm i us-zips all-the-cities
    NODE_PATH=node_modules node docs/data-build/build.js dev/assets/data

Then copy the files to `prod/assets/data/` when promoting. Check the numbers (see the test list in this file's commit message) before shipping.

## Notes
- US places with 1,500 or more people, and world cities with 15,000 or more, are included.
- ZIP files are split by first digit and city files by first letter, so a visitor only downloads the pieces they need.
- Latitudes are rounded to two decimals, which is plenty for panel tilt and sun-hour estimates.
