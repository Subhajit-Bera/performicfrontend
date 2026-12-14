"use client";
import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext({
    theme: 'light',
    toggleTheme: () => {},
    setTheme: () => {},
    mounted: false,
});

const readCookieTheme = () => {
    if (typeof document === 'undefined') return null;
    const parts = document.cookie ? document.cookie.split('; ') : [];
    for (const part of parts) {
        if (part.startsWith('theme=')) {
            const val = decodeURIComponent(part.slice(6));
            if (val === 'dark' || val === 'light') return val;
        }
    }
    return null;
};

const writeThemeStorage = (nextTheme) => {
    try {
        localStorage.setItem('theme', nextTheme);
    } catch (_) {}
    try {
        document.cookie = `theme=${encodeURIComponent(nextTheme)}; path=/; max-age=31536000; SameSite=Lax`;
    } catch (_) {}
};

const applyDocumentTheme = (targetTheme) => {
    if (typeof document === 'undefined') return;
    if (targetTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
    } else {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
    }
};

export function ThemeProvider({ children }) {
    // Default to 'light' (white theme) as requested by user
    const [theme, setThemeState] = useState('light');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        Promise.resolve().then(() => {
            let resolved = 'light';
            try {
                const stored = localStorage.getItem('theme') || readCookieTheme();
                if (stored === 'dark' || stored === 'light') {
                    resolved = stored;
                    writeThemeStorage(resolved);
                }
            } catch (_) {}
            setThemeState(resolved);
            applyDocumentTheme(resolved);
            setMounted(true);
        });

        const onStorage = (e) => {
            if (e.key !== 'theme') return;
            const next = e.newValue === 'dark' ? 'dark' : 'light';
            setThemeState(next);
            applyDocumentTheme(next);
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const setTheme = (newTheme) => {
        const normalized = newTheme === 'dark' ? 'dark' : 'light';
        setThemeState(normalized);
        writeThemeStorage(normalized);
        applyDocumentTheme(normalized);
    };

    const toggleTheme = () => {
        const next = theme === 'dark' ? 'light' : 'dark';
        setTheme(next);
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme, setTheme, mounted }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
