"use client";
import React, { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Compass, CalendarCheck, GraduationCap } from 'lucide-react';
import api from '../utils/api';
import UniversityCard from './UniversityCard';
import { SectionHeading, Reveal } from './ui';

function SkeletonCard() {
    return (
        <div className="surface h-[19.5rem] w-[74vw] max-w-[18.5rem] shrink-0 overflow-hidden sm:w-[19.5rem] sm:max-w-none lg:w-[20.5rem]">
            <div className="h-36 animate-pulse bg-ink-700" />
            <div className="space-y-2.5 p-4">
                <div className="h-4 w-3/4 animate-pulse rounded bg-ink-700" />
                <div className="h-3 w-1/2 animate-pulse rounded bg-ink-700/70" />
                <div className="flex gap-2 pt-1">
                    <div className="h-5 w-16 animate-pulse rounded bg-ink-700/70" />
                    <div className="h-5 w-16 animate-pulse rounded bg-ink-700/70" />
                </div>
                <div className="flex gap-2 pt-2">
                    <div className="h-8 flex-1 animate-pulse rounded-lg bg-ink-700/70" />
                    <div className="h-8 flex-1 animate-pulse rounded-lg bg-ink-700/70" />
                </div>
            </div>
        </div>
    );
}

export default function FeaturedUniversities() {
    const [universities, setUniversities] = useState([]);
    const [streams, setStreams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [progress, setProgress] = useState(0);
    const railRef = useRef(null);

    useEffect(() => {
        let alive = true;
        Promise.all([api.get('/universities'), api.get('/streams')])
            .then(([uniRes, streamRes]) => {
                if (!alive) return;
                setUniversities(uniRes.data);
                setStreams(streamRes.data);
            })
            .catch(() => {})
            .finally(() => alive && setLoading(false));
        return () => { alive = false; };
    }, []);

    const visible = useMemo(() => {
        if (filter === 'all') return universities;
        return universities.filter((u) => (u.streams || []).some((s) => s.toLowerCase() === filter.toLowerCase()));
    }, [universities, filter]);

    const scrollRail = (dir) => {
        const rail = railRef.current;
        if (!rail) return;
        rail.scrollBy({ left: dir * Math.min(rail.clientWidth * 0.8, 380), behavior: 'smooth' });
    };

    useEffect(() => {
        railRef.current?.scrollTo({ left: 0 });
    }, [filter]);

    const onRailScroll = () => {
        const rail = railRef.current;
        if (!rail) return;
        const max = rail.scrollWidth - rail.clientWidth;
        setProgress(max > 0 ? rail.scrollLeft / max : 0);
    };

    const filters = [{ label: 'All campuses', value: 'all' }, ...streams.map((s) => ({ label: s.name, value: s.name }))];

    return (
        <section id="universities" className="relative overflow-hidden py-16 md:py-24">
            <div className="container relative mx-auto px-5 sm:px-6">
                <SectionHeading
                    align="left"
                    eyebrow="Partner campuses"
                    title="Universities we"
                    highlight="actually place students in"
                    description="Every campus on this list is verified by our counsellors — fees, intake dates and placement records checked against the registrar, not the brochure."
                    className="max-w-2xl"
                />

                <Reveal delay={0.1} className="mt-7 flex flex-wrap gap-2">
                    {filters.map((f) => (
                        <button
                            key={f.value}
                            onClick={() => setFilter(f.value)}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                                filter === f.value
                                    ? 'bg-[#0B417A] dark:bg-brand-500 text-white shadow-xs'
                                    : 'border border-ink-600 bg-ink-800 text-text-secondary hover:border-ink-500 hover:text-text shadow-xs'
                            }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </Reveal>

                <div
                    ref={railRef}
                    onScroll={onRailScroll}
                    className="scrollbar-hide -mx-5 mt-6 flex snap-x snap-mandatory gap-4 sm:gap-5 overflow-x-auto px-5 py-2 scroll-pl-5 sm:-mx-6 sm:px-6 sm:scroll-pl-6"
                >
                    {loading ? (
                        [0, 1, 2, 3].map((i) => <SkeletonCard key={i} />)
                    ) : (
                        <>
                            {visible.map((uni, i) => (
                                <motion.div
                                    key={uni.id}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.5, delay: Math.min(i * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
                                    className="w-[74vw] max-w-[18.5rem] shrink-0 snap-start sm:w-[19.5rem] sm:max-w-none lg:w-[20.5rem]"
                                >
                                    <UniversityCard university={uni} />
                                </motion.div>
                            ))}

                            {visible.length === 0 && (
                                <div className="surface flex w-[74vw] max-w-[18.5rem] shrink-0 flex-col items-center justify-center gap-3 p-8 text-center sm:w-[19.5rem] sm:max-w-none lg:w-[20.5rem]">
                                    <GraduationCap size={28} className="text-muted" />
                                    <p className="text-sm text-text-secondary">No campuses in this stream yet.</p>
                                    <button onClick={() => setFilter('all')} className="btn-ghost btn-sm">Show all campuses</button>
                                </div>
                            )}

                            <div className="surface flex w-[74vw] max-w-[18.5rem] shrink-0 snap-start flex-col justify-between p-5 sm:w-[19.5rem] sm:max-w-none lg:w-[20.5rem]">
                                <div>
                                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-600/15 bg-brand-600/[0.08] text-brand-600 dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-300">
                                        <Compass size={18} />
                                    </span>
                                    <h3 className="mt-3 font-display text-base font-bold text-text">Browse by stream</h3>
                                    <p className="mt-1 text-xs text-text-secondary">Jump straight to the discipline you are aiming for.</p>
                                </div>
                                <div className="mt-4 grid grid-cols-1 gap-1.5">
                                    {streams.slice(0, 4).map((s) => (
                                        <Link
                                            key={s.id}
                                            href={`/universities?stream=${s.slug}`}
                                            className="group flex items-center justify-between rounded-lg border border-ink-600 bg-ink-700/60 px-3 py-2 text-xs font-medium text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text"
                                        >
                                            <span className="truncate">{s.name}</span>
                                            <ArrowRight size={13} className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            <div className="relative flex w-[74vw] max-w-[18.5rem] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-xl bg-[#0B3563] dark:bg-[#132238] border border-brand-700/30 p-5 sm:w-[19.5rem] sm:max-w-none lg:w-[20.5rem]">
                                <div className="relative">
                                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white">
                                        <CalendarCheck size={18} />
                                    </span>
                                    <h3 className="mt-3 font-display text-base font-bold text-white">Not sure where you fit?</h3>
                                    <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                                        A 20-minute call with a counsellor narrows 120 campuses down to the three worth your application fee.
                                    </p>
                                </div>
                                <Link href="/book-appointment" className="btn btn-md relative mt-5 w-full bg-white text-[#0B3563] hover:bg-slate-100">
                                    Book free counselling
                                </Link>
                            </div>
                        </>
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
                            aria-label="Scroll universities left"
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text shadow-xs"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollRail(1)}
                            aria-label="Scroll universities right"
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text shadow-xs"
                        >
                            <ArrowRight size={16} />
                        </button>
                    </div>
                </div>

                <Reveal delay={0.1} className="mt-8 flex justify-center">
                    <Link href="/universities" className="btn-ghost btn-md group">
                        View the full catalogue
                        <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}