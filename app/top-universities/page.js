import View from './View';
import { collection, required } from '../search/catalogue';
import { pageMeta, noIndex } from '../search/metadata';
import { Breadcrumbs } from '../search/StructuredData';

const load = async () => required(await collection('universities/top-by-stream'));

export async function generateMetadata() {
    const rows = await load();
    const meta = pageMeta('/top-universities', 'Compare rated universities by stream', 'Browse universities grouped by stream and ordered by their catalogue rating. Compare courses, listed fees and locations.');
    if (!rows.length) meta.robots = noIndex;
    return meta;
}

export default async function Page() {
    return <>
        <Breadcrumbs items={[['Universities', '/universities'], ['Top universities', '/top-universities']]} />
        <View initial={await load()} />
    </>;
}
