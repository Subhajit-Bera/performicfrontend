import { translatedMeta } from '../search/metadata';
import { Organization } from '../search/StructuredData';
import View from './View';

export const metadata = translatedMeta('/contact');
export default function Page() {
    return <>
        <Organization />
        <View />
    </>;
}
