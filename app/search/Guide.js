import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { guideFor, guidePath, modified, relatedGuides } from './guides';
import { Article, Breadcrumbs, Organization } from './StructuredData';
import { brand, localPath } from './site';

const LABELS = {
    en: { guides: 'Guides', by: 'By', published: 'Published', updated: 'Facts last checked', onPage: 'On this page', sources: 'Sources', more: 'More guides', book: 'Book a session', explore: 'Explore universities',
        note: 'We last checked the facts on this page on the date at the top. Dates, fees and rules change, so read the current official notice before you pay or submit a choice.' },
    bn: { guides: 'গাইড', by: 'লেখা:', published: 'প্রকাশিত', updated: 'তথ্য শেষবার যাচাই', onPage: 'এই পৃষ্ঠায় যা আছে', sources: 'তথ্যসূত্র', more: 'আরও গাইড (ইংরেজিতে)', book: 'সেশন বুক করুন', explore: 'বিশ্ববিদ্যালয় দেখুন',
        note: 'পৃষ্ঠার শুরুতে দেওয়া তারিখে আমরা এই তথ্যগুলি শেষবার মিলিয়ে দেখেছি। তারিখ, ফি ও নিয়ম বদলায়। তাই টাকা দেওয়া বা চয়েস জমা দেওয়ার আগে বর্তমান সরকারি বিজ্ঞপ্তি পড়ুন।' },
    hi: { guides: 'गाइड', by: 'लेखक:', published: 'प्रकाशित', updated: 'तथ्यों की पिछली जांच', onPage: 'इस पृष्ठ पर', sources: 'स्रोत', more: 'और गाइड (अंग्रेज़ी में)', book: 'सेशन बुक करें', explore: 'विश्वविद्यालय देखें',
        note: 'हमने पृष्ठ के ऊपर दी गई तारीख को ये तथ्य आखिरी बार जांचे। तिथियां, फीस और नियम बदलते हैं। इसलिए भुगतान करने या विकल्प जमा करने से पहले वर्तमान आधिकारिक सूचना पढ़ें।' },
};

export function Table({ caption, head, rows }) {
    return (
        <div className="mt-4 overflow-x-auto rounded-xl border border-ink-600" tabIndex={0} role="region" aria-label={caption}>
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <caption className="border-b border-ink-600 p-3 text-left font-semibold text-text">{caption}</caption>
                <thead>
                    <tr className="bg-ink-700/70">{head.map(cell => <th key={cell} scope="col" className="p-3 align-bottom font-semibold text-text">{cell}</th>)}</tr>
                </thead>
                <tbody>
                    {rows.map(([first, ...cells]) => (
                        <tr key={first} className="border-t border-ink-600">
                            <th scope="row" className="p-3 align-top font-medium text-text">{first}</th>
                            {cells.map((cell, i) => <td key={i} className="p-3 align-top text-text-secondary">{cell}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export function List({ items, ordered = false }) {
    const Tag = ordered ? 'ol' : 'ul';
    return <Tag className={(ordered ? 'list-decimal' : 'list-disc') + ' mt-3 space-y-2 pl-5'}>{items.map((item, i) => <li key={i}>{item}</li>)}</Tag>;
}

const Day = ({ value, lang }) => (
    <time dateTime={value}>{new Intl.DateTimeFormat(lang + '-IN', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(value))}</time>
);

// `path` is the English path. `questions` holds [heading, text or content] pairs.
export default function Guide({ path, title, description, intro, questions, sources = [], lang = 'en', children }) {
    const guide = guideFor(path);
    const labels = LABELS[lang];
    const url = localPath(path, lang);
    const others = guide ? relatedGuides(guide.streams).filter(g => g !== guide).slice(0, 4) : [];
    return <>
        <Header />
        <Organization />
        <Breadcrumbs items={[...(guide ? [[labels.guides, localPath('/guides', lang)]] : []), [title, url]]} />
        {guide && <Article path={url} title={title} description={description ?? intro} published={guide.published} modified={modified(guide)} lang={lang} />}
        <main id="main-content" className="mx-auto max-w-4xl px-5 pb-20 pt-36 sm:px-6">
            {guide && <nav aria-label="Breadcrumb" className="mb-4 text-sm text-text-secondary">
                <Link href={localPath('/guides', lang)} className="underline underline-offset-2">{labels.guides}</Link>
            </nav>}
            <h1 className="font-display text-display-md font-bold text-text">{title}</h1>
            {guide && <p className="mt-3 text-sm text-text-secondary">
                {labels.by} <Link href={localPath('/about', lang)} className="underline underline-offset-2">{brand}</Link>
                {guide.published && <>{' · '}{labels.published} <Day value={guide.published} lang={lang} /></>}
                {' · '}{labels.updated} <Day value={guide.updated} lang={lang} />
            </p>}
            <p className="mb-8 mt-5 text-lg leading-relaxed text-text-secondary">{intro}</p>
            {guide && <nav aria-labelledby="on-this-page" className="mb-8 text-sm">
                <h2 id="on-this-page" className="font-semibold text-text">{labels.onPage}</h2>
                <ul className="mt-2 space-y-1.5">
                    {questions.map(([question], i) => <li key={question}><a href={'#section-' + (i + 1)} className="text-brand-600 underline-offset-2 hover:underline dark:text-brand-300">{question}</a></li>)}
                </ul>
            </nav>}
            {questions.map(([question, answer], i) => (
                <section key={question} id={'section-' + (i + 1)} className="surface mb-5 scroll-mt-28 p-6 sm:p-8">
                    <h2 className="font-display text-xl font-bold text-text">{question}</h2>
                    <div className="mt-3 space-y-3 leading-relaxed text-text-secondary [&_a]:underline [&_a]:underline-offset-2 [&_h3]:pt-2 [&_h3]:font-bold [&_h3]:text-text">
                        {typeof answer === 'string' ? <p>{answer}</p> : answer}
                    </div>
                </section>
            ))}
            {children && <div className="my-8 space-y-4 text-text-secondary [&_a]:underline">{children}</div>}
            {sources.length > 0 && <section aria-labelledby="sources" className="my-8 text-sm text-text-secondary">
                <h2 id="sources" className="font-display text-lg font-bold text-text">{labels.sources}</h2>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                    {sources.map(([label, href]) => <li key={href}><a href={href} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2">{label}</a></li>)}
                </ul>
                <p className="mt-3">{labels.note}</p>
            </section>}
            {others.length > 0 && <section aria-labelledby="more-guides" className="my-8">
                <h2 id="more-guides" className="font-display text-lg font-bold text-text">{labels.more}</h2>
                <ul className="mt-2 space-y-2 text-sm text-text-secondary">
                    {others.map(g => <li key={g.slug}><Link href={guidePath(g.slug)} className="font-semibold text-brand-600 underline-offset-2 hover:underline dark:text-brand-300">{g.title}</Link>. {g.note}</li>)}
                </ul>
            </section>}
            <div className="flex flex-wrap gap-4">
                <Link href="/book-appointment" className="btn-primary btn-md">{labels.book}</Link>
                <Link href="/universities" className="btn-ghost btn-md">{labels.explore}</Link>
            </div>
        </main>
        <Footer />
    </>;
}
