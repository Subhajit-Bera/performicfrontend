"use client";
import Link from 'next/link';

export default function ErrorPage({ reset }) {
    return <main className="container mx-auto min-h-screen px-6 py-32 text-center">
        <h1 className="text-3xl font-bold">This page is temporarily unavailable</h1>
        <p className="my-5 text-text-secondary">Please try again or contact us for help.</p>
        <button className="btn-primary btn-md" onClick={reset}>Try again</button>
        <Link href="/contact" className="btn-ghost btn-md ml-3">Contact us</Link>
    </main>;
}
