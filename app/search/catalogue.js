import 'server-only';
import { cache } from 'react';
import { notFound } from 'next/navigation';

// Only anonymous, public catalogue responses belong in this cache.
const origin = (process.env.CATALOGUE_API_URL || process.env.NEXT_PUBLIC_API_URL ||
    'http://localhost:3001/api').replace(/\/+$/, '');

export const validSlug = value => typeof value === 'string' &&
    /^[a-z0-9][a-z0-9_-]{0,254}$/i.test(value);

// Lets the API tell this server apart from visitors, whose requests are rate limited.
// The API accepts the secret only from its own machine, so it is never sent to another one.
const local = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|\/|$)/i.test(origin);
const headers = local && process.env.INTERNAL_SSR_SECRET
    ? { 'X-Internal-SSR-Secret': process.env.INTERNAL_SSR_SECRET }
    : undefined;

export const catalogue = cache(async (path) => {
    try {
        const response = await fetch(origin + '/' + path, {
            headers,
            next: { revalidate: 120 },
            signal: AbortSignal.timeout(10000),
        });
        if (response.status === 404 && response.headers.get('content-type')?.includes('application/json')) {
            return { missing: true };
        }
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const data = await response.json();
        if (!data || typeof data !== 'object') throw new Error('Unexpected response');
        return { data };
    } catch (error) {
        console.warn('Public catalogue unavailable', path.split('?')[0], error.name);
        return { unavailable: true };
    }
});

// An outage must produce an error status. A 200 page with noindex would ask
// search engines to drop a page that still exists.
export function required(value) {
    if (!value) throw new Error('Public catalogue temporarily unavailable');
    return value;
}

export async function record(section, slug) {
    if (!validSlug(slug)) notFound();
    const result = await catalogue(section + '/' + slug);
    if (result.missing) notFound();
    const item = section === 'courses' ? result.data?.course : result.data;
    return required(item?.name && item.slug === slug && result.data);
}

export async function collection(path) {
    const { data } = await catalogue(path);
    return Array.isArray(data) ? data : null;
}

export const PAGE_SIZE = 9;

export async function universityPage(params, limit = PAGE_SIZE) {
    const query = new URLSearchParams({ paginated: 'true', limit: String(limit), ...params });
    const { data } = await catalogue('universities?' + query);
    return Array.isArray(data?.data) && Number.isInteger(data.meta?.totalPages) ? data : null;
}

export async function allUniversities(filters = {}) {
    const rows = [];
    for (let page = 1; ; page++) {
        const result = await universityPage({ ...filters, page: String(page) }, 100);
        if (!result || result.meta.page !== page) return null;
        rows.push(...result.data);
        if (page >= result.meta.totalPages) return rows;
    }
}

// Drop galleries and long descriptions, retaining course fields used by Apply.
export function card({ id, name, slug, image_url, location, city_slug, rating, streams,
    stream_slugs, admission_open, admission_year, is_top_university, courses_and_fees, offerings }) {
    return { id, name, slug, image_url, location, city_slug, rating, streams,
        stream_slugs, admission_open, admission_year, is_top_university, courses_and_fees, offerings };
}
