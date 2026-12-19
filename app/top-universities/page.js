import View from './View';
import { collection } from '../search/catalogue';
import { pageMeta, noIndex } from '../search/metadata';

export async function generateMetadata() {
    const rows = await collection('universities/top-by-stream');
    return rows?.length ? pageMeta('/top-universities', 'Top universities by stream', 'Browse universities grouped by stream and ordered by their catalogue rating.') : { robots: noIndex };
}

export default async function Page() {
    return <View initial={await collection('universities/top-by-stream')} />;
}
