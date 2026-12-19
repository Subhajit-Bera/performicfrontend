"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import api from '../utils/api';
import { SectionHeading, Reveal } from './ui';
import { useLanguage } from '../context/LanguageContext';
import { getCourseIcon } from './courseIcons';
import useHorizontalRail from './useHorizontalRail';

const COURSE_COPY = {
    bpharm: 'Four years into formulation, quality assurance and clinical pharmacy practice.',
    'b-tech': 'Engineering across CSE, ECE, mechanical and civil — with placement-linked specialisations.',
    mpharm: 'Postgraduate depth in pharmaceutics, pharmacology and regulatory affairs.',
    mba: 'Management intake through CAT, MAT and state CETs, with finance and analytics tracks.',
    mbbs: 'Clinical medicine from first-year anatomy to internship and PG counselling.',
    pharmd: 'Six-year doctor of pharmacy programme built around hospital rotations.',
};

function CourseSkeletonCard() {
    return (
        <div className="surface h-[12.5rem] w-[60vw] max-w-[14.5rem] shrink-0 animate-pulse p-4 sm:h-[15rem] sm:w-[19.5rem] sm:max-w-none sm:p-5">
            <div className="flex items-center justify-between">
                <div className="h-9 w-9 rounded-lg bg-ink-700 sm:h-11 sm:w-11" />
                <div className="h-4 w-4 rounded bg-ink-700/70 sm:h-5 sm:w-5" />
            </div>
            <div className="mt-3 h-4 w-3/4 rounded bg-ink-700 sm:mt-5 sm:h-5" />
            <div className="mt-2 space-y-1.5 sm:mt-3 sm:space-y-2">
                <div className="h-3 w-full rounded bg-ink-700/70" />
                <div className="h-3 w-5/6 rounded bg-ink-700/70" />
            </div>
            <div className="mt-5 h-3 w-1/3 rounded bg-ink-700/70 sm:mt-8" />
        </div>
    );
}

export default function CareerOptions({ initial }) {
    const { t } = useLanguage();
    const [courses, setCourses] = useState(initial ?? []);
    const [loading, setLoading] = useState(!initial);
    const { railRef, progress, canScrollPrev, canScrollNext, scrollRail, onRailScroll } = useHorizontalRail({
        stepPx: 340,
        itemCount: courses.length,
    });

    useEffect(() => {
        if (initial) return;
        let alive = true;
        api.get('/courses')
            .then((res) => alive && setCourses(res.data))
            .catch(() => { })
            .finally(() => alive && setLoading(false));
        return () => { alive = false; };
    }, [initial]);

    return (
        <section id="careers" className="relative overflow-hidden border-y border-ink-600/80 bg-ink-700/40 dark:bg-ink-900/40 py-20 md:py-24">
            <div className="container relative mx-auto px-5 sm:px-6">
                <SectionHeading
                    eyebrow={t('careers.eyebrow')}
                    title={t('careers.title')}
                    highlight={t('careers.highlight')}
                    description={t('careers.description')}
                />

                <div
                    ref={railRef}
                    onScroll={onRailScroll}
                    className="scrollbar-hide -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 py-2 scroll-pl-5 sm:-mx-6 sm:mt-12 sm:gap-5 sm:px-6 sm:scroll-pl-6"
                >
                    {loading ? (
                        [0, 1, 2, 3].map((i) => <CourseSkeletonCard key={i} />)
                    ) : (
                        courses.map((course) => {
                            return (
                                <div
                                    key={course.id}
                                    className="w-[60vw] max-w-[14.5rem] shrink-0 snap-start sm:w-[19.5rem] sm:max-w-none"
                                >
                                    <Link href={`/courses/${course.slug}`} className="group surface flex h-full flex-col p-4 transition-colors duration-200 hover:border-brand-600/40 dark:hover:border-brand-400/50 sm:p-5">
                                        <div className="flex items-center justify-between">
                                            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-ink-600 bg-ink-700/70 text-brand-600 dark:text-brand-300 transition-colors duration-200 group-hover:border-[#0B417A] group-hover:bg-[#0B417A] group-hover:text-white dark:group-hover:border-brand-500 dark:group-hover:bg-brand-500 sm:h-11 sm:w-11">
                                                {React.createElement(getCourseIcon(course.icon_name), { className: 'h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]' })}
                                            </span>
                                            <ArrowUpRight size={16} className="text-muted transition-colors duration-200 group-hover:text-brand-600 dark:group-hover:text-brand-300 sm:h-[18px] sm:w-[18px]" />
                                        </div>
                                        <h3 className="mt-3 font-display text-base font-bold text-text transition-colors duration-300 group-hover:text-brand-600 dark:group-hover:text-brand-300 sm:mt-4 sm:text-lg">
                                            {course.name}
                                        </h3>
                                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-text-secondary sm:mt-2 sm:line-clamp-3 sm:text-sm">
                                            {course.description || COURSE_COPY[course.slug] || t('careers.defaultCopy')}
                                        </p>
                                        <span className="mt-auto pt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted transition-colors duration-300 group-hover:text-brand-600 dark:group-hover:text-brand-300 sm:pt-4 sm:text-xs sm:tracking-[0.14em]">
                                            {t('careers.viewProgramme')}
                                        </span>
                                    </Link>
                                </div>
                            );
                        })
                    )}
                </div>

                <div className="mt-3 flex items-center gap-4">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink-600">
                        <div
                            className="h-full rounded-full bg-[#0B417A] dark:bg-brand-400 transition-[width] duration-200"
                            style={{ width: `${Math.max(progress * 100, 8)}%` }}
                        />
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                        <button
                            type="button"
                            onClick={() => scrollRail(-1)}
                            disabled={!canScrollPrev}
                            aria-label={t('careers.scrollLeft')}
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40 shadow-xs"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollRail(1)}
                            disabled={!canScrollNext}
                            aria-label={t('careers.scrollRight')}
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40 shadow-xs"
                        >
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>

                <Reveal delay={0.15} className="mt-10 flex justify-center">
                    <Link href="/universities" className="btn-ghost btn-md group">
                        {t('careers.browseCampuses')}
                        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}