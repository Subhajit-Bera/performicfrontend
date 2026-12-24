import { catalogue, allUniversities, collection, validSlug } from './catalogue';
import { indexable } from './review';

// A directory can be browsable even when its detail pages are held for review.
export async function inventory() {
    const [universities, courses, exams, top] = await Promise.all([
        allUniversities(), collection('courses'), collection('exams'), collection('universities/top-by-stream'),
    ]);
    if (!universities || !courses || !exams || !top) return null;

    // Older API versions omit the placeholder flag on exam summaries.
    const pending = exams.filter(row => validSlug(row.slug) && typeof row.has_placeholder !== 'boolean');
    const details = new Map();
    for (let i = 0; i < pending.length; i += 5) {
        const batch = await Promise.all(pending.slice(i, i + 5).map(row => catalogue('exams/' + row.slug)));
        for (const [j, { data }] of batch.entries()) {
            if (data?.slug !== pending[i + j].slug) return null;
            details.set(data.slug, data);
        }
    }
    const directories = new Set();
    const eligible = {};
    for (const [section, rows] of Object.entries({ universities, courses, exams })) {
        if (rows.length) directories.add('/' + section);
        eligible[section] = rows.map(row => section === 'exams' ? details.get(row.slug) ?? row : row)
            .filter(row => validSlug(row.slug) && indexable(section, row));
    }
    if (top.length) directories.add('/top-universities');
    return { universities, directories, eligible };
}
