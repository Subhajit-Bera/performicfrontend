"use client";
import React, { useEffect, useState } from 'react';
import { Check, Globe, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../i18n/translations';

export default function LanguageSelectorModal() {
    const {
        language,
        setLanguage,
        showLanguageModal,
        isManualLanguageModal,
        closeLanguageModal,
        t,
    } = useLanguage();

    const [selected, setSelected] = useState(language || 'en');

    useEffect(() => {
        if (showLanguageModal) {
            Promise.resolve().then(() => setSelected(language || 'en'));
        }
    }, [showLanguageModal, language]);

    useEffect(() => {
        if (!showLanguageModal) return undefined;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') closeLanguageModal();
        };
        if (isManualLanguageModal) {
            document.body.style.overflow = 'hidden';
        }
        window.addEventListener('keydown', onKeyDown);
        return () => {
            if (isManualLanguageModal) {
                document.body.style.overflow = '';
            }
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [showLanguageModal, isManualLanguageModal, closeLanguageModal]);

    if (!showLanguageModal) return null;

    if (!isManualLanguageModal) {
        return (
            <aside
                aria-label={t('langModal.title')}
                className="fixed bottom-4 left-4 right-4 z-[95] mx-auto max-w-xl sm:left-auto sm:right-5 sm:mx-0"
            >
                <div className="surface flex flex-col gap-3 p-4 shadow-lift sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-brand-600/20 bg-brand-600/10 text-brand-600 dark:border-brand-400/25 dark:bg-brand-400/10 dark:text-brand-300">
                            <Globe size={18} />
                        </span>
                        <div className="min-w-0">
                            <p className="font-display text-sm font-bold text-text">{t('langModal.title')}</p>
                            <div className="mt-2 flex flex-wrap gap-2">
                                {SUPPORTED_LANGUAGES.map((lang) => {
                                    const active = (language || 'en') === lang.code;
                                    return (
                                        <button
                                            key={lang.code}
                                            type="button"
                                            onClick={() => setLanguage(lang.code)}
                                            aria-pressed={active}
                                            className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                                                active
                                                    ? 'border-[#0B417A] bg-[#0B417A] text-white dark:border-brand-400 dark:bg-brand-500'
                                                    : 'border-ink-600 bg-ink-800 text-text-secondary hover:border-ink-500 hover:text-text'
                                            }`}
                                        >
                                            {lang.nativeName}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={closeLanguageModal}
                        aria-label={t('langModal.closeAria')}
                        className="self-end rounded-lg p-1.5 text-text-secondary transition-colors hover:bg-ink-700 hover:text-text sm:self-start shrink-0"
                    >
                        <X size={18} />
                    </button>
                </div>
            </aside>
        );
    }

    const previewLang = SUPPORTED_LANGUAGES.find((l) => l.code === selected) || SUPPORTED_LANGUAGES[0];

    const handleConfirm = (e) => {
        e.preventDefault();
        setLanguage(selected);
    };

    return (
        <div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="language-modal-title"
        >
            <div className="surface relative w-full max-w-md overflow-hidden p-5 sm:p-6 shadow-2xl">
                <div className="flex items-start justify-between gap-3 border-b border-ink-600 pb-4">
                    <div className="flex items-start gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-600/20 bg-brand-600/10 text-brand-600 dark:border-brand-400/25 dark:bg-brand-400/10 dark:text-brand-300">
                            <Globe size={20} />
                        </span>
                        <div>
                            <span className="eyebrow">{t('langModal.eyebrow')}</span>
                            <h2 id="language-modal-title" className="mt-1.5 font-display text-xl font-bold text-text">
                                {t('langModal.title')}
                            </h2>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={closeLanguageModal}
                        aria-label={t('langModal.closeAria')}
                        className="rounded-lg p-1.5 text-text-secondary hover:bg-ink-700 hover:text-text transition-colors shrink-0"
                    >
                        <X size={19} />
                    </button>
                </div>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-text-secondary">
                    {t('langModal.subtitle')}
                </p>

                <form onSubmit={handleConfirm} className="mt-4 space-y-2.5">
                    {SUPPORTED_LANGUAGES.map((lang) => {
                        const isSelected = selected === lang.code;
                        return (
                            <button
                                key={lang.code}
                                type="button"
                                onClick={() => setSelected(lang.code)}
                                aria-pressed={isSelected}
                                className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                                    isSelected
                                        ? 'border-brand-600 bg-brand-600/[0.07] dark:border-brand-400 dark:bg-brand-400/10 shadow-xs'
                                        : 'border-ink-600 bg-ink-700/40 hover:border-ink-500'
                                }`}
                            >
                                <div className="flex items-center gap-3 min-w-0">
                                    <span
                                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                                            isSelected
                                                ? 'bg-[#0B417A] text-white dark:bg-brand-500'
                                                : 'border border-ink-600 bg-ink-800 text-text-secondary'
                                        }`}
                                    >
                                        {lang.shortLabel}
                                    </span>
                                    <div className="min-w-0">
                                        <p className="font-display text-sm font-bold text-text">
                                            {lang.nativeName}
                                            {lang.nativeName !== lang.name && (
                                                <span className="ml-2 text-xs font-medium text-text-secondary">
                                                    ({lang.name})
                                                </span>
                                            )}
                                        </p>
                                        <p className="text-xs text-text-secondary truncate">{lang.tagline}</p>
                                    </div>
                                </div>
                                <span
                                    aria-hidden="true"
                                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                        isSelected
                                            ? 'border-[#0B417A] bg-[#0B417A] text-white dark:border-brand-400 dark:bg-brand-500'
                                            : 'border-ink-500 bg-ink-800'
                                    }`}
                                >
                                    {isSelected && <Check size={12} strokeWidth={3} />}
                                </span>
                            </button>
                        );
                    })}

                    <div className="pt-3">
                        <button type="submit" className="btn-primary btn-md w-full justify-center">
                            {t('langModal.continueBtn', { lang: previewLang.nativeName })}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
