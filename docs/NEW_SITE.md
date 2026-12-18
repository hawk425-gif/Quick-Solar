# Starting a new site from this repo

Each site gets its own repo with the same layout, and two Cloudflare Pages projects (dev from the dev branch, prod from main).

1. Create a new GitHub repo and copy this repo's contents into it (leave out .git).
2. In dev/: change the site name in the header and footer of every page (search for "Solar Tools" and "SolarTools"), the homepage text, and the About, Contact, Privacy and Terms pages. Remove all TODO comments once each is filled in.
3. Remove tools/solar-calculator and add the new site's tools by copying dev/tools/_template.
4. Update README.md and the Cloudflare table with the new project names.
5. Work through docs/ADSENSE_CHECKLIST.md before applying for ads.

The 100-project limit on Cloudflare Pages counts every project, so two per site gives about 50 sites per account.
