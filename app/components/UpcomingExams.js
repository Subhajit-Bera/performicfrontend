"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Beaker, Briefcase, HeartPulse, Microscope, ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, AlarmClock } from 'lucide-react';
import api from '../utils/api';
import { SectionHeading, Reveal } from './ui';

const PAGE_SIZE = 4;

const CALENDAR = [
    { month: 'Jan – Apr', exam: 'JEE Main · both sessions', tone: 'bg-[#0B417A] dark:bg-brand-400' },
    { month: 'May', exam: 'NEET UG · national slot', tone: 'bg-[#C2590F] dark:bg-amber-400' },
    { month: 'Jun – Jul', exam: 'State CET & counselling rounds', tone: 'bg-[#059669] dark:bg-emerald-400' },
    { month: 'Nov', exam: 'CAT · MBA intake', tone: 'bg-[#334155] dark:bg-slate-400' },
];

const EXAM_COPY = {
    'jee-mains': 'Joint Entrance Examination — the national gateway to NITs, IIITs and GFTIs, held in two sessions a year.',
    neet: 'National Eligibility cum Entrance Test — the single national gate for MBBS, BDS and AYUSH seats.',
    cat: 'Common Admission Test — the IIM gateway for MBA and postgraduate management intake.',
    mat: 'Management Aptitude Test — accepted by 600+ B-schools across four seasonal cycles.',
};

const EXAM_ICONS = { tech: Beaker, mba: Briefcase, medical: HeartPulse, other: Microscope };

const iconKey = (name) => {
    const n = (name || '').toLowerCase();
    if (n.includes('jee') || n.includes('tech') || n.includes('gate')) return 'tech';
    if (n.includes('cat') || n.includes('mat') || n.includes('mba')) return 'mba';
    if (n.includes('neet') || n.includes('mbbs')) return 'medical';
    return 'other';
};

function ExamCard({ exam }) {
    const Icon = EXAM_ICONS[iconKey(exam.name)];
    return (
        <Link
            href={`/exams/${exam.slug}`}
            className="group surface flex h-full min-w-0 flex-col p-5 transition-colors duration-200 hover:border-brand-600/40 dark:hover:border-brand-400/50 sm:p-6"
        >
            <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-600/15 bg-brand-600/[0.07] text-brand-600 dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-300">
                    <Icon size={21} />
                </span>
                <span className="chip whitespace-nowrap shrink-0">{exam.exam_level || 'National level'}</span>
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-text break-words transition-colors duration-200 group-hover:text-brand-600 dark:group-hover:text-brand-300">
                {exam.name}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-secondary">
                {EXAM_COPY[exam.slug] || exam.info?.exam_full_name || `Complete syllabus, pattern and cutoff analysis for ${exam.name}.`}
            </p>
            <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-6">
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[#C2590F] dark:text-amber-400">
                    <CalendarDays size={14} className="shrink-0" /> {exam.exam_date || 'Dates announced soon'}
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-brand-600 dark:text-brand-300 whitespace-nowrap">
                    Syllabus & pattern <ArrowUpRight size={14} />
                </span>
            </div>
        </Link>
    );
}

export default function UpcomingExams() {
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);

    useEffect(() => {
        let alive = true;
        api.get('/exams')
            .then((res) => {
                if (!alive) return;
                const list = Array.isArray(res.data) ? res.data : (res.data?.data || []);
                setExams(list);
                setPage(0);
            })
            .catch(() => {})
            .finally(() => alive && setLoading(false));
        return () => { alive = false; };
    }, []);

    const totalPages = Math.max(1, Math.ceil(exams.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages - 1);
    const visibleExams = exams.slice(safePage * PAGE_SIZE, safePage * PAGE_SIZE + PAGE_SIZE);

    return (
        <section id="exams" className="relative overflow-hidden py-20 md:py-28">
            <div className="container relative mx-auto px-5 sm:px-6">
                <SectionHeading
                    eyebrow="Entrance exams"
                    title="The deadlines that decide"
                    highlight="your intake year"
                    description="Syllabus, exam pattern, admit-card windows and cutoffs — tracked per exam so nothing slips past you."
                />

                <div className="mt-14 grid gap-6 lg:grid-cols-12">
                    <Reveal className="lg:col-span-4 min-w-0">
                        <div className="surface sticky top-28 p-6">
                            <div className="flex items-center gap-2.5">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-amber-700/15 bg-amber-600/10 text-[#C2590F] dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-400">
                                    <AlarmClock size={19} />
                                </span>
                                <div className="min-w-0">
                                    <h3 className="font-display text-base font-bold text-text">2026 exam calendar</h3>
                                    <p className="text-xs text-text-secondary">Indicative windows, confirmed on registration</p>
                                </div>
                            </div>
                            <ol className="mt-6 space-y-0">
                                {CALENDAR.map((row, i) => (
                                    <li key={row.month} className="relative flex gap-4 pb-6 last:pb-0">
                                        {i < CALENDAR.length - 1 && (
                                            <span className="absolute left-[4.5px] top-4 h-full w-px bg-ink-600" />
                                        )}
                                        <span className={`relative mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${row.tone} ring-4 ring-ink-800`} />
                                        <div className="min-w-0">
                                            <p className="font-display text-sm font-bold text-text">{row.month}</p>
                                            <p className="text-xs text-text-secondary">{row.exam}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                            <Link href="/book-appointment" className="btn-ghost btn-md mt-6 w-full">
                                Get a personalised timeline
                            </Link>
                        </div>
                    </Reveal>

                    <div className="flex min-w-0 flex-col lg:col-span-8">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                            {loading ? (
                                [0, 1, 2, 3].map((i) => (
                                    <div key={i} className="surface h-52 animate-pulse p-6">
                                        <div className="flex items-start justify-between">
                                            <div className="h-11 w-11 rounded-lg bg-ink-700" />
                                            <div className="h-6 w-24 rounded-md bg-ink-700/70" />
                                        </div>
                                        <div className="mt-5 h-5 w-2/3 rounded bg-ink-700" />
                                        <div className="mt-3 h-3 w-full rounded bg-ink-700/70" />
                                        <div className="mt-8 flex justify-between">
                                            <div className="h-3.5 w-28 rounded bg-ink-700/70" />
                                            <div className="h-3.5 w-24 rounded bg-ink-700/70" />
                                        </div>
                                    </div>
                                ))
                            ) : visibleExams.length > 0 ? (
                                visibleExams.map((exam) => <ExamCard key={exam.id} exam={exam} />)
                            ) : (
                                <div className="surface col-span-full p-10 text-center text-sm text-text-secondary">
                                    Exam guides are being updated. Book a session and we will walk you through the current cycle.
                                </div>
                            )}
                        </div>

                        {!loading && exams.length > 0 && (
                            <div className="mt-5 flex items-center justify-center gap-4 sm:justify-between">
                                <div className="hidden h-1 flex-1 overflow-hidden rounded-full bg-ink-600 sm:block">
                                    <div
                                        className="h-full rounded-full bg-[#0B417A] dark:bg-brand-400 transition-[width] duration-300"
                                        style={{ width: `${Math.max(((safePage + 1) / totalPages) * 100, 14)}%` }}
                                    />
                                </div>
                                <div className="flex shrink-0 items-center gap-2.5 sm:gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setPage((p) => Math.max(0, p - 1))}
                                        disabled={safePage <= 0}
                                        aria-label="Previous entrance exams page"
                                        className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text disabled:pointer-events-none disabled:opacity-40 shadow-xs"
                                    >
                                        <ArrowLeft size={16} />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                                        disabled={safePage >= totalPages - 1}
                                        aria-label="Next entrance exams page"
                                        className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text disabled:pointer-events-none disabled:opacity-40 shadow-xs"
                                    >
                                        <ArrowRight size={16} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}