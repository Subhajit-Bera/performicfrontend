import { indexable } from './search/review';
import { catalogue, allUniversities, collection, validSlug, PAGE_SIZE } from './search/catalogue';
import { languages, localPath, site, translated } from './search/site';
import { cityKey, cityMatches } from './search/cities';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
    const [universities, courses, exams, partners, top] = await Promise.all([
        allUniversities(), collection('courses'), collection('exams'), collection('partners'),
        collection('universities/top-by-stream'),
    ]);
    if (!universities || !courses || !exams || !partners || !top) {
        throw new Error('Cannot build the sitemap from an incomplete catalogue');
    }
    // Exam summaries omit syllabus and other fields that may still contain draft placeholders.
    const examDetails = new Map();
    for (let i = 0; i < exams.length; i += 5) {
        await Promise.all(exams.slice(i, i + 5).filter(row => validSlug(row.slug)).map(async row => {
            const { data } = await catalogue('exams/' + row.slug);
            if (!data?.slug) throw new Error('Incomplete exam inventory');
            examDetails.set(row.slug, data);
        }));
    }
    const lastModifiedMap = new Map();
    const recordLastMod = (path, row) => {
        const raw = row?.updated_at;
        if (typeof raw === 'string' && Number.isFinite(Date.parse(raw))) {
            lastModifiedMap.set(path, new Date(raw));
        }
    };
    const paths = new Set(translated.flatMap(path => languages.map(code => localPath(path, code))));
    paths
        .add('/privacy-policy')
        .add('/terms')
        .add('/guides/wbjee-choice-filling')
        .add('/guides/neet-counselling')
        .add('/guides/jee-main-josaa-counselling')
        .add('/guides/college-fee-comparison')
        .add('/guides/after-class-12-career-options');
    if (top.length) paths.add('/top-universities');
    for (const [section, rows] of Object.entries({ universities, courses, exams })) {
        if (rows.length) paths.add('/' + section);
        for (const row of rows) {
            const item = section === 'exams' ? examDetails.get(row.slug) : row;
            if (validSlug(row.slug) && indexable(section, item)) {
                const path = '/' + section + '/' + row.slug;
                paths.add(path);
                recordLastMod(path, item);
            }
        }
    }
    for (let page = 2; page <= Math.ceil(universities.length / PAGE_SIZE); page++) {
        paths.add('/universities?page=' + page);
    }
    for (const partner of partners) {
        const city = cityKey(partner.link_city_slug);
        const stream = cityKey(partner.link_stream_slug);
        if (!validSlug(city) || !validSlug(stream)) continue;
        const matches = universities.filter(u => cityMatches(u, city) && u.stream_slugs?.includes(stream));
        if (matches.length >= 2) paths.add('/colleges/' + city + '/' + stream);
    }
    return [...paths].map(path => ({
        url: site + path,
        ...(lastModifiedMap.has(path) ? { lastModified: lastModifiedMap.get(path) } : {}),
    }));
}
