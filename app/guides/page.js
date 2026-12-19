import { translatedMeta } from '../search/metadata';
import GuidesView from './View';

export const metadata = translatedMeta('/guides');

export default function Page() {
    return <GuidesView locale="en" />;
}
