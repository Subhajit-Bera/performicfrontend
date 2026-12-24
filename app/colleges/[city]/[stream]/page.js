import { cache } from 'react';
import { notFound, permanentRedirect } from 'next/navigation';
import { allUniversities, card, collection, required, validSlug } from '../../../search/catalogue';
import { pageMeta, noIndex } from '../../../search/metadata';
import { Breadcrumbs } from '../../../search/StructuredData';
import { cityMatches, cityLabel, cityKey, cityPageReady } from '../../../search/cities';
import RelatedLinks from '../../../search/RelatedLinks';
import { streamLinks } from '../../../search/related';
import View from './View';

const lookup = cache(async (city, stream) => {
    const path = '/colleges/' + cityKey(city) + '/' + cityKey(stream);
    if (!validSlug(cityKey(city)) || !validSlug(cityKey(stream))) notFound();
    if (path !== '/colleges/' + city + '/' + stream) permanentRedirect(path);
    const [universities, partners] = await Promise.all([allUniversities({ stream }), collection('partners')]);
    required(universities);
    const rows = universities.filter(u => cityMatches(u, city)).map(card);
    const linked = partners?.some(p => cityKey(p.link_city_slug) === city && cityKey(p.link_stream_slug) === stream);
    if (!rows.length && partners && !linked) notFound();
    return { path, rows, title: cityLabel(stream) + ' colleges in ' + cityLabel(city), publish: cityPageReady(rows.length, linked) };
});

export async function generateMetadata({ params }) {
    const { city, stream } = await params;
    const { rows, path, title, publish } = await lookup(city, stream);
    return publish ? pageMeta(path, title, 'Compare ' + rows.length + ' ' + title + '. Check courses, listed fees, locations and entrance routes for each campus.')
        : { title, robots: noIndex };
}

export default async function Page({ params }) {
    const { city, stream } = await params;
    const { rows, path, title } = await lookup(city, stream);
    return <>
        <Breadcrumbs items={[['Universities', '/universities'], [title, path]]} />
        <View universities={rows} rawCity={cityLabel(city)} rawStream={cityLabel(stream)}>
            <RelatedLinks groups={await streamLinks(stream)} />
        </View>
    </>;
}
