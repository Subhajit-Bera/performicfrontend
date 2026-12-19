import { translatedMeta } from '../search/metadata';
import { Organization } from '../search/StructuredData';
import View from './View';

export const metadata = translatedMeta('/about');
export default function Page() {
    return <>
        <Organization />
        <View />
    </>;
}
