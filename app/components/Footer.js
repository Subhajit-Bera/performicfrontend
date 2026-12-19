"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin, Mail, Facebook, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

import { usePathname } from 'next/navigation';
import { localPath, profiles, translated } from '../search/site';

const icons = { Facebook, Instagram, Linkedin, Twitter };
const SOCIALS = Object.entries(profiles).filter(([, url]) => url?.startsWith('https://'))
    .map(([label, href]) => ({ icon: icons[label], label, href }));

export default function Footer() {
    const { t, language, setLanguage } = useLanguage();

    const current = usePathname().replace(/^\/(bn|hi)(?=\/|$)/, '') || '/';
    const COLUMNS = [
        {
            title: t('footer.colCompany'),
            links: [
                { href: '/about', label: t('footer.aboutUs') },
                { href: '/universities', label: t('footer.universities') },
                { href: '/top-universities', label: t('footer.topUniversities') },
                { href: '/admission-counselling-kolkata', label: { en: 'How counselling works', bn: 'কাউন্সেলিং পদ্ধতি', hi: 'काउंसलिंग प्रक्रिया' }[language] },
                { href: '/contact', label: t('footer.contactUs') },
            ],
        },
        {
            title: t('footer.colStudents'),
            links: [
                { href: '/book-appointment', label: t('footer.bookCounselling') },
                { href: '/guides', label: { en: 'Admission Guides', bn: 'ভর্তি গাইড', hi: 'प्रवेश गाइड' }[language] },
                { href: '/exams', label: t('footer.entranceExams') },
                { href: '/courses', label: t('footer.careerOptions') },
                { href: '/profile', label: t('footer.myProfile') },
            ],
        },
        {
            title: t('footer.colLegal'),
            links: [
                { href: '/privacy-policy', label: t('footer.privacyPolicy') },
                { href: '/terms', label: t('footer.termsPolicy') },
                { href: '/#faq', label: t('footer.faq') },
            ],
        },
    ];

    return (
        <footer className="relative overflow-hidden border-t border-ink-600 bg-ink-700/60 dark:bg-ink-900">
            <div className="container relative mx-auto px-5 py-16 sm:px-6">
                <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Link href={localPath('/', language)} aria-label="PerFormic home" className="inline-block dark:rounded-xl dark:bg-white/95 dark:px-3 dark:py-2">
                            <Image src="/Logo.png" alt="PerFormic Consultancy Services" width={150} height={48} style={{ height: 40, width: 'auto' }} />
                        </Link>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-text-secondary">
                            {t('footer.aboutCopy')}
                        </p>
                        {translated.includes(current) && (
                            <nav aria-label={t("nav.selectLanguage")} className="mt-4 flex flex-wrap gap-4 text-sm text-text-secondary">
                                {[["en", "English"], ["bn", "বাংলা"], ["hi", "हिन्दी"]].map(([code, label]) => (
                                    <Link key={code} href={localPath(current, code)} hrefLang={code} lang={code}
                                        onClick={(e) => { if (!e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); setLanguage(code); } }} className="link-quiet">{label}</Link>
                                ))}
                            </nav>
                        )}
                        <div className="mt-6 flex flex-wrap gap-2.5">
                            {SOCIALS.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    aria-label={s.label}
                                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink-600 bg-ink-800 text-text-secondary shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-600/40 hover:text-brand-600 dark:hover:text-brand-300"
                                >
                                    <s.icon size={17} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {COLUMNS.map((col) => (
                        <nav key={col.title} className="lg:col-span-2" aria-label={col.title}>
                            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-text">{col.title}</h2>
                            <ul className="mt-5 space-y-3">
                                {col.links.map((l) => (
                                    <li key={l.href + l.label}>
                                        <Link href={localPath(l.href, language)} className="link-quiet text-sm">{l.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    <div className="lg:col-span-2">
                        <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-text">{t('footer.reachUs')}</h2>
                        <ul className="mt-5 space-y-4 text-sm">
                            <li>
                                <a href="tel:+918207283226" className="group flex items-start gap-2.5 text-text-secondary transition-colors hover:text-text">
                                    <Phone size={15} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-300" /> +91 82072 83226
                                </a>
                            </li>
                            <li>
                                <a href="mailto:performic45@gmail.com" className="group flex items-start gap-2.5 break-all text-text-secondary transition-colors hover:text-text">
                                    <Mail size={15} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-300" /> performic45@gmail.com
                                </a>
                            </li>
                            <li className="flex items-start gap-2.5 text-text-secondary">
                                <MapPin size={15} className="mt-0.5 shrink-0 text-brand-600 dark:text-brand-300" />
                                {t('footer.address')}
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-600 pt-6 md:flex-row">
                    <p className="text-xs text-text-secondary">
                        © {new Date().getFullYear()} {t('footer.rights')}
                    </p>
                    <div className="flex items-center gap-5">
                        <p className="text-xs text-text-secondary">{t('footer.cities')}</p>
                        <a
                            href="#main-content"
                            aria-label={t('footer.backToTop')}
                            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-600 bg-ink-800 text-text-secondary shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-600/40 hover:text-brand-600 dark:hover:text-brand-300"
                        >
                            <ArrowUp size={15} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
