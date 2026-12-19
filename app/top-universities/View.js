"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, GraduationCap, Trophy } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import UniversityCard from '../components/UniversityCard';
import { Reveal } from '../components/ui';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';

function StreamShowcase({ streamData, t, translateLabel }) {
    const railRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const count = streamData.universities?.length || 0;
    const translatedStream = translateLabel('stream', streamData.stream_name);

    const scrollRail = (dir) => {
        const rail = railRef.current;
        if (!rail) return;
        rail.scrollBy({ left: dir * Math.min(rail.clientWidth * 0.8, 360), behavior: 'smooth' });
    };

    const onRailScroll = () => {
        const rail = railRef.current;
        if (!rail) return;
        const max = rail.scrollWidth - rail.clientWidth;
        setProgress(max > 0 ? rail.scrollLeft / max : 0);
    };

    return (
        <section className="relative">
            <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
                <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-600/15 bg-brand-600/[0.07] text-brand-600 dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-300">
                        <Trophy size={19} />
                    </span>
                    <div className="min-w-0">
                        <h2 className="truncate font-display text-xl font-bold text-text md:text-2xl">
                            {t('topUniversities.streamHeading', { stream: translatedStream })}
                        </h2>
                        <p className="text-xs text-text-secondary">
                            {t('topUniversities.streamCount', {
                                count,
                                unit: count === 1 ? t('catalog.campusSingular') : t('catalog.campusPlural'),
                            })}
                        </p>
                    </div>
                </div>
                <Link
                    href={`/universities?stream=${streamData.stream_slug}`}
                    className="btn-ghost btn-sm shrink-0 whitespace-nowrap"
                >
                    {t('topUniversities.exploreMore')} <ChevronRight size={14} />
                </Link>
            </div>

            <div
                ref={railRef}
                onScroll={onRailScroll}
                className="scrollbar-hide -mx-5 mt-6 flex snap-x snap-mandatory gap-4 sm:gap-5 overflow-x-auto px-5 py-2 scroll-pl-5 sm:-mx-6 sm:px-6 sm:scroll-pl-6"
            >
                {(streamData.universities || []).map((uni) => (
                    <div key={uni.id} className="w-[74vw] max-w-[18.5rem] shrink-0 snap-start sm:w-[19.5rem] sm:max-w-none lg:w-[20.5rem]">
                        <UniversityCard university={uni} />
                    </div>
                ))}
                {count === 0 && (
                    <div className="surface flex w-[74vw] max-w-[18.5rem] shrink-0 flex-col items-center justify-center gap-3 p-8 text-center sm:w-[19.5rem] sm:max-w-none lg:w-[20.5rem]">
                        <GraduationCap size={26} className="text-muted" />
                        <p className="text-sm text-text-secondary">{t('topUniversities.refreshingRankings')}</p>
                    </div>
                )}
                <Link
                    href={`/universities?stream=${streamData.stream_slug}`}
                    className="group surface flex w-[74vw] max-w-[18.5rem] shrink-0 snap-start flex-col justify-between p-5 transition-colors duration-200 hover:border-brand-600/40 dark:hover:border-brand-400/50 sm:w-[16rem] sm:max-w-none"
                >
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-brand-600/15 bg-brand-600/[0.07] text-brand-600 dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-300">
                        <ArrowUpRight size={18} />
                    </span>
                    <div className="mt-6">
                        <p className="font-display text-base font-bold text-text transition-colors group-hover:text-brand-600 dark:group-hover:text-brand-300">
                            {t('topUniversities.seeEveryCampus', { stream: translatedStream })}
                        </p>
                        <p className="mt-1 text-xs text-text-secondary">{t('topUniversities.fullCatalogueNote')}</p>
                    </div>
                </Link>
            </div>

            <div className="mt-3 flex items-center gap-4">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink-600">
                    <div
                        className="h-full rounded-full bg-[#0B417A] dark:bg-brand-400 transition-[width] duration-300"
                        style={{ width: `${Math.max(progress * 100, 8)}%` }}
                    />
                </div>
                <div className="flex shrink-0 items-center gap-2">
                    <button
                        type="button"
                        onClick={() => scrollRail(-1)}
                        aria-label={`Scroll ${streamData.stream_name} left`}
                        className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text shadow-xs"
                    >
                        <ArrowLeft size={16} />
                    </button>
                    <button
                        type="button"
                        onClick={() => scrollRail(1)}
                        aria-label={`Scroll ${streamData.stream_name} right`}
                        className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text shadow-xs"
                    >
                        <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </section>
    );
}

export default function TopUniversitiesPage({ initial }) {
    const { t, translateLabel } = useLanguage();
    const [topUniversities, setTopUniversities] = useState(initial ?? []);
    const [loading, setLoading] = useState(!initial);

    useEffect(() => {
        if (initial) return;
        let alive = true;
        api.get('/universities/top-by-stream')
            .then((res) => alive && setTopUniversities(res.data))
            .catch(() => {})
            .finally(() => alive && setLoading(false));
        return () => { alive = false; };
    }, [initial]);

    return (
        <>
            <Header />
            <main id="main-content" className="relative min-h-screen overflow-hidden bg-background pt-24">
                <div className="container relative mx-auto px-5 py-14 sm:px-6 md:py-20">
                    <Reveal>
                        <span className="eyebrow">{t('topUniversities.eyebrow')}</span>
                        <h1 className="mt-4 max-w-3xl text-display-md font-bold text-text">
                            {t('topUniversities.titleStart')}{' '}
                            <span className="font-editorial italic font-normal text-gradient">{t('topUniversities.titleHighlight')}</span>
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-text-secondary md:text-base">
                            {t('topUniversities.subtitle')}
                        </p>
                    </Reveal>

                    <div className="mt-14 space-y-16">
                        {loading ? (
                            [0, 1].map((i) => (
                                <div key={i}>
                                    <div className="h-8 w-64 animate-pulse rounded-lg bg-ink-700" />
                                    <div className="mt-6 flex gap-4 sm:gap-5 overflow-hidden py-2">
                                        {[0, 1, 2, 3].map((j) => (
                                            <div key={j} className="surface h-[19.5rem] w-[74vw] max-w-[18.5rem] shrink-0 animate-pulse p-4 sm:w-[19.5rem] sm:max-w-none lg:w-[20.5rem]">
                                                <div className="h-32 w-full rounded-lg bg-ink-700" />
                                                <div className="mt-4 h-4 w-2/3 rounded bg-ink-700" />
                                                <div className="mt-2 h-3 w-1/2 rounded bg-ink-700/70" />
                                                <div className="mt-6 flex gap-2">
                                                    <div className="h-8 flex-1 rounded-lg bg-ink-700/70" />
                                                    <div className="h-8 flex-1 rounded-lg bg-ink-700/70" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))
                        ) : topUniversities.length > 0 ? (
                            topUniversities.map((streamData) => (
                                <StreamShowcase key={streamData.stream_id} streamData={streamData} t={t} translateLabel={translateLabel} />
                            ))
                        ) : (
                            <div className="surface flex flex-col items-center gap-4 p-14 text-center">
                                <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-brand-600/15 bg-brand-600/[0.07] text-brand-600 dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-300">
                                    <Trophy size={24} />
                                </span>
                                <p className="font-display text-lg font-bold text-text">{t('topUniversities.compiledTitle')}</p>
                                <p className="max-w-md text-sm text-text-secondary">
                                    {t('topUniversities.compiledSubtitle')}
                                </p>
                                <Link href="/universities" className="btn-primary btn-md">{t('topUniversities.browseBtn')}</Link>
                            </div>
                        )}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}