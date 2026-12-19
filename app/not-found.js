import Link from 'next/link';
import Header from './components/Header';
import Footer from './components/Footer';

export default function NotFound() {
    return <>
        <Header />
        <main className="container mx-auto min-h-screen px-6 py-36 text-center">
            <h1 className="font-display text-4xl font-bold">Page not found</h1>
            <p className="my-6 text-text-secondary">Check the address or browse our current listings.</p>
            <Link className="btn-primary btn-md" href="/universities">Find universities</Link>
            <Link className="btn-ghost btn-md ml-3" href="/">Home</Link>
        </main>
        <Footer />
    </>;
}
