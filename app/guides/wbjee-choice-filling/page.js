import { translatedMeta } from '../../search/metadata';
import WbjeeGuide from './View';

export const metadata = translatedMeta('/guides/wbjee-choice-filling');

export default function Page() {
    return <WbjeeGuide description={metadata.description} />;
}
