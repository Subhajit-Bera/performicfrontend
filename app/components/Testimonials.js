"use client";
import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { SectionHeading } from './ui';
import { useLanguage } from '../context/LanguageContext';

export default function Testimonials() {
    const { t } = useLanguage();
    const railRef = useRef(null);
    const [progress, setProgress] = useState(0);

    const STORIES = [
        {
            quote: t('testimonials.q1'),
            name: t('testimonials.n1'),
            detail: t('testimonials.d1'),
            initials: 'AR',
            bg: 'bg-[#0B417A]',
        },
        {
            quote: t('testimonials.q2'),
            name: t('testimonials.n2'),
            detail: t('testimonials.d2'),
            initials: 'SK',
            bg: 'bg-[#334155]',
        },
        {
            quote: t('testimonials.q3'),
            name: t('testimonials.n3'),
            detail: t('testimonials.d3'),
            initials: 'MP',
            bg: 'bg-[#9A3412]',
        },
    ];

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
        <section id="stories" className="relative overflow-hidden border-y border-ink-600/80 bg-ink-700/40 dark:bg-ink-900/40 py-20 md:py-24">
            <div className="container relative mx-auto px-5 sm:px-6">
                <SectionHeading
                    eyebrow={t('testimonials.eyebrow')}
                    title={t('testimonials.title')}
                    highlight={t('testimonials.highlight')}
                    description={t('testimonials.description')}
                />

                <div
                    ref={railRef}
                    onScroll={onRailScroll}
                    className="scrollbar-hide -mx-5 mt-12 flex snap-x snap-mandatory gap-4 sm:gap-5 overflow-x-auto px-5 py-2 scroll-pl-5 sm:-mx-6 sm:px-6 sm:scroll-pl-6"
                >
                    {STORIES.map((s) => (
                        <figure
                            key={s.name}
                            className="group surface relative flex w-[74vw] max-w-[19rem] shrink-0 snap-start flex-col p-5 transition-colors duration-200 hover:border-brand-600/40 dark:hover:border-brand-400/50 sm:w-[22rem] sm:max-w-none sm:p-6 lg:w-[25.5rem]"
                        >
                            <Quote size={26} className="absolute right-5 top-5 text-ink-600 transition-colors duration-300 group-hover:text-brand-600/30" />
                            <div className="flex items-center gap-1 text-amber-500">
                                {[0, 1, 2, 3, 4].map((n) => <Star key={n} size={14} className="fill-current" />)}
                            </div>
                            <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-text-secondary">
                                “{s.quote}”
                            </blockquote>
                            <figcaption className="mt-6 flex items-center gap-3 border-t border-ink-600 pt-4">
                                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${s.bg} font-display text-xs font-bold text-white`}>
                                    {s.initials}
                                </span>
                                <span className="min-w-0">
                                    <span className="block truncate text-sm font-bold text-text">{s.name}</span>
                                    <span className="block truncate text-xs text-text-secondary">{s.detail}</span>
                                </span>
                            </figcaption>
                        </figure>
                    ))}
                </div>

                <div className="mt-3 flex items-center gap-4">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink-600">
                        <div
                            className="h-full rounded-full bg-[#0B417A] dark:bg-brand-400 transition-[width] duration-200"
                            style={{ width: `${Math.max(progress * 100, 12)}%` }}
                        />
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                        <button
                            type="button"
                            onClick={() => scrollRail(-1)}
                            aria-label={t('testimonials.scrollLeft')}
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text shadow-xs"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollRail(1)}
                            aria-label={t('testimonials.scrollRight')}
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text shadow-xs"
                        >
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}