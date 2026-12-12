"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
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
    return (
        <section id="stories" className="relative overflow-hidden border-y border-ink-600/80 bg-ink-700/40 dark:bg-ink-900/40 py-20 md:py-28">
            <div className="container relative mx-auto px-5 sm:px-6">
                <SectionHeading
                    eyebrow="Student outcomes"
                    title="Families who stopped"
                    highlight="guessing"
                    description="Real intake stories from the last two admission cycles."
                />

                <div className="mt-14 grid gap-6 lg:grid-cols-3">
                    {STORIES.map((s, i) => (
                        <motion.figure
                            key={s.name}
                            initial={{ opacity: 0, y: 28 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.25 }}
                            transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                            className="group surface surface-hover relative flex h-full flex-col p-7"
                        >
                            <Quote size={28} className="absolute right-6 top-6 text-ink-600 transition-colors duration-300 group-hover:text-brand-600/30" />
                            <div className="flex items-center gap-1 text-amber-500">
                                {[0, 1, 2, 3, 4].map((n) => <Star key={n} size={14} className="fill-current" />)}
                            </div>
                            <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-text-secondary">
                                “{s.quote}”
                            </blockquote>
                            <figcaption className="mt-7 flex items-center gap-3 border-t border-ink-600 pt-5">
                                <span className={`flex h-11 w-11 items-center justify-center rounded-full ${s.bg} font-display text-sm font-bold text-white`}>
                                    {s.initials}
                                </span>
                                <span>
                                    <span className="block text-sm font-bold text-text">{s.name}</span>
                                    <span className="block text-xs text-text-secondary">{s.detail}</span>
                                </span>
                            </figcaption>
                        </motion.figure>
                    ))}
                </div>
            </div>
        </section>
    );
}