import { inventory } from './search/inventory';
import { collection, validSlug, PAGE_SIZE } from './search/catalogue';
import { languages, localPath, site, translated } from './search/site';
import { cityKey, cityKeys, cityPageReady } from './search/cities';
import { guidePath, guides, modified } from './search/guides';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
    const [snapshot, partners] = await Promise.all([inventory(), collection('partners')]);
    if (!snapshot || !partners) throw new Error('Cannot build the sitemap from an incomplete catalogue');
    const { universities, directories, eligible } = snapshot;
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
        .add('/terms');
    for (const guide of guides) {
        const path = guidePath(guide.slug);
        for (const localized of guide.translated ? languages.map(code => localPath(path, code)) : [path]) {
            paths.add(localized);
            lastModifiedMap.set(localized, new Date(modified(guide)));
        }
    }
    for (const path of directories) paths.add(path);
    for (const [section, rows] of Object.entries(eligible)) {
        for (const row of rows) {
            const path = '/' + section + '/' + row.slug;
            paths.add(path);
            recordLastMod(path, row);
        }
    }
    for (let page = 2; page <= Math.ceil(universities.length / PAGE_SIZE); page++) {
        paths.add('/universities?page=' + page);
    }
    const linked = new Set(partners.map(p => cityKey(p.link_city_slug) + '/' + cityKey(p.link_stream_slug)));
    const groups = new Map();
    for (const university of universities) {
        for (const city of cityKeys(university)) {
            for (const stream of university.stream_slugs ?? []) {
                const key = city + '/' + stream;
                groups.set(key, (groups.get(key) ?? 0) + 1);
            }
        }
    }
    for (const [key, count] of groups) {
        if (key.split('/').every(validSlug) && cityPageReady(count, linked.has(key))) paths.add('/colleges/' + key);
    }
    return [...paths].map(path => ({
        url: site + path,
        ...(lastModifiedMap.has(path) ? { lastModified: lastModifiedMap.get(path) } : {}),
    }));
}
