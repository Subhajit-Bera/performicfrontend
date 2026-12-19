# Search release guide for performic.in

The site uses `https://performic.in` as its canonical origin. The application serves the catalogue from the existing public API. Review this checklist before sending new traffic to the site.

## Deployment and ownership

1. Verify domain ownership and nameserver delegation in the registrar account. Point the root and www at the actual frontend host, keep existing email records and provision HTTPS. Redirect HTTP and www to the equivalent HTTPS root-domain URL with its path and query intact. Do not redirect theperformic.com unless the owner confirms a migration and approves individual URL mappings.
2. Set `NEXT_PUBLIC_API_URL` including `/api` and `NEXT_PUBLIC_SERVER_URL` without that suffix at build time. If the frontend server has a separate route to the same API, set `CATALOGUE_API_URL` to its absolute API base including `/api`. Keep it server-only. Do not use localhost in a public build. Confirm the server and browser both receive JSON, including from `/universities?paginated=true&page=1&limit=9`. Confirm `CLIENT_URL` on the API includes the actual frontend origin. Verify login callbacks and secure cookies with real deployment settings.
3. Use protected previews and set `SEARCH_NOINDEX=true` on any non-public deployment. Vercel previews get a noindex header automatically. Remove the flag for the production host. Private account routes get an X-Robots-Tag policy. Access controls are still required. Keep staff and student data out of the public catalogue.
4. Provide real profile URLs only through `NEXT_PUBLIC_FACEBOOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL` and `NEXT_PUBLIC_X_URL`. Leave absent profiles unset. Verify legal business name, address, phone, campus partnerships, source rights, testimonials, fees, rating and outcome methodology with the owner.
5. Verify the domain property by DNS in Google Search Console. Optionally use `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` for HTML verification of supported properties. Submit `https://performic.in/sitemap.xml` to Google and Bing after the live checks pass. Check Search Console’s Search generative AI settings and inspect representative rendered URLs. Verify an eligible physical office in business listings. No automation claims ownership or submits URLs.
6. Review actual crawler logs and check for rate limits or platform challenges. Keep anonymous public pages accessible to search crawlers. Training choices are separate. A default allow policy is currently used. [Google guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [OpenAI crawler controls](https://developers.openai.com/api/docs/bots)

## Editorial review

The database is unchanged. The catalogue remains browsable via its existing UI. The default policy excludes explicitly held pages, incomplete records and exam details containing repeated test text from search. It cannot detect every bad fact. Set `REQUIRE_CONTENT_REVIEW=true` to restrict indexing of university, exam and course detail pages to the approved register. With an empty register that setting excludes all such detail pages. Listings need their own human review before publication.

Maintain `app/search/reviews.json` in version control using the exact English path. The following is an example, not an approval.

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
- Review the Bengali and Hindi homepage, about and contact with native speakers. Other pages retain the existing language selector. Avoid alternate-language claims for untranslated catalogue records.
- The city page shows matches from the full paginated stream catalogue. A city and stream combination becomes eligible when linked from a partner with at least two matching campuses. Check for real coverage and unique local value. Existing linked empty results remain usable and noindex.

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
npm run check:lighthouse
```

Run `npm run check:deployment` against the public deployment after DNS and host configuration. It verifies HTTPS, single-hop redirects, server-side access and credentialed browser CORS including OPTIONS without submitting any data. It defaults to the existing Render API. Set `NEXT_PUBLIC_API_URL` in the shell if the API moves. Add the exact approved origin `https://performic.in` to the deployed backend's comma-separated `CLIENT_URL` once domain control is confirmed. Preserve existing approved origins and verify the authentication redirect separately. Run `npm run check:search -- https://performic.in` after deployment.

The search check reads every sitemap page and the distinct local links found there. It also checks invalid examples, language tags and indexing controls. Run it against staging with representative data before using it on a large public catalogue. A deliberately noindexed preview will fail the indexability checks. The Lighthouse CI command requires Chrome, a compatible Node version (22.19 or later on the 22.x line) and npm access. It keeps reports under `.lighthouseci/`. No reports are uploaded to public storage. The measurements are lab samples.

Verify the following manually or with Playwright after each release.

- Check the homepage with and without JavaScript at phone and desktop widths. Open the language picker, switch languages, reload the localized URL and use Back.
- Test search, filtering, empty results, a second page with more than nine universities, URL sharing and a city with a matching campus outside the first 100 results.
- Verify university tabs, exam tabs, FAQ categories, login return paths, profile requirements, booking and application confirmation using test accounts.
- In staging only, simulate an upstream failure. Verify no false permanent record deletion, empty sitemap success or indexing of error pages. The initial catalogue fetch has a six-second timeout and two-minute revalidation. Existing browser retries remain on the homepage, list and detail views. Failed sitemap generation should be investigated immediately.

## Measurement

A consent-aware integration can listen for the browser event `performic:measurement`. The detail contains only the event name and UI language. Events include `counselling_view`, `booking_start`, `booking_confirmed`, `phone_click`, `contact_submitted` and `application_submitted`. Success events follow successful API responses. This implementation sends no analytics to an external service. Never add student names, notes, scores, emails, identifiers, free text or query strings.

Review search coverage, errors and completed bookings weekly. Compare branded and nonbranded traffic, landing pages, languages, Google generative search and Bing citations separately. Monthly, repeat an agreed set of student questions and record exact cited URLs, accuracy and missed sources. No ranking or citation is guaranteed.
