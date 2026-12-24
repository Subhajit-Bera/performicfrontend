"use client";
import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
    ArrowRight, CalendarCheck, Search, MapPin,
    Target, Clock3, CheckCircle2, UserRound, Wallet,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Illustration only. These are not real colleges or predictions.
const MATCHES = [
    { name: 'Campus A', course: 'B.Tech · Kolkata', match: 94, bar: 'bg-[#0B417A] dark:bg-brand-400' },
    { name: 'Campus B', course: 'B.Tech · Durgapur', match: 88, bar: 'bg-[#16569C] dark:bg-brand-300' },
    { name: 'Campus C', course: 'B.Tech · Bangalore', match: 81, bar: 'bg-[#3B74B8] dark:bg-slate-400' },
];

function MatchRow({ item }) {
    return (
        <div className="group rounded-lg border border-ink-600 bg-ink-900/60 p-3 transition-colors duration-200 hover:border-brand-600/35">
            <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-text">{item.name}</p>
                    <p className="truncate text-xs text-text-secondary">{item.course}</p>
                </div>
                <span className="shrink-0 font-display text-sm font-bold text-text">{item.match}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-600/80">
                <div
                    className={`h-full rounded-full ${item.bar}`}
                    style={{ width: `${item.match}%` }}
                />
            </div>
        </div>
    );
}

export default function Hero() {
    const router = useRouter();
    const { t } = useLanguage();
    const [query, setQuery] = useState('');
    const sectionRef = useRef(null);
    const panelRef = useRef(null);

    const FACTS = [
        { value: t('hero.factStudentsValue'), label: t('hero.factStudentsLabel') },
        { value: t('hero.factOffersValue'), label: t('hero.factOffersLabel') },
        { value: t('hero.factCampusesValue'), label: t('hero.factCampusesLabel') },
        { value: t('hero.factYearsValue'), label: t('hero.factYearsLabel') },
    ];

    const handleTilt = (e) => {
        const el = panelRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(900px) rotateX(${(py * -6).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
    };
    const resetTilt = () => {
        if (panelRef.current) panelRef.current.style.transform = '';
    };

    const submitSearch = (e) => {
        e.preventDefault();
        const q = query.trim();
        router.push(q ? `/universities?search=${encodeURIComponent(q)}` : '/universities');
    };

    return (
        <section ref={sectionRef} className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
            {/* Architectural background */}
            <div aria-hidden="true" className="absolute inset-0 -z-10">
                <div className="absolute inset-0 grid-lines mask-fade-b opacity-60" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(11,65,122,0.05),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(47,116,208,0.09),transparent_65%)]" />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-fade-down" />
            </div>

            <div className="container mx-auto px-5 sm:px-6">
                <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
                    {/* Copy column */}
                    <div className="min-w-0 lg:col-span-7">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <span className="eyebrow">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                                {t('hero.badgeOpen')}
                            </span>
                            <span className="chip">
                                <MapPin size={13} className="text-brand-600 dark:text-brand-400" /> {t('hero.badgeVerified')}
                            </span>
                        </div>

                        <h1 className="hero-headline mt-6 text-display-xl font-extrabold text-text">
                            {t('hero.headline1')}
                            <br className="hidden sm:block" />{' '}
                            <span className="font-editorial italic font-normal text-gradient">{t('hero.headlineHighlight')}</span>
                        </h1>

                        <p className="hero-description mt-6 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
                            {t('hero.subcopy')}
                        </p>

                        <form
                            onSubmit={submitSearch}
                            className="mt-8 flex max-w-xl items-center gap-2 rounded-xl border border-ink-600 bg-ink-800 p-1.5 shadow-card focus-within:border-brand-600 dark:focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-600/15"
                        >
                            <Search size={18} className="ml-3 shrink-0 text-muted" aria-hidden="true" />
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={t('hero.searchPlaceholder')}
                                aria-label={t('hero.searchAria')}
                                className="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-text placeholder:text-muted focus:outline-none"
                            />
                            <button type="submit" className="btn-primary btn-sm shrink-0">
                                {t('hero.searchBtn')} <ArrowRight size={15} />
                            </button>
                        </form>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <Link href="/universities" className="btn-primary btn-lg group">
                                {t('hero.exploreBtn')}
                                <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
                            </Link>
                            <Link href="/book-appointment" className="btn-ghost btn-lg">
                                <CalendarCheck size={18} className="text-[#C2590F] dark:text-amber-400" />
                                {t('hero.bookFreeBtn')}
                            </Link>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <p className="flex items-center gap-2 text-xs text-text-secondary">
                                <CheckCircle2 size={15} className="text-emerald" />
                                {t('hero.freeCall')}
                            </p>
                            <div className="hidden h-8 w-px bg-ink-600 sm:block" />
                            <p className="flex items-center gap-2 text-xs text-text-secondary">
                                <CheckCircle2 size={15} className="text-emerald" />
                                {t('hero.zeroSpam')}
                            </p>
                        </div>
                    </div>

                    {/* Admission desk panel */}
                    <div className="relative min-w-0 lg:col-span-5">
                        <div className="relative mx-auto max-w-md">
                            <div
                                ref={panelRef}
                                onMouseMove={handleTilt}
                                onMouseLeave={resetTilt}
                                className="surface relative p-5 shadow-lift transition-transform duration-200 ease-out"
                            >
                                <div className="flex items-center justify-between gap-3">
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0B417A] dark:bg-brand-500 text-white">
                                            <Target size={17} />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate font-display text-sm font-bold text-text">{t('hero.deskTitle')}</p>
                                            <p className="truncate text-[11px] text-text-secondary">{t('hero.deskSubtitle')}</p>
                                        </div>
                                    </div>
                                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> {t('hero.live')}
                                    </span>
                                </div>

                                <div className="mt-4 space-y-2.5">
                                    {MATCHES.map((m) => <MatchRow key={m.name} item={m} />)}
                                </div>

                                <div className="mt-4 flex items-center justify-between gap-3 rounded-lg border border-ink-600 bg-ink-700/70 px-3.5 py-3">
                                    <div className="flex min-w-0 items-center gap-2.5">
                                        <Clock3 size={16} className="shrink-0 text-[#C2590F] dark:text-amber-400" />
                                        <div className="min-w-0">
                                            <p className="truncate text-xs font-semibold text-text">{t('hero.nextSlot')}</p>
                                            <p className="truncate text-[11px] text-text-secondary">{t('hero.slotTime')}</p>
                                        </div>
                                    </div>
                                    <Link href="/book-appointment" className="shrink-0 text-xs font-bold text-brand-600 dark:text-brand-300 transition-colors hover:underline">
                                        {t('hero.confirm')}
                                    </Link>
                                </div>
                            </div>

                            {/* Grounded summary callouts */}
                            <div className="pointer-events-none absolute -left-4 -top-7 hidden sm:block">
                                <div className="surface flex items-center gap-2.5 !rounded-lg px-3.5 py-2 shadow-lift">
                                    <Wallet size={16} className="text-emerald" />
                                    <div>
                                        <p className="font-display text-xs font-bold text-text">{t('hero.costTitle')}</p>
                                        <p className="text-[10px] text-text-secondary">{t('hero.costSub')}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="pointer-events-none absolute -bottom-7 -right-4 hidden sm:block">
                                <div className="surface flex items-center gap-2.5 !rounded-lg px-3.5 py-2 shadow-lift">
                                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B417A] dark:bg-brand-500 text-[10px] font-bold text-white">
                                        <UserRound size={14} />
                                    </span>
                                    <div>
                                        <p className="text-xs font-semibold text-text">{t('hero.personTitle')}</p>
                                        <p className="text-[10px] text-text-secondary">{t('hero.personSub')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Service facts */}
                <dl className="surface mt-16 grid grid-cols-2 divide-y divide-ink-600 md:mt-20 md:grid-cols-4 md:divide-y-0 md:divide-x">
                    {FACTS.map((fact) => (
                        <div key={fact.label} className="flex flex-col-reverse items-center justify-end gap-1 px-4 py-6 text-center">
                            <dt className="text-xs text-text-secondary">{fact.label}</dt>
                            <dd className="font-display text-2xl font-extrabold text-text md:text-3xl">{fact.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
