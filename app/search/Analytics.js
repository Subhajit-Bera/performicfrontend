'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '../context/LanguageContext';

const ID = process.env.NEXT_PUBLIC_GA_ID;
const KEY = 'performic_statistics';
const PRIVATE = /^\/(admin|agent|auth|profile|login|register|forgot-password)(\/|$)/;

const readChoice = () => {
    try { return localStorage.getItem(KEY); } catch { return null; }
};

function send(...args) {
    // gtag reads the arguments object itself, so an array would be ignored.
    (function () { window.dataLayer.push(arguments); })(...args);
}

function start() {
    if (window.dataLayer) return;
    window.dataLayer = [];
    send('js', new Date());
    send('config', ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(script);
}

// Nothing loads without a measurement ID and the visitor's permission.
export default function Analytics() {
    const path = usePathname();
    const { t, showLanguageModal, mounted } = useLanguage();
    const [choice, setChoice] = useState('unknown');

    useEffect(() => {
        if (!ID) return undefined;
        const timer = setTimeout(() => setChoice(readChoice()));
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!ID || choice !== 'granted' || PRIVATE.test(path)) return undefined;
        start();
        // Search terms and other query values stay on the site.
        send('event', 'page_view', { page_location: location.origin + path, page_path: path, page_title: document.title });
        const forward = ({ detail }) => send('event', detail.event, { language: detail.language, page_location: location.origin + path });
        window.addEventListener('performic:measurement', forward);
        return () => window.removeEventListener('performic:measurement', forward);
    }, [choice, path]);

    if (!ID || choice !== null || !mounted || showLanguageModal || PRIVATE.test(path)) return null;
    const answer = value => {
        try { localStorage.setItem(KEY, value); } catch { /* The choice lasts for this visit only. */ }
        setChoice(value);
    };
    return (
        <section aria-label={t('consent.label')} className="surface fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl p-4 shadow-lift">
            <p className="text-sm text-text-secondary">{t('consent.body')}</p>
            <div className="mt-3 flex gap-3">
                <button type="button" className="btn-ghost btn-sm" onClick={() => answer('denied')}>{t('consent.decline')}</button>
                <button type="button" className="btn-ghost btn-sm" onClick={() => answer('granted')}>{t('consent.accept')}</button>
            </div>
        </section>
    );
}

export function ConsentReset({ label }) {
    if (!ID) return null;
    const reset = () => {
        try { localStorage.removeItem(KEY); } catch { /* No saved choice to remove. */ }
        // A reload stops a script that already started.
        location.reload();
    };
    return <button type="button" className="btn-ghost btn-sm" onClick={reset}>{label}</button>;
}
