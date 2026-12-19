"use client";
import React, { useState, useId } from 'react';
import Link from 'next/link';
import { Plus, PhoneCall, MessagesSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal } from './ui';
import { useLanguage } from '../context/LanguageContext';

const FAQ_KEYS = [
    {
        id: 'general',
        catKey: 'faq.catGeneral',
        items: [
            { q: 'faq.q1', a: 'faq.a1' },
            { q: 'faq.q2', a: 'faq.a2' },
            { q: 'faq.q3', a: 'faq.a3' },
        ],
    },
    {
        id: 'admissions',
        catKey: 'faq.catAdmissions',
        items: [
            { q: 'faq.q4', a: 'faq.a4' },
            { q: 'faq.q5', a: 'faq.a5' },
            { q: 'faq.q6', a: 'faq.a6' },
        ],
    },
    {
        id: 'fees',
        catKey: 'faq.catFees',
        items: [
            { q: 'faq.q7', a: 'faq.a7' },
            { q: 'faq.q8', a: 'faq.a8' },
            { q: 'faq.q9', a: 'faq.a9' },
        ],
    },
];

function FaqItem({ question, answer, open, onToggle }) {
    const panelId = useId();
    return (
        <div className={`overflow-hidden rounded-xl border transition-colors duration-200 ${open ? 'border-brand-600/40 bg-ink-800 shadow-card' : 'border-ink-600 bg-ink-800 hover:border-ink-500'}`}>
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={open}
                aria-controls={panelId}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
                <span className={`font-display text-sm font-semibold transition-colors duration-200 md:text-base ${open ? 'text-text' : 'text-text-secondary'}`}>
                    {question}
                </span>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${open ? 'rotate-45 border-brand-600/40 bg-brand-600/[0.08] text-brand-600 dark:text-brand-300' : 'border-ink-600 text-text-secondary'}`}>
                    <Plus size={16} />
                </span>
            </button>
            <div aria-hidden={!open} inert={!open}>
                <motion.div
                    id={panelId}
                    role="region"
                    initial={false}
                    animate={open ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-text-secondary">{answer}</p>
                </motion.div>
            </div>
        </div>
    );
}

export default function FaqSection() {
    const { t } = useLanguage();
    const [activeCategory, setActiveCategory] = useState(FAQ_KEYS[0].id);
    const [openIndex, setOpenIndex] = useState(0);


    return (
        <section id="faq" aria-label={t('nav.faq')} className="relative overflow-hidden py-20 md:py-28">
            <div className="container relative mx-auto px-5 sm:px-6">
                <div className="grid gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                        <Reveal className="lg:sticky lg:top-28">
                            <span className="eyebrow">{t('faq.eyebrow')}</span>
                            <h2 className="mt-4 text-display-md font-bold text-text">
                                {t('faq.titleStart')}{' '}
                                <span className="font-editorial italic font-normal text-gradient">{t('faq.titleHighlight')}</span>
                            </h2>
                            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                                {t('faq.subtitle')}
                            </p>

                            <div className="surface mt-8 p-5">
                                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-200 dark:border-emerald-500/20 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                                    <MessagesSquare size={19} />
                                </span>
                                <p className="mt-4 font-display text-sm font-bold text-text">{t('faq.stillUnsure')}</p>
                                <p className="mt-1 text-xs text-text-secondary">{t('faq.talkToCounsellor')}</p>
                                <a href="tel:+918207283226" className="btn-ghost btn-sm mt-4 w-full">
                                    <PhoneCall size={14} className="text-brand-600 dark:text-brand-300" /> +91 82072 83226
                                </a>
                            </div>

                            <nav className="mt-6 flex flex-wrap gap-2 lg:flex-col" aria-label="FAQ categories">
                                {FAQ_KEYS.map((cat) => (
                                    <button
                                        key={cat.id}
                                        type="button"
                                        onClick={() => { setActiveCategory(cat.id); setOpenIndex(0); }}
                                        aria-current={activeCategory === cat.id}
                                        className={`rounded-lg px-4 py-2.5 text-left text-sm font-semibold transition-all duration-200 ${
                                            activeCategory === cat.id
                                                ? 'bg-[#0B417A] dark:bg-brand-500 text-white shadow-xs'
                                                : 'border border-ink-600 bg-ink-800 text-text-secondary hover:border-ink-500 hover:text-text'
                                        }`}
                                    >
                                        {t(cat.catKey)}
                                    </button>
                                ))}
                            </nav>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-8">
                        <Reveal delay={0.1} className="flex flex-col gap-3">
                            {FAQ_KEYS.map(category => (
                              <div key={category.id} className={category.id === activeCategory ? "contents" : "hidden"}>
                              {category.items.map((faq, index) => (
                                <FaqItem
                                    key={faq.q}
                                    question={t(faq.q)}
                                    answer={t(faq.a)}
                                    open={openIndex === index}
                                    onToggle={() => setOpenIndex(openIndex === index ? -1 : index)}
                                />
                              ))}
                              </div>
                            ))}
                        </Reveal>
                        <Reveal delay={0.2} className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink-600 bg-ink-800 px-5 py-4 shadow-card">
                            <p className="text-sm text-text-secondary">{t('faq.preferFinePrint')}</p>
                            <Link href="/terms" className="text-sm font-semibold text-brand-600 dark:text-brand-300 transition-colors hover:underline">
                                {t('faq.termsLink')}
                            </Link>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}