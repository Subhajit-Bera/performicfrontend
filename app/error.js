"use client";
import { startTransition, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const RETRY_KEY = 'performic_retry';

export default function ErrorPage({ reset }) {
    const router = useRouter();

    const retry = () => startTransition(() => {
        router.refresh();
        reset();
    });

    // A sleeping or restarting API usually answers within a minute, so try once by itself.
    useEffect(() => {
        try {
            if (Date.now() - Number(sessionStorage.getItem(RETRY_KEY) || 0) < 60000) return undefined;
            sessionStorage.setItem(RETRY_KEY, String(Date.now()));
        } catch {
            return undefined;
        }
        const timer = setTimeout(() => startTransition(() => {
            router.refresh();
            reset();
        }), 5000);
        return () => clearTimeout(timer);
    }, [reset, router]);

    return <main className="container mx-auto min-h-screen px-6 py-32 text-center">
        <h1 className="text-3xl font-bold">This page is taking longer than usual</h1>
        <p className="my-5 text-text-secondary">Please try again in a moment, or call our Kolkata office on <a className="underline" href="tel:+918207283226">+91 82072 83226</a>.</p>
        <button className="btn-primary btn-md" onClick={retry}>Try again</button>
        <Link href="/contact" className="btn-ghost btn-md ml-3">Contact us</Link>
    </main>;
}
