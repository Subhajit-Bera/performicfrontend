# Search release guide for performic.in

The site uses `https://performic.in` as its canonical origin. The application serves the catalogue from the existing public API. Review this checklist before sending new traffic to the site.

## Deployment and ownership

1. Verify domain ownership and nameserver delegation in the registrar account. Point the root and www at the actual frontend host, keep existing email records and provision HTTPS. Redirect HTTP and www to the equivalent HTTPS root-domain URL with its path and query intact. The owner chose performic.in as the only domain, so theperformic.com is not part of this release and there is nothing to migrate.
2. Set `NEXT_PUBLIC_API_URL` including `/api` and `NEXT_PUBLIC_SERVER_URL` without that suffix at build time. If the frontend server has a separate route to the same API, set `CATALOGUE_API_URL` to its absolute API base including `/api`. Keep it server-only. Do not use localhost in a public build. Confirm the server and browser both receive JSON, including from `/universities?paginated=true&page=1&limit=9`. Confirm `CLIENT_URL` on the API includes the actual frontend origin. Verify login callbacks and secure cookies with real deployment settings.
3. Use protected previews and set `SEARCH_NOINDEX=true` on any non-public deployment. Vercel previews get a noindex header automatically. Remove the flag for the production host. Private account routes get an X-Robots-Tag policy. Access controls are still required. Keep staff and student data out of the public catalogue.
4. Provide real profile URLs only through `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL` and `NEXT_PUBLIC_X_URL`. Leave absent profiles unset. Verify legal business name, address, phone, campus partnerships, source rights, testimonials, fees, rating and outcome methodology with the owner.
5. Verify the domain property by DNS in Google Search Console. Optionally use `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` for HTML verification of supported properties. Submit `https://performic.in/sitemap.xml` to Google and Bing after the live checks pass. Check Search Console’s Search generative AI settings and inspect representative rendered URLs. Verify an eligible physical office in business listings. No automation claims ownership or submits URLs.
6. Review actual crawler logs and check for rate limits or platform challenges. Keep anonymous public pages accessible to search crawlers. Training choices are separate. A default allow policy is currently used. [Google guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [OpenAI crawler controls](https://developers.openai.com/api/docs/bots)

## Optional services

- `NEXT_PUBLIC_GA_ID` switches on Google Analytics 4. Without it, no analytics code or banner appears. With it, visitors see a choice first and nothing loads until they accept. Account, login and staff pages are never measured. Rebuild after you set it.
- `INDEXNOW_KEY` (8 to 128 letters, numbers or hyphens) tells Bing about changed pages. Set it on the live frontend, open `/indexnow.txt` to check it, then run `npm run indexnow` for a preview and `INDEXNOW_KEY=... npm run indexnow -- --submit` to send.
- Testimonials are off. Set `showTestimonials` to `true` in `app/search/site.js` only when every quote comes from a real family that agreed in writing. Replace the sample quotes in `app/i18n/translations.js` first.

## Guide dates

On launch day, set `published` for every guide in `app/search/guides.js` to that date and rebuild. A guide added later gets its own date. Never change `published` afterwards. Change `updated` only on the day somebody checks the facts again. The search check fails on the live domain if a publication date is missing, and anywhere if it is later than the modification date.

## Load the launch content

The build no longer runs the sample seed, and the seed refuses to run in production. After the migrations, run these from the backend directory with the production `DATABASE_URL`. Back up the database first. Both commands only show a preview until you add `-- --apply`.

1. `npm run content` fills six exam pages and four Kolkata engineering colleges. In existing records it changes only fields that are empty or still equal the old sample value.
2. `npm run clean:samples` removes the four invented partners, the sample ratings, each sample placement figure that nobody has changed, and the two published default passwords.

Read the whole preview before you apply. It prints every sample value that will go. A field is changed only while it is empty or exactly equal to the old sample, so an edited value stays even inside the same record. Two limits remain: a field that you emptied on purpose is filled again, and a figure that you confirmed is removed if it is identical to the sample. Enter those again afterwards.

If a public database ever had the default admin account, change that password now. The content sources are in `SEARCH-SOURCES.md`.

Use a paid backend instance at launch. A free Render service sleeps after 15 minutes and takes about a minute to wake, which is longer than the ten seconds that the frontend waits.

## Deploy the catalogue and frontend together

1. Confirm the existing backend migration `0007_seo_metadata.sql` is applied. Back up the target database before running pending migrations. This patch needs no new columns. Deploy the updated API first. Check that `/api/exams` includes a boolean `has_placeholder` and that review dates use YYYY-MM-DD. The frontend can read an older exam list by requesting details in small batches during rollout.
2. Build the frontend with the public API settings. Confirm the six translated routes in each language, public directory pages and sample detail pages. Fetch the sharing cards at `/social/{section}/{slug}`. Eligible detail cards should return 1200 × 630 PNGs. Held records should return 404 at the card endpoint.
3. Read `/sitemap.xml`, `/llms.txt` and `/llms-full.txt` after API caches refresh. The short reference can sample 20 per directory. The full reference should list every eligible detail page. API outages should produce an error instead of a successful truncated list. The references are optional discovery aids. Check actual visibility in search and referral reports.

## Editorial review

Open `/admin/seo` to manage titles, descriptions, public review details and manual exclusion. Partial updates keep omitted settings. A blank field deliberately clears its value. Use a public reviewer name, an official HTTPS source, an academic year, the real verification date and a next review date. Calendar days use Kolkata time. Never enter a future verification date. Clicking **Verify today** fills dates only. It does not check the facts.

**Ready** means the custom metadata and review fields are complete and current with no manual exclusion or detected test content. It does not confirm indexing. The default policy allows untouched records with generated metadata. An incomplete or expired review, a manual exclusion or repeated exam test content holds the detail page out of the sitemap and AI references and adds a noindex instruction. It stays browsable. Directory snippets can remain visible. Remove inaccurate or private information at the source.

Set `REQUIRE_CONTENT_REVIEW=true` to require current reviews on all catalogue detail pages. The legacy register in `app/search/reviews.json` is a fallback only when there are no database review fields for that path and no manual exclusion. Clearing every review field may reactivate that fallback. Use the exclusion checkbox to keep a page on hold. Example register entry for documentation only:

```json
{
  "/exams/example": {
    "status": "draft",
    "year": "2026–27",
    "reviewer": "Replace with the real reviewer",
    "source": "https://example.org/official-notice",
    "checked": "2026-12-18",
    "nextReview": "2026-12-25"
  }
}
```

- Use draft, reviewed, then published. Only current published entries with a reviewer, year and HTTPS source display an attribution. Overdue reviews become noindex. Never mark a sample record as approved.
- The register governs search eligibility and attribution, not access or confidentiality. Do not save unpublished private data in public endpoints. Correct stale information in the admin UI. Put an affected page on hold before changing a reviewed source or academic year. Rebuild when the register changes.
- Before an admissions round, verify the applicable year, programme, campus, fees and official notice. Check dates daily during active rounds. Checked-at dates describe human review, not database writes.
- Review the Bengali and Hindi home, about, contact, counselling, guide directory and WBJEE guide pages with native speakers. The other seven guides are in English. Other pages retain the existing language selector. Avoid alternate-language claims for untranslated catalogue records.
- The city page shows matches from the full paginated stream catalogue. A city and stream combination becomes eligible with three matching campuses, or with two when a partner links to it. Check for real coverage and unique local value. Existing linked empty results remain usable and noindex.

## Release checks

Use the normal production build and start it against a matching test API. The local browser, server and API must agree on their origins. Run the following from the frontend directory.

```sh
npm run lint
npm run build
npm start
```

From a second terminal run the following against the public-mode test instance.

```sh
npm run check:search -- http://localhost:3000
npm run check:outage -- http://localhost:3001/api
npm run check:lighthouse
```

Run `npm run check:deployment` against the public deployment after DNS and host configuration. It verifies HTTPS, single-hop redirects, server-side access and credentialed browser CORS including OPTIONS without submitting any data. It defaults to the existing Render API. Set `NEXT_PUBLIC_API_URL` in the shell if the API moves. Add the exact approved origin `https://performic.in` to the deployed backend's comma-separated `CLIENT_URL` once domain control is confirmed. Preserve existing approved origins and verify the authentication redirect separately. Run `npm run check:search -- https://performic.in` after deployment.

The search check reads every sitemap page and the distinct local links found there. It also checks invalid examples, language tags and indexing controls. Run it against staging with representative data before using it on a large public catalogue. A deliberately noindexed preview will fail the indexability checks. The Lighthouse CI command requires Chrome, a compatible Node version (22.19 or later on the 22.x line) and npm access. It keeps reports under `.lighthouseci/`. No reports are uploaded to public storage. The measurements are lab samples.

The outage check starts its own copy of the production build, breaks the API in three ways and then restores it. Pages must return 500 without permission for a shared cache to reuse them, and 200 again on the first request after recovery. Run it in every release, because a later `loading.js` or Suspense boundary could turn these errors into status 200.

Cache hits can only be checked on the live host. Request the same public page twice with `curl -I` and look for `x-vercel-cache: HIT` or `STALE`. Compare `/`, `/bn` and `/hi`, and repeat while signed in. On a host other than Vercel, public pages are not stored by a shared cache with these headers.

Verify the following manually or with Playwright after each release.

- Check the homepage with and without JavaScript at phone and desktop widths. Open the language picker, switch languages, reload the localized URL and use Back.
- Test search, filtering, empty results, a second page with more than nine universities, URL sharing and a city with a matching campus outside the first 100 results.
- Verify university tabs, exam tabs, FAQ categories, login return paths, profile requirements, booking and application confirmation using test accounts.
- In staging only, simulate an upstream failure. Verify no false permanent record deletion, empty sitemap success or indexing of error pages. The initial catalogue fetch has a ten-second timeout and two-minute revalidation. If the API is down, catalogue pages return HTTP 500, so search engines retry instead of dropping them. Existing browser retries remain on the homepage, list and detail views. Failed sitemap generation should be investigated immediately.

## Measurement

The optional Google Analytics integration listens for the browser event `performic:measurement`. The detail contains only the event name and UI language. Events include `counselling_view`, `booking_start`, `booking_confirmed`, `phone_click`, `contact_submitted` and `application_submitted`. Success events follow successful API responses. Nothing goes to an external service unless `NEXT_PUBLIC_GA_ID` is set and the visitor accepts. Never add student names, notes, scores, emails, identifiers, free text or query strings.

Review search coverage, errors and completed bookings weekly. Compare branded and nonbranded traffic, landing pages, languages, Google generative search and Bing citations separately. Monthly, repeat an agreed set of student questions and record exact cited URLs, accuracy and missed sources. No ranking or citation is guaranteed.
