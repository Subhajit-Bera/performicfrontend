"use client";
import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { SectionHeading } from './ui';

const STORIES = [
    {
        quote: 'I had a 91 percentile and no idea which campuses would actually take me. PerFormic showed me the cutoff working for five colleges and handled every form. I joined Bharath with a scholarship I did not know existed.',
        name: 'Ananya Raghavan',
        detail: 'B.Pharm · Bharath University, Chennai',
        initials: 'AR',
        bg: 'bg-[#0B417A]',
    },
    {
        quote: 'The deadline tracking alone was worth it. NEET counselling rounds moved fast and my counsellor called me before every seat-acceptance window. Zero missed dates across three rounds.',
        name: 'Soham Kundu',
        detail: 'MBBS · Dhanalakshmi Srinivasan, Chennai',
        initials: 'SK',
        bg: 'bg-[#334155]',
    },
    {
        quote: 'As a parent I wanted the full fee picture, not a brochure. They put hostel, exam and tuition costs in one sheet and compared it against two other campuses. That honesty is why we signed.',
        name: 'Meera Pillai',
        detail: 'Parent · MBA intake, Bangalore',
        initials: 'MP',
        bg: 'bg-[#9A3412]',
    },
];

export default function Testimonials() {
    const railRef = useRef(null);
    const [progress, setProgress] = useState(0);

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
                    eyebrow="Student outcomes"
                    title="Families who stopped"
                    highlight="guessing"
                    description="Real intake stories from the last two admission cycles."
                />

                <div
                    ref={railRef}
                    onScroll={onRailScroll}
                    className="scrollbar-hide -mx-5 mt-12 flex snap-x snap-mandatory gap-4 sm:gap-5 overflow-x-auto px-5 py-2 scroll-pl-5 sm:-mx-6 sm:px-6 sm:scroll-pl-6"
                >
                    {STORIES.map((s, i) => (
                        <motion.figure
                            key={s.name}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                            className="group surface surface-hover relative flex w-[74vw] max-w-[19rem] shrink-0 snap-start flex-col p-5 sm:w-[22rem] sm:max-w-none sm:p-6 lg:w-[25.5rem]"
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
                        </motion.figure>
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
                            aria-label="Scroll student stories left"
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2.5 text-text-secondary transition-colors duration-200 hover:border-brand-600/40 hover:text-text shadow-xs"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollRail(1)}
                            aria-label="Scroll student stories right"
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