import { notFound } from 'next/navigation';
import { card, collection, required, universityPage } from '../search/catalogue';
import { pageMeta, noIndex } from '../search/metadata';
import { Breadcrumbs } from '../search/StructuredData';
import View from './View';

function options(query) {
    const page = Number(query.page || 1);
    if (!Number.isSafeInteger(page) || page < 1 || page > 100000) notFound();
    const params = { page: String(page) };
    const text = value => typeof value === 'string' ? value.trim().slice(0, 120) : '';
    const search = text(query.search || query.city);
    if (search) params.search = search;
    if (query.filter === 'top') params.filter = 'top';
    for (const key of ['stream', 'state']) {
        const value = text(query[key]);
        if (value && value !== 'all') params[key] = value;
    }
    return params;
}

export async function generateMetadata({ searchParams }) {
    const params = options(await searchParams);
    if (Object.keys(params).length > 1 || !required(await universityPage(params)).data.length) {
        return { title: 'University search results', robots: noIndex };
    }
    const first = params.page === '1';
    return pageMeta('/universities' + (first ? '' : '?page=' + params.page),
        'Universities in India' + (first ? '' : ' – Page ' + params.page),
        'Find universities by name, city, state or stream. Compare courses, fees and admission options.' +
        (first ? '' : ' Page ' + params.page + ' of the university directory.'));
}

export default async function Page({ searchParams }) {
    const params = options(await searchParams);
    const [initial, streams] = await Promise.all([universityPage(params), collection('streams')]);
    required(initial);
    if (Number(params.page) > Math.max(1, initial.meta.totalPages)) notFound();
    return <>
        <Breadcrumbs items={[['Universities', '/universities']]} />
        <View key={JSON.stringify(params)} page={Number(params.page)} initialStreams={streams}
            initial={{ data: initial.data.map(card), meta: initial.meta }} />
    </>;
}
