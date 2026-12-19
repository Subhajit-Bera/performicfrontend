import { translatedMeta } from '../search/metadata';
import CounsellingView from './View';

export const metadata = translatedMeta('/admission-counselling-kolkata');

export default function Page() {
    return <CounsellingView locale="en" />;
}
