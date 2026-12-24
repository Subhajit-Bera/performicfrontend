'use client';

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';

// Groups are prepared on the server so every link is present in the first HTML.
export default function RelatedLinks({ groups }) {
    const { t } = useLanguage();
    const shown = groups.filter(group => group.links.length);
    if (!shown.length) return null;
    return (
        <section aria-labelledby="related-heading" className="surface mt-10 p-6 sm:p-8">
            <h2 id="related-heading" className="font-display text-2xl font-bold text-text">{t('related.title')}</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {shown.map(group => (
                    <div key={group.key}>
                        <h3 className="font-display text-base font-bold text-text">{t('related.' + group.key)}</h3>
                        <ul className="mt-2 space-y-1.5 text-sm">
                            {group.links.map(([label, href]) => (
                                <li key={href}><Link href={href} className="text-brand-600 underline-offset-2 hover:underline dark:text-brand-300">{label}</Link></li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}
