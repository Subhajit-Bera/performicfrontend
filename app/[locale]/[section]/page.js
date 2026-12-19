import { notFound } from 'next/navigation';
import About from '../../about/View';
import Contact from '../../contact/View';
import CounsellingView from '../../admission-counselling-kolkata/View';
import GuidesView from '../../guides/View';
import { Organization } from '../../search/StructuredData';
import { translatedMeta } from '../../search/metadata';

const SECTIONS = ['about', 'contact', 'admission-counselling-kolkata', 'guides'];

function check({ locale, section }) {
    if (!['bn', 'hi'].includes(locale) || !SECTIONS.includes(section)) notFound();
}

export async function generateMetadata({ params }) {
    const values = await params;
    check(values);
    return translatedMeta('/' + values.section, values.locale);
}

export default async function Page({ params }) {
    const values = await params;
    check(values);
    if (values.section === 'admission-counselling-kolkata') return <CounsellingView locale={values.locale} />;
    if (values.section === 'guides') return <GuidesView locale={values.locale} />;
    return <>
        <Organization />
        {values.section === 'about' ? <About /> : <Contact />}
    </>;
}
