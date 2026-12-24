"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays } from 'lucide-react';
import api from '../utils/api';
import { SectionHeading, Reveal } from './ui';
import { useLanguage } from '../context/LanguageContext';
import { getCourseIcon, suggestIconForCourseName } from './courseIcons';
import useHorizontalRail from './useHorizontalRail';

const EXAM_COPY = {
    'jee-mains': 'Joint Entrance Examination — the national gateway to NITs, IIITs and GFTIs, held in two sessions a year.',
    neet: 'National Eligibility cum Entrance Test — the single national gate for MBBS, BDS and AYUSH seats.',
    cat: 'Common Admission Test — the IIM gateway for MBA and postgraduate management intake.',
    wbjee: 'West Bengal Joint Entrance Examination, for engineering and pharmacy seats in the state.',
    bitsat: 'BITS Admission Test, for degree programmes at the BITS campuses in India.',
    'nid-dat': 'NID Design Aptitude Test, for B.Des and M.Des at the National Institutes of Design.',
    mat: 'Management Aptitude Test, used by many business schools for MBA and PGDM admission.',
};

function ExamSkeletonCard() {
    return (
        <div className="surface h-[13rem] w-[60vw] max-w-[14.5rem] shrink-0 animate-pulse p-4 sm:h-[15rem] sm:w-[19.5rem] sm:max-w-none sm:p-5">
            <div className="flex items-start justify-between gap-2">
                <div className="h-9 w-9 rounded-lg bg-ink-700 sm:h-11 sm:w-11" />
                <div className="h-5 w-16 rounded-md bg-ink-700/70 sm:w-24" />
            </div>
            <div className="mt-3 h-4 w-2/3 rounded bg-ink-700 sm:mt-4 sm:h-5" />
            <div className="mt-2 space-y-1.5">
                <div className="h-3 w-full rounded bg-ink-700/70" />
                <div className="h-3 w-4/5 rounded bg-ink-700/70" />
            </div>
            <div className="mt-6 flex justify-between gap-2">
                <div className="h-3 w-20 rounded bg-ink-700/70" />
                <div className="h-3 w-16 rounded bg-ink-700/70" />
            </div>
        </div>
    );
}

function ExamCard({ exam, t }) {
    const iconName = exam.icon_name || suggestIconForCourseName(exam.name);
    return (
        <div className="w-[60vw] max-w-[14.5rem] shrink-0 snap-start sm:w-[19.5rem] sm:max-w-none">
            <Link
                href={`/exams/${exam.slug}`}
                className="group surface flex h-full min-w-0 flex-col p-4 transition-colors duration-200 hover:border-brand-600/40 dark:hover:border-brand-400/50 sm:p-5"
            >
                <div className="flex items-start justify-between gap-2">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-600 bg-ink-700/70 text-brand-600 dark:text-brand-300 transition-colors duration-200 group-hover:border-[#0B417A] group-hover:bg-[#0B417A] group-hover:text-white dark:group-hover:border-brand-500 dark:group-hover:bg-brand-500 sm:h-11 sm:w-11">
                        {React.createElement(getCourseIcon(iconName), { className: 'h-[18px] w-[18px] sm:h-[21px] sm:w-[21px]' })}
                    </span>
                    <span className="chip max-w-[60%] truncate whitespace-nowrap text-[10px] sm:text-xs">
                        {exam.exam_level || t('exams.nationalLevelFallback')}
                    </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-text break-words transition-colors duration-200 group-hover:text-brand-600 dark:group-hover:text-brand-300 sm:mt-4 sm:text-lg">
                    {exam.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-text-secondary sm:mt-2 sm:text-sm">
                    {EXAM_COPY[exam.slug] || exam.info?.exam_full_name || t('exams.emptyFallback', { name: exam.name })}
                </p>
                <div className="mt-auto flex flex-col gap-1.5 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:pt-5">
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-[#A04709] dark:text-amber-400 sm:text-xs">
                        <CalendarDays size={13} className="shrink-0" />
                        <span className="truncate">{exam.exam_date || t('exams.datesSoon')}</span>
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-bold text-brand-600 dark:text-brand-300 whitespace-nowrap sm:text-xs">
                        {t('exams.syllabusPattern')} <ArrowUpRight size={13} />
                    </span>
                </div>
            </Link>
        </div>
    );
}

export default function UpcomingExams({ initial }) {
    const { t } = useLanguage();
    const [exams, setExams] = useState(initial ?? []);
    const [loading, setLoading] = useState(!initial);
    const { railRef, progress, canScrollPrev, canScrollNext, scrollRail, onRailScroll } = useHorizontalRail({
        stepPx: 340,
        itemCount: exams.length,
    });

    useEffect(() => {
        if (initial) return;
        let alive = true;
        api.get('/exams')
            .then((res) => {
                if (!alive) return;
                const list = Array.isArray(res.data) ? res.data : (res.data?.data || []);
                setExams(list);
            })
            .catch(() => { })
            .finally(() => alive && setLoading(false));
        return () => { alive = false; };
    }, [initial]);

    return (
        <section id="exams" className="relative overflow-hidden py-16 md:py-24">
            <div className="container relative mx-auto px-5 sm:px-6">
                <SectionHeading
                    eyebrow={t('exams.eyebrow')}
                    title={t('exams.title')}
                    highlight={t('exams.highlight')}
                    description={t('exams.description')}
                />

                <div
                    ref={railRef}
                    onScroll={onRailScroll}
                    className="scrollbar-hide -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 py-2 scroll-pl-5 sm:-mx-6 sm:mt-12 sm:gap-5 sm:px-6 sm:scroll-pl-6"
                >
                    {loading ? (
                        [0, 1, 2, 3].map((i) => <ExamSkeletonCard key={i} />)
                    ) : exams.length > 0 ? (
                        exams.map((exam) => <ExamCard key={exam.id} exam={exam} t={t} />)
                    ) : (
                        <div className="surface w-full p-10 text-center text-sm text-text-secondary">
                            {t('exams.updatingMessage')}
                        </div>
                    )}
                </div>

                {!loading && exams.length > 0 && (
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
                                aria-label={t('exams.prevPage')}
                                className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40 shadow-xs"
                            >
                                <ArrowLeft size={16} />
                            </button>
                            <button
                                type="button"
                                onClick={() => scrollRail(1)}
                                disabled={!canScrollNext}
                                aria-label={t('exams.nextPage')}
                                className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-40 shadow-xs"
                            >
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                )}

                <Reveal delay={0.1} className="mt-8 flex justify-center">
                    <Link href="/exams" className="btn-ghost btn-md group">
                        Browse all entrance exams
                        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}
