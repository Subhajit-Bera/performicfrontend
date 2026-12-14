"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    ShieldCheck, Wallet, CalendarClock, Users, FileSearch, ArrowRight,
    PhoneCall, ListChecks, Send, BadgeCheck,
} from 'lucide-react';
import { SectionHeading, Reveal, CountUp } from './ui';
import { useLanguage } from '../context/LanguageContext';

export default function WhyPerformic() {
    const { t } = useLanguage();

    const VALUES = [
        {
            icon: FileSearch,
            title: t('why.v1Title'),
            body: t('why.v1Body'),
            span: 'lg:col-span-2 lg:row-span-2',
            stat: { value: 120, suffix: '+', label: t('why.v1StatLabel') },
        },
        {
            icon: Wallet,
            title: t('why.v2Title'),
            body: t('why.v2Body'),
        },
        {
            icon: CalendarClock,
            title: t('why.v3Title'),
            body: t('why.v3Body'),
        },
        {
            icon: Users,
            title: t('why.v4Title'),
            body: t('why.v4Body'),
        },
        {
            icon: ShieldCheck,
            title: t('why.v5Title'),
            body: t('why.v5Body'),
        },
    ];

    const STEPS = [
        { icon: PhoneCall, title: t('why.s1Title'), body: t('why.s1Body') },
        { icon: ListChecks, title: t('why.s2Title'), body: t('why.s2Body') },
        { icon: Send, title: t('why.s3Title'), body: t('why.s3Body') },
        { icon: BadgeCheck, title: t('why.s4Title'), body: t('why.s4Body') },
    ];

    return (
        <section id="why" className="relative overflow-hidden border-y border-ink-600/80 bg-ink-700/40 dark:bg-ink-900/40 py-20 md:py-28">
            <div className="container relative mx-auto px-5 sm:px-6">
                <SectionHeading
                    eyebrow={t('why.eyebrow')}
                    title={t('why.title')}
                    highlight={t('why.highlight')}
                    description={t('why.description')}
                />

                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {VALUES.map((v, i) => (
                        <motion.div
                            key={v.title}
                            initial={{ opacity: 0, y: 26 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.65, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
                            className={`group surface surface-hover flex flex-col p-6 ${v.span || ''}`}
                        >
                            <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-brand-600/15 bg-brand-600/[0.07] text-brand-600 dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-300">
                                <v.icon size={21} />
                            </span>
                            <h3 className="mt-5 font-display text-lg font-bold text-text">{v.title}</h3>
                            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{v.body}</p>
                            {v.stat && (
                                <div className="mt-auto pt-8">
                                    <p className="font-display text-5xl font-extrabold text-text">
                                        <CountUp to={v.stat.value} />
                                        <span className="text-gradient-gold">{v.stat.suffix}</span>
                                    </p>
                                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-text-secondary">{v.stat.label}</p>
                                    <div className="mt-6 grid grid-cols-3 gap-2">
                                        {[t('why.v1TagFees'), t('why.v1TagCutoffs'), t('why.v1TagPlacements')].map((label) => (
                                            <span key={label} className="rounded-md border border-ink-600 bg-ink-700/70 px-2 py-2 text-center text-[10px] font-semibold uppercase tracking-wide text-text-secondary">
                                                {label}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                <div className="mt-24">
                    <Reveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
                        <div>
                            <span className="eyebrow">{t('why.howEyebrow')}</span>
                            <h3 className="mt-4 text-display-md font-bold text-text">
                                {t('why.howTitleStart')} <span className="font-editorial italic font-normal text-gradient">{t('why.howTitleHighlight')}</span>
                            </h3>
                        </div>
                        <Link href="/book-appointment" className="btn-primary btn-md group">
                            {t('why.startStepOne')}
                            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </Reveal>

                    <div className="relative mt-12 grid gap-6 md:grid-cols-4">
                        <div aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px border-t border-dashed border-ink-500/70 md:block" />
                        {STEPS.map((s, i) => (
                            <Reveal key={s.title} delay={i * 0.12}>
                                <div className="group relative">
                                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-ink-600 bg-ink-800 shadow-card transition-all duration-300 group-hover:border-brand-600/50 dark:group-hover:border-brand-400/50">
                                        <s.icon size={21} className="text-brand-600 dark:text-brand-300" />
                                        <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#0B417A] dark:bg-brand-500 font-display text-[11px] font-bold text-white shadow-xs">
                                            {i + 1}
                                        </span>
                                    </div>
                                    <h4 className="mt-5 font-display text-base font-bold text-text">{s.title}</h4>
                                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">{s.body}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}