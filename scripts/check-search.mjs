// Usage: npm run check:search -- http://localhost:3000
import { strict as assert } from 'node:assert';
import { guidePath, guides } from '../app/search/guides.js';
import { translated } from '../app/search/site.js';

const origin = new URL(process.argv[2] || 'http://localhost:3000').origin;
const canonicalHost = 'https://performic.in';
const errors = [];
const titles = new Set();
const descriptions = new Set();
const links = new Set();
const reviewHolds = [];
const references = new Map();
const detail = /^\/(universities|courses|exams)\//;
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
        assert.match(res.robots, /noindex/i);
        references.set(asset, new Set([...res.html.matchAll(/\]\((https:\/\/performic\.in\/[^)]*)\)/g)]
            .map(match => new URL(match[1]).pathname).filter(path => detail.test(path))));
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
for (const path of ['/', '/universities', '/courses', '/exams', ...guides.map(g => guidePath(g.slug)), ...translated.flatMap(path => [path, '/bn' + (path === '/' ? '' : path), '/hi' + (path === '/' ? '' : path)])]) {
    assert.ok(paths.includes(path), 'Missing ' + path);
}
for (const [asset, urls] of references) {
    for (const url of urls) assert.ok(paths.includes(url), asset + ' lists a held or missing page ' + url);
    if (asset === '/llms-full.txt') assert.deepEqual(urls, new Set(paths.filter(p => detail.test(p))));
}
for (const path of paths) {
    await checked(path, async () => {
        assert.doesNotMatch(path, /^\/(profile|agent|admin|auth|book-appointment|register|login|forgot-password)\b/);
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
        if (lang !== 'en' || translated.includes(path)) {
            for (const alt of ['en-IN', 'bn-IN', 'hi-IN', 'x-default']) {
                const base = path.replace(/^\/(bn|hi)(?=\/|$)/, '');
                const prefix = ['en-IN', 'x-default'].includes(alt) ? '' : '/' + alt.slice(0, 2);
                const href = attr(tag(html, 'link', 'hreflang', alt), 'href');
                assert.equal(new URL(href).href, canonicalHost + (prefix + (base === '/' ? '' : base) || '/'), 'Wrong ' + alt);
            }
        }
        const structured = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
            .map(m => JSON.parse(m[1]));
        if (path === '/') {
            assert.ok(structured.some(data => data['@type'] === 'LocalBusiness'), 'Missing LocalBusiness schema');
            assert.ok(structured.some(data => data['@type'] === 'WebSite'), 'Missing WebSite schema');
            for (const section of ['universities', 'courses', 'exams']) {
                assert.ok(html.includes('href="/' + section + '/'), 'Missing ' + section + ' links');
            }
        }
        if (/^\/(?:(?:bn|hi)\/)?(about|contact|admission-counselling-kolkata|guides)(\/|$)/.test(path)) {
            assert.ok(structured.some(data => data['@type'] === 'LocalBusiness'), 'Missing LocalBusiness schema');
        }
        if (/\/guides\/[^/]+$/.test(path)) {
            const article = structured.find(data => data['@type'] === 'Article');
            assert.ok(article?.dateModified, 'Missing Article schema');
            const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
            const dates = [article.datePublished, article.dateModified].filter(Boolean);
            assert.ok(dates.every(date => /^\d{4}-\d{2}-\d{2}$/.test(date) && date <= today), 'Invalid or future article date');
            assert.deepEqual(dates, dates.toSorted(), 'Published after it was modified');
            if (origin === canonicalHost) assert.ok(article.datePublished, 'Set `published` in app/search/guides.js');
            assert.equal(article.inLanguage?.slice(0, 2), lang, 'Wrong article language');
            assert.ok(html.includes('id="sources"'), 'Missing source list');
        }
        if (/^\/(universities|top-universities|exams|courses)(\?|$)/.test(path)) {
            assert.doesNotMatch(html, /<div hidden="" id="S:/, 'List is hidden until JavaScript runs');
        }
        if (/^\/universities\//.test(path)) {
            assert.ok(structured.some(data => data['@type'] === 'CollegeOrUniversity'), 'Missing CollegeOrUniversity schema');
        }
        if (/^\/courses\//.test(path)) {
            assert.ok(structured.some(data => data['@type'] === 'CollectionPage'), 'Missing CollectionPage schema');
        }
        if (/^\/exams\//.test(path)) {
            assert.ok(structured.some(row => row['@type'] === 'WebPage' && row.url === canonical));
            assert.ok(!structured.some(row => row['@type'] === 'Event'), 'Unverified event listing');
            assert.ok(html.includes('id="exam-panel-syllabus"'), 'Exam Syllabus panel missing from SSR HTML');
            assert.ok(html.includes('id="exam-panel-exam-pattern"'), 'Exam Pattern panel missing from SSR HTML');
        }
        if (/^\/universities\//.test(path)) {
            assert.ok(html.includes('id="uni-panel-courses"'), 'Courses panel missing from SSR HTML');
        }
        if (/^\/(universities|exams|courses)\//.test(path)) {
            assert.ok(structured.some(data => data['@type'] === 'BreadcrumbList'), 'Missing breadcrumbs');
            const card = '/social' + path;
            assert.equal(attr(tag(html, 'meta', 'property', 'og:image'), 'content'), canonicalHost + card);
            assert.equal(attr(tag(html, 'meta', 'name', 'twitter:image'), 'content'), canonicalHost + card);
            const image = await fetch(origin + card, { signal: AbortSignal.timeout(20000) });
            assert.equal(image.status, 200);
            assert.match(image.headers.get('content-type') || '', /^image\/png/i);
            const png = Buffer.from(await image.arrayBuffer());
            assert.equal(png.readUInt32BE(16), 1200);
            assert.equal(png.readUInt32BE(20), 630);
        }
    });
}
for (const path of ['/login', '/register', '/forgot-password', '/auth/callback', '/admin', '/profile', '/agent', '/book-appointment', '/universities?search=example']) {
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
            assert.equal((await fetchPath('/social' + path)).status, 404);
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
