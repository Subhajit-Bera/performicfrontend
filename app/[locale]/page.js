import { notFound } from 'next/navigation';
import Home from '../page';
import { translatedMeta } from '../search/metadata';

export async function generateMetadata({ params }) {
    const { locale } = await params;
    if (!['bn', 'hi'].includes(locale)) notFound();
    return translatedMeta('/', locale);
}

export default async function Page({ params }) {
    if (!['bn', 'hi'].includes((await params).locale)) notFound();
    return <Home />;
}
