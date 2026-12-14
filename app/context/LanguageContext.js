"use client";
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SUPPORTED_LANGUAGES, translations, translateTerm } from '../i18n/translations';

const LANG_STORAGE_KEY = 'performic_lang';
const VALID_CODES = new Set(SUPPORTED_LANGUAGES.map((l) => l.code));

const readCookieLang = () => {
    if (typeof document === 'undefined') return null;
    const prefix = `${LANG_STORAGE_KEY}=`;
    const parts = document.cookie ? document.cookie.split('; ') : [];
    for (const part of parts) {
        if (part.startsWith(prefix)) {
            const val = decodeURIComponent(part.slice(prefix.length));
            if (VALID_CODES.has(val)) return val;
        }
    }
    return null;
};

const writeLangStorage = (code) => {
    try {
        localStorage.setItem(LANG_STORAGE_KEY, code);
    } catch (_) {}
    try {
        document.cookie = `${LANG_STORAGE_KEY}=${encodeURIComponent(code)}; path=/; max-age=31536000; SameSite=Lax`;
    } catch (_) {}
};

const resolveNestedKey = (obj, key) => {
    const parts = String(key || '').split('.');
    let cur = obj;
    for (const part of parts) {
        if (cur && typeof cur === 'object' && part in cur) {
            cur = cur[part];
        } else {
            return undefined;
        }
    }
    return typeof cur === 'string' ? cur : undefined;
};

const interpolate = (template, vars) => {
    if (!vars || typeof template !== 'string') return template;
    return template.replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : ''));
};

const LanguageContext = createContext({
    language: 'en',
    setLanguage: () => {},
    mounted: false,
    showLanguageModal: false,
    openLanguageModal: () => {},
    closeLanguageModal: () => {},
    t: (key) => key,
    translateLabel: (_group, val) => val,
});

export function LanguageProvider({ children }) {
    const [language, setLanguageState] = useState('en');
    const [mounted, setMounted] = useState(false);
    const [showLanguageModal, setShowLanguageModal] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        Promise.resolve().then(() => {
            let stored = null;
            try {
                const ls = localStorage.getItem(LANG_STORAGE_KEY);
                if (ls && VALID_CODES.has(ls)) stored = ls;
            } catch (_) {}
            if (!stored) {
                stored = readCookieLang();
            }

            if (stored && VALID_CODES.has(stored)) {
                setLanguageState(stored);
                writeLangStorage(stored);
                if (typeof document !== 'undefined') {
                    document.documentElement.lang = stored;
                }
                setShowLanguageModal(false);
            } else {
                setLanguageState('en');
                if (typeof document !== 'undefined') {
                    document.documentElement.lang = 'en';
                }
                const isInternalWorkspace =
                    pathname?.startsWith('/admin') || pathname?.startsWith('/agent');
                if (!isInternalWorkspace) {
                    setShowLanguageModal(true);
                }
            }
            setMounted(true);
        });

        const onStorage = (e) => {
            if (e.key !== LANG_STORAGE_KEY) return;
            if (e.newValue && VALID_CODES.has(e.newValue)) {
                setLanguageState(e.newValue);
                if (typeof document !== 'undefined') {
                    document.documentElement.lang = e.newValue;
                }
                setShowLanguageModal(false);
            }
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, [pathname]);

    const setLanguage = useCallback((code) => {
        const next = VALID_CODES.has(code) ? code : 'en';
        setLanguageState(next);
        writeLangStorage(next);
        if (typeof document !== 'undefined') {
            document.documentElement.lang = next;
        }
        setShowLanguageModal(false);
    }, []);

    const openLanguageModal = useCallback(() => {
        setShowLanguageModal(true);
    }, []);

    const closeLanguageModal = useCallback(() => {
        // Persist the active language (English by default) when dismissed so popup doesn't reappear on every reload
        setLanguage(language);
    }, [language, setLanguage]);

    const t = useCallback(
        (key, vars) => {
            const localized = resolveNestedKey(translations[language], key);
            const fallback = localized ?? resolveNestedKey(translations.en, key) ?? key;
            return interpolate(fallback, vars);
        },
        [language]
    );

    const translateLabel = useCallback(
        (group, rawValue) => translateTerm(language, group, rawValue),
        [language]
    );

    return (
        <LanguageContext.Provider
            value={{
                language,
                setLanguage,
                mounted,
                showLanguageModal,
                openLanguageModal,
                closeLanguageModal,
                t,
                translateLabel,
            }}
        >
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    return useContext(LanguageContext);
}
