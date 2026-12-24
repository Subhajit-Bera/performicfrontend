import { notFound } from 'next/navigation';
import WbjeeGuide from '../../../guides/wbjee-choice-filling/View';
import { translatedMeta } from '../../../search/metadata';

const path = '/guides/wbjee-choice-filling';

async function check(params) {
    const { locale, slug } = await params;
    if (!['bn', 'hi'].includes(locale) || '/guides/' + slug !== path) notFound();
    return locale;
}

export async function generateMetadata({ params }) {
    return translatedMeta(path, await check(params));
}

export default async function Page({ params }) {
    const locale = await check(params);
    return <WbjeeGuide locale={locale} description={translatedMeta(path, locale).description} />;
}
