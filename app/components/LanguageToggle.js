"use client";
import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../i18n/translations';

export default function LanguageToggle({ className = '', align = 'right' }) {
    const { language, setLanguage, mounted, t } = useLanguage();
    const [open, setOpen] = useState(false);
    const containerRef = useRef(null);

    const current = SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

    useEffect(() => {
        if (!open) return undefined;
        const onClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        const onKeyDown = (e) => {
            if (e.key === 'Escape') setOpen(false);
        };
        document.addEventListener('mousedown', onClickOutside);
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('mousedown', onClickOutside);
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [open]);

    return (
        <div ref={containerRef} className={`relative ${className}`}>
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-haspopup="listbox"
                aria-label={t('nav.selectLanguage')}
                title={t('nav.selectLanguage')}
                className="inline-flex items-center gap-1.5 rounded-xl border border-secondary/70 bg-secondary/30 px-2.5 py-1.5 text-xs font-semibold text-text-secondary transition-colors hover:bg-secondary/60 hover:text-text focus:outline-none focus:ring-2 focus:ring-accent"
            >
                <Globe size={15} className="text-brand-600 dark:text-brand-400 shrink-0" />
                <span>{mounted ? current.shortLabel : 'EN'}</span>
                <ChevronDown size={13} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <div
                    role="listbox"
                    aria-label={t('nav.selectLanguage')}
                    className={`surface absolute top-full z-[90] mt-2 w-44 overflow-hidden !rounded-xl p-1.5 shadow-lift ${
                        align === 'left' ? 'left-0' : 'right-0'
                    }`}
                >
                    {SUPPORTED_LANGUAGES.map((lang) => {
                        const active = language === lang.code;
                        return (
                            <button
                                key={lang.code}
                                type="button"
                                role="option"
                                aria-selected={active}
                                onClick={() => {
                                    setLanguage(lang.code);
                                    setOpen(false);
                                }}
                                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                                    active
                                        ? 'bg-[#0B417A] text-white dark:bg-brand-500'
                                        : 'text-text-secondary hover:bg-ink-700/70 hover:text-text'
                                }`}
                            >
                                <span>
                                    {lang.nativeName}
                                    {lang.nativeName !== lang.name && (
                                        <span className={`ml-1.5 text-[11px] font-normal ${active ? 'text-white/80' : 'text-muted'}`}>
                                            {lang.name}
                                        </span>
                                    )}
                                </span>
                                {active && <Check size={13} />}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
