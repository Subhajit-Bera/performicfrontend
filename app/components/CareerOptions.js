"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, Palette, GraduationCap, Database, Cpu, Radio, HeartPulse, Briefcase } from 'lucide-react';
import api from '../utils/api';
import { SectionHeading, Reveal } from './ui';
import { useLanguage } from '../context/LanguageContext';

const commonIcons = { Palette, GraduationCap, Database, Cpu, Radio, HeartPulse, Briefcase };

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
        <div className="surface h-[15.5rem] w-[74vw] max-w-[18.5rem] shrink-0 animate-pulse p-5 sm:w-[20.5rem] sm:max-w-none">
            <div className="flex items-center justify-between">
                <div className="h-11 w-11 rounded-lg bg-ink-700" />
                <div className="h-5 w-5 rounded bg-ink-700/70" />
            </div>
            <div className="mt-5 h-5 w-3/4 rounded bg-ink-700" />
            <div className="mt-3 space-y-2">
                <div className="h-3 w-full rounded bg-ink-700/70" />
                <div className="h-3 w-5/6 rounded bg-ink-700/70" />
            </div>
            <div className="mt-8 h-3 w-1/3 rounded bg-ink-700/70" />
        </div>
    );
}

export default function CareerOptions({ initial }) {
    const { t } = useLanguage();
    const [courses, setCourses] = useState(initial ?? []);
    const [loading, setLoading] = useState(!initial);
    const [extraIcons, setExtraIcons] = useState(null);
    useEffect(() => {
        // Preserve icons chosen in the admin form without shipping the entire icon set on every visit.
        if (extraIcons || courses.every(c => !c.icon_name || Object.hasOwn(commonIcons, c.icon_name))) return;
        let active = true;
        import('lucide-react').then(icons => { if (active) setExtraIcons(icons); }).catch(() => {});
        return () => { active = false; };
    }, [courses, extraIcons]);
    const [progress, setProgress] = useState(0);
    const railRef = useRef(null);

    useEffect(() => {
        if (initial) return;
        let alive = true;
        api.get('/courses')
            .then((res) => alive && setCourses(res.data))
            .catch(() => {})
            .finally(() => alive && setLoading(false));
        return () => { alive = false; };
    }, [initial]);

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
                    className="scrollbar-hide -mx-5 mt-12 flex snap-x snap-mandatory gap-4 sm:gap-5 overflow-x-auto px-5 py-2 scroll-pl-5 sm:-mx-6 sm:px-6 sm:scroll-pl-6"
                >
                    {loading ? (
                        [0, 1, 2, 3].map((i) => <CourseSkeletonCard key={i} />)
                    ) : (
                        courses.map((course) => {
                            const Icon = Object.hasOwn(commonIcons, course.icon_name) ? commonIcons[course.icon_name]
                                : extraIcons?.[course.icon_name] || GraduationCap;
                            return (
                                <div
                                    key={course.id}
                                    className="w-[74vw] max-w-[18.5rem] shrink-0 snap-start sm:w-[20.5rem] sm:max-w-none"
                                >
                                    <Link href={`/courses/${course.slug}`} className="group surface flex h-full flex-col p-5 transition-colors duration-200 hover:border-brand-600/40 dark:hover:border-brand-400/50 sm:p-6">
                                        <div className="flex items-center justify-between">
                                            <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-ink-600 bg-ink-700/70 text-brand-600 dark:text-brand-300 transition-colors duration-200 group-hover:border-[#0B417A] group-hover:bg-[#0B417A] group-hover:text-white dark:group-hover:border-brand-500 dark:group-hover:bg-brand-500">
                                                <Icon size={21} />
                                            </span>
                                            <ArrowUpRight size={18} className="text-muted transition-colors duration-200 group-hover:text-brand-600 dark:group-hover:text-brand-300" />
                                        </div>
                                        <h3 className="mt-4 font-display text-lg font-bold text-text transition-colors duration-300 group-hover:text-brand-600 dark:group-hover:text-brand-300">
                                            {course.name}
                                        </h3>
                                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-text-secondary">
                                            {course.description || COURSE_COPY[course.slug] || t('careers.defaultCopy')}
                                        </p>
                                        <span className="mt-auto pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors duration-300 group-hover:text-brand-600 dark:group-hover:text-brand-300">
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
                            aria-label={t('careers.scrollLeft')}
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text shadow-xs"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollRail(1)}
                            aria-label={t('careers.scrollRight')}
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text shadow-xs"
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