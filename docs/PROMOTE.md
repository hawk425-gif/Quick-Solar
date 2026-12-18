# Promoting a tool from dev/ to prod/

Done by hand. Checklist:

1. Copy `dev/tools/<tool>/` into `prod/tools/<tool>/`.
2. Open the tool's `index.html` and:
   - Replace the `claude:search` meta tag with a normal `<meta name="description">` (150-160 characters).
   - Add a `<link rel="canonical">` with the full production URL.
   - Add Open Graph tags (title, description, URL) for link previews.
   - Add FAQ or SoftwareApplication structured data (JSON-LD) if wanted.
   - Add real explanatory text around the tool (how it works, assumptions, FAQ). Calculator-only pages rank poorly.
3. Confirm any test-only data (sun hours, ZIP table) has been replaced with a real source.
4. Do NOT copy `dev/robots.txt` or `dev/_headers`. They block search engines. Prod needs its own `robots.txt` that allows crawling and points to a sitemap.
5. Add the tool to `prod/sitemap.xml` and to the prod index page.
6. Snapshot the previous prod version into `backups/` first.
7. Merge to `main`. Cloudflare deploys it.

## Extra steps for AdSense sites

8. Copy docs/ads.txt.example to prod/ads.txt and put in your real publisher ID.
9. Finish About, Contact, Privacy and Terms (no TODO text left) and set the real year, owner name and email.
10. Add your consent tool and the AdSense script to prod pages only, then replace each dev ad-slot placeholder with the real ad unit. Keep the reserved height.
11. Re-read docs/ADSENSE_CHECKLIST.md.
