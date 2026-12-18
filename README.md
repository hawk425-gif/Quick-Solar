# solar-tools

Small static web tools (solar calculators and similar). No build step.

## Layout

    dev/        Work in progress. Claude edits here (branch: dev). Not indexed.
      index.html
      robots.txt       blocks search engines
      _headers         X-Robots-Tag noindex
      assets/site.css  shared site styles (header, footer, text pages)
      assets/tool.css  styles shared by the calculator pages
      assets/location.js  ZIP / city / latitude lookup shared by the calculators
      assets/units.js     US / Metric toggle (remembered in the browser)
      about/ contact/ privacy/ terms/   required site pages (drafts with TODOs)
      tools/
        _template/index.html    starting point for a new tool page
        solar-calculator/index.html   panels, battery, inverter, cables
        panel-angle/index.html        best tilt by location
        battery-runtime/index.html    runtime from Ah, volts and load
        wire-size/index.html          cable size by voltage drop
    prod/       Live site. Managed by hand.
    backups/    Manual snapshots. Managed by hand.
    docs/
      CLAUDE_RULES.md      what Claude may and may not do here
      PROMOTE.md           checklist for moving a tool from dev/ to prod/
      ADSENSE_CHECKLIST.md before applying for and showing ads
      NEW_SITE.md          how to start another site from this layout
      ads.txt.example      format for prod/ads.txt

## Branches

- `main`  : production. Protect it (require a pull request, no direct pushes).
- `dev`   : where Claude pushes. Merge to `main` yourself when ready.

## Cloudflare setup (two projects, same repo)

Check Cloudflare's current docs first; their static-hosting options have been changing.

| Project | Production branch | Build command | Output directory |
|---|---|---|---|
| solar-tools-dev  | dev  | (none) | dev  |
| solar-tools-prod | main | (none) | prod |

Each project gets its own address. The dev site is blocked from search engines.

## First-time setup

    git init
    git add .
    git commit -m "Initial layout"
    git branch -M main
    git remote add origin https://github.com/<you>/solar-tools.git
    git push -u origin main
    git checkout -b dev
    git push -u origin dev

Then protect `main` in GitHub: Settings > Branches > add a rule for `main`.
