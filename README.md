# jomoljoz.github.io

My personal site. Astro, one page, deployed to GitHub Pages.

## Run

    npm install
    npm run dev
    npm test            # unit tests
    npm run test:e2e    # browser tests (run `npx playwright install chromium` once)

## Edit the content

All text for jobs, skills, certificates and education is in `src/data/profile.ts`.

## Tracking

Tracking is off until a GTM container ID is set.

1. In the GitHub repo, add the Actions variable `PUBLIC_GTM_ID`.
2. In GTM, add the GA4 configuration tag.
3. In GTM, add Custom Event triggers for `contact_email_click` and `contact_linkedin_click`.

The site sets Consent Mode v2 to denied until the reader selects Accept.
