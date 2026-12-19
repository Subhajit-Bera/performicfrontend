import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { collection, validSlug } from './catalogue';
import { pageMeta, noIndex } from './metadata';
import { Breadcrumbs } from './StructuredData';
import { sections } from './site';

const copy = {
    exams: ['Entrance exams in India', 'Explore entrance exams, application details, important dates and syllabus information. Confirm deadlines with the exam authority.'],
    courses: ['University courses in India', 'Choose a degree or specialisation to explore the programme and find universities that offer it.'],
};

export async function directoryMeta(section) {
    const meta = pageMeta('/' + section, ...copy[section]);
    if (!(await collection(section))?.length) meta.robots = noIndex;
    return meta;
}

export default async function Directory({ section }) {
    const list = await collection(section);
    if (!list) throw new Error('Catalogue temporarily unavailable');
    const [title, intro] = copy[section];
    return <>
        <Header />
        <Breadcrumbs items={[[sections[section], '/' + section]]} />
        <main id="main-content" className="container mx-auto min-h-screen px-5 pb-20 pt-36 sm:px-6">
            <h1 className="text-display-md font-bold text-text">{title}</h1>
            <p className="mt-4 max-w-2xl text-text-secondary">{intro}</p>
            <div className="my-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {list.filter(item => validSlug(item.slug)).map(item => (
                    <Link key={item.id} href={'/' + section + '/' + item.slug}
                        className="surface surface-hover p-6">
                        <h2 className="font-display text-xl font-bold text-text">{item.name}</h2>
                        <p className="mt-3 text-sm text-text-secondary">{item.description || item.exam_level}</p>
                    </Link>
                ))}
                {!list.length && <p>Listings are being updated. Please check back soon.</p>}
            </div>
            <div className="flex flex-wrap gap-4">
                <Link href="/universities" className="btn-primary btn-md">Compare universities</Link>
                {section === 'exams' && <Link href="/guides/wbjee-choice-filling" className="btn-ghost btn-md">WBJEE choice filling guide</Link>}
                <Link href="/admission-counselling-kolkata" className="btn-ghost btn-md">How counselling works</Link>
            </div>
        </main>
        <Footer />
    </>;
}
