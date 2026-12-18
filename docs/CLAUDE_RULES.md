# Rules for Claude in this repo

Paste or point Claude at this file at the start of a session, along with the repo URL.

## Scope
- Work only inside `dev/`. Never edit `prod/`, `backups/`, `docs/` or anything at the repo root unless Hawk asks for that file by name.
- Push only to the `dev` branch. Never push to `main`. Never force-push.
- Make one tool per folder: `dev/tools/<tool-name>/index.html`. Keep each tool self-contained (one HTML file, inline CSS and JS) unless Hawk asks for shared files.
- Add a link to every new tool on `dev/index.html`.

## Before pushing
- Clone fresh each session and read the current files first. Do not work from memory of an earlier session.
- Small changes: edit in place. Do not rewrite a whole file for a small fix.
- Run a syntax check on any JavaScript before committing.
- Commit messages: short, present tense, say what changed (e.g. "Add ZIP lookup to angle section").
- Do not commit secrets, tokens or personal data. If a token is needed to push, use it only for that session and never write it to a file.

## Content rules
- Keep text and code original. Do not copy wording or code from other sites.
- Data from memory (sun hours, ZIP ranges) is for testing only. Flag it in the commit message or notes until it is replaced with a real source.
- Keep a clear "estimates only, have a qualified person check wiring and fusing" disclaimer on any electrical tool.

## After pushing
- Tell Hawk which files changed and what to check on the Cloudflare preview.

## Site rules (AdSense sites)
- Never add AdSense scripts, ad units or tracking code to dev/. Use the `.ad-slot` placeholder.
- New tool pages start from `dev/tools/_template/` and keep its sections (intro, calculator, how-to, how it works, example, FAQ, related tools).
- Leave TODO markers in place for anything Hawk must supply (name, email, dates, publisher ID). Never invent contact details, a publisher ID or legal text as final.
- Keep ads, if any are added later, clearly separate from inputs and buttons.
