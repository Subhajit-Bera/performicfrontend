// Usage: npm run check:search -- http://localhost:3000
import { strict as assert } from 'node:assert';

const origin = new URL(process.argv[2] || 'http://localhost:3000').origin;
const canonicalHost = 'https://performic.in';
const errors = [];
const titles = new Set();
const descriptions = new Set();
const links = new Set();
const reviewHolds = [];
const fetchPath = async path => {
    const url = new URL(path, origin);
    assert.equal(url.origin, origin);
    const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(20000) });
    const html = await response.text();
    return { status: response.status, html, robots: response.headers.get('x-robots-tag') || '' };
};
const tag = (html, name, key, value) => (html.match(new RegExp('<' + name + '\\b[^>]*>', 'gi')) || [])
    .find(t => new RegExp('\\b' + key + '="' + value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '"', 'i').test(t)) || '';
const attr = (t, key) => t.match(new RegExp('\\b' + key + '="([^"]*)"', 'i'))?.[1];
const checked = async (label, check) => {
    try { await check(); }
    catch (error) { errors.push(label + ' — ' + error.message.slice(0, 180)); }
};

const robots = await fetchPath('/robots.txt');
assert.equal(robots.status, 200);
assert.ok(robots.html.includes('Sitemap: ' + canonicalHost + '/sitemap.xml'));
assert.doesNotMatch(robots.html, /^Disallow:\s*\/\s*$/im);
for (const asset of ['/llms.txt', '/llms-full.txt']) {
    await checked(asset, async () => {
        const res = await fetchPath(asset);
        assert.equal(res.status, 200);
        assert.ok(res.html.includes(canonicalHost), 'Missing canonical host in ' + asset);
    });
}
for (const og of ['/opengraph-image', '/twitter-image']) {
    await checked(og, async () => {
        const res = await fetch(new URL(og, origin), { redirect: 'manual', signal: AbortSignal.timeout(20000) });
        assert.equal(res.status, 200);
        assert.match(res.headers.get('content-type') || '', /^image\/png/i);
    });
}
const sitemap = await fetchPath('/sitemap.xml');
assert.equal(sitemap.status, 200, 'Sitemap unavailable. Check the catalogue API.');
const paths = [...sitemap.html.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, value]) => {
    const url = new URL(value.replaceAll('&amp;', '&'));
    assert.equal(url.origin, canonicalHost);
    return url.pathname + url.search;
});
assert.equal(new Set(paths).size, paths.length, 'Duplicate sitemap entries');
for (const path of ['/', '/universities', '/courses', '/exams', '/guides', '/guides/neet-counselling', '/guides/jee-main-josaa-counselling', '/guides/college-fee-comparison', '/guides/after-class-12-career-options', '/hi', '/bn', '/hi/guides', '/bn/guides', '/contact']) {
    assert.ok(paths.includes(path), 'Missing ' + path);
}
for (const path of paths) {
    await checked(path, async () => {
        assert.doesNotMatch(path, /^\/(profile|agent|admin|auth|book-appointment|register|login)\b/);
        const { html, status, robots } = await fetchPath(path);
        assert.equal(status, 200);
        for (const [, path] of html.matchAll(/<a\b[^>]*\bhref="(\/(?!\/)[^"]*)"/gi)) {
            const url = new URL(path.replaceAll('&amp;', '&'), origin);
            if (url.origin === origin) links.add(url.pathname + url.search);
        }
        const title = html.match(/<title\b[^>]*>([^<]+)<\/title>/i)?.[1];
        const desc = attr(tag(html, 'meta', 'name', 'description'), 'content');
        assert.ok(title && !titles.has(title), 'Missing or duplicate title');
        assert.ok(desc && !descriptions.has(desc), 'Missing or duplicate description');
        titles.add(title);
        descriptions.add(desc);
        assert.doesNotMatch(robots + tag(html, 'meta', 'name', 'robots'), /noindex/i);
        const canonical = attr(tag(html, 'link', 'rel', 'canonical'), 'href');
        assert.equal(new URL(canonical).href, canonicalHost + path);
        const h1Count = (html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || []).length;
        assert.equal(h1Count, 1, 'Expected exactly 1 H1, found ' + h1Count);
        const imgsMissingAlt = (html.match(/<img\b[^>]*>/gi) || []).filter(img => !/\balt="/i.test(img));
        assert.equal(imgsMissingAlt.length, 0, 'Found image without alt attribute');
        const lang = path.match(/^\/(bn|hi)(?:\/|$)/)?.[1] || 'en';
        assert.ok(html.includes('<html lang="' + lang + '"'), 'Wrong server language');
        if (lang !== 'en' || ['/', '/about', '/contact', '/admission-counselling-kolkata', '/guides'].includes(path)) {
            for (const alt of ['en-IN', 'bn-IN', 'hi-IN', 'x-default']) {
                assert.ok(html.toLowerCase().includes('hreflang="' + alt.toLowerCase() + '"'), 'Missing ' + alt);
            }
        }
        const structured = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
            .map(m => JSON.parse(m[1]));
        if (path === '/') {
            assert.ok(structured.some(data => data['@type'] === 'Organization'), 'Missing Organization schema');
            assert.ok(structured.some(data => data['@type'] === 'WebSite'), 'Missing WebSite schema');
            for (const section of ['universities', 'courses', 'exams']) {
                assert.ok(html.includes('href="/' + section + '/'), 'Missing ' + section + ' links');
            }
        }
        if (['/about', '/contact', '/admission-counselling-kolkata', '/guides', '/guides/wbjee-choice-filling', '/guides/neet-counselling', '/guides/jee-main-josaa-counselling', '/guides/college-fee-comparison', '/guides/after-class-12-career-options'].includes(path)) {
            assert.ok(structured.some(data => data['@type'] === 'Organization'), 'Missing Organization schema');
        }
        if (/^\/universities\//.test(path)) {
            assert.ok(structured.some(data => data['@type'] === 'CollegeOrUniversity'), 'Missing CollegeOrUniversity schema');
        }
        if (/^\/courses\//.test(path)) {
            assert.ok(structured.some(data => data['@type'] === 'CollectionPage'), 'Missing CollectionPage schema');
        }
        if (/^\/exams\//.test(path)) {
            assert.ok(html.includes('id="exam-panel-syllabus"'), 'Exam Syllabus panel missing from SSR HTML');
            assert.ok(html.includes('id="exam-panel-exam-pattern"'), 'Exam Pattern panel missing from SSR HTML');
        }
        if (/^\/universities\//.test(path)) {
            assert.ok(html.includes('id="uni-panel-placements"'), 'Placements panel missing from SSR HTML');
        }
        if (/^\/(universities|exams|courses)\//.test(path)) {
            assert.ok(structured.some(data => data['@type'] === 'BreadcrumbList'), 'Missing breadcrumbs');
        }
    });
}
for (const path of ['/login', '/register', '/auth/callback', '/admin', '/profile', '/agent', '/book-appointment', '/universities?search=example']) {
    await checked(path, async () => {
        const { html, robots } = await fetchPath(path);
        assert.match(robots + tag(html, 'meta', 'name', 'robots'), /noindex/i);
    });
}
for (const section of ['universities', 'courses', 'exams']) {
    await checked(section, async () => assert.equal((await fetchPath('/' + section + '/missing-performic-check')).status, 404));
}
for (const path of links) {
    if (paths.includes(path)) continue;
    await checked(path, async () => {
        const { status, html, robots } = await fetchPath(path);
        assert.ok(status >= 200 && status < 400, 'Broken internal link, status ' + status);
        if (/^\/(courses|exams|universities)\//.test(path)) {
            assert.match(robots + tag(html, 'meta', 'name', 'robots'), /noindex/i, 'Indexable detail absent from sitemap');
            reviewHolds.push(path);
        }
    });
}
console.log(links.size + ' distinct internal links. Detail pages held for review:', reviewHolds);
console.log(paths.length + ' sitemap URLs checked, ' + errors.length + ' issues');
if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
}
