import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Breadcrumbs, Organization } from './StructuredData';

export default function Guide({ path, title, intro, questions, children }) {
    return <>
        <Header />
        <Organization />
        <Breadcrumbs items={[[title, path]]} />
        <main id="main-content" className="mx-auto max-w-4xl px-5 pb-20 pt-36 sm:px-6">
            <h1 className="font-display text-display-md font-bold text-text">{title}</h1>
            <p className="mb-10 mt-5 text-lg leading-relaxed text-text-secondary">{intro}</p>
            {questions.map(([question, answer]) => (
                <section key={question} className="surface mb-5 p-6 sm:p-8">
                    <h2 className="font-display text-xl font-bold text-text">{question}</h2>
                    <p className="mt-3 leading-relaxed text-text-secondary">{answer}</p>
                </section>
            ))}
            <div className="my-8 space-y-4 text-text-secondary [&_a]:underline">{children}</div>
            <div className="flex flex-wrap gap-4">
                <Link href="/book-appointment" className="btn-primary btn-md">Book a session</Link>
                <Link href="/universities" className="btn-ghost btn-md">Explore universities</Link>
            </div>
        </main>
        <Footer />
    </>;
}
