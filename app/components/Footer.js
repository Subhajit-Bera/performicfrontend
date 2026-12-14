"use client";
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, MapPin, Mail, Facebook, Linkedin, Twitter, Instagram, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SOCIALS = [
    { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
    { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
    { icon: Twitter, label: 'X / Twitter', href: 'https://twitter.com' },
];

export default function Footer() {
    const { t } = useLanguage();

    const COLUMNS = [
        {
            title: t('footer.colCompany'),
            links: [
                { href: '/about', label: t('footer.aboutUs') },
                { href: '/universities', label: t('footer.universities') },
                { href: '/top-universities', label: t('footer.topUniversities') },
                { href: '/contact', label: t('footer.contactUs') },
            ],
        },
        {
            title: t('footer.colStudents'),
            links: [
                { href: '/book-appointment', label: t('footer.bookCounselling') },
                { href: '/#exams', label: t('footer.entranceExams') },
                { href: '/#careers', label: t('footer.careerOptions') },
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
                        <Link href="/" aria-label="PerFormic home" className="inline-block dark:rounded-xl dark:bg-white/95 dark:px-3 dark:py-2">
                            <Image src="/Logo.png" alt="PerFormic Consultancy Services" width={150} height={48} style={{ height: 40, width: 'auto' }} />
                        </Link>
                        <p className="mt-5 max-w-sm text-sm leading-relaxed text-text-secondary">
                            {t('footer.aboutCopy')}
                        </p>
                        <div className="mt-6 flex gap-2.5">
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
                            <h4 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-text">{col.title}</h4>
                            <ul className="mt-5 space-y-3">
                                {col.links.map((l) => (
                                    <li key={l.href + l.label}>
                                        <Link href={l.href} className="link-quiet text-sm">{l.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    <div className="lg:col-span-2">
                        <h4 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-text">{t('footer.reachUs')}</h4>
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
                    <p className="text-xs text-muted">
                        © {new Date().getFullYear()} {t('footer.rights')}
                    </p>
                    <div className="flex items-center gap-5">
                        <p className="text-xs text-muted">{t('footer.cities')}</p>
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
