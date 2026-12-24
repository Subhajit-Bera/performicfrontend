"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { localPath } from '../search/site';
import { usePathname } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import {
    User, LogOut, Menu, X, LayoutDashboard, ChevronDown, Briefcase,
    GraduationCap, Stethoscope, FlaskConical, CalendarCheck, ArrowUpRight, Sparkles,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../utils/api';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';

const EASE = [0.22, 1, 0.36, 1];

const STREAM_ICONS = {
    engineering: FlaskConical,
    medical: Stethoscope,
    pharmacy: FlaskConical,
};

function Logo({ compact = false }) {
    const { language } = useLanguage();
    return (
        <Link href={localPath('/', language)} aria-label="PerFormic home" className="group flex items-center">
            <span className="transition-transform duration-300 ease-premium group-hover:scale-[1.02] dark:rounded-lg dark:bg-white/95 dark:px-2.5 dark:py-1">
                <Image
                    src="/Logo.png"
                    alt="PerFormic Consultancy Services"
                    width={compact ? 118 : 148}
                    height={compact ? 38 : 48}
                    priority
                    className="h-auto w-auto"
                    style={{ height: compact ? 30 : 38, width: 'auto' }}
                />
            </span>
        </Link>
    );
}

function ProfileProgressCircle({ percentage }) {
    const radius = 16;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;
    return (
        <svg className="h-10 w-10 -rotate-90" viewBox="0 0 40 40" aria-hidden="true">
            <circle className="text-ink-600" strokeWidth="3.5" stroke="currentColor" fill="transparent" r={radius} cx="20" cy="20" />
            <motion.circle
                className="text-brand-600 dark:text-brand-400"
                strokeWidth="3.5"
                strokeDasharray={circumference}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r={radius}
                cx="20"
                cy="20"
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 1.1, ease: EASE }}
            />
        </svg>
    );
}

function UniversitiesMenu({ streams, onNavigate, t, translateLabel }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="absolute left-1/2 top-full z-50 mt-3 w-[30rem] -translate-x-1/2"
        >
            <div className="surface overflow-hidden !rounded-xl p-2 shadow-lift">
                <div className="grid grid-cols-2 gap-1">
                    <Link href="/top-universities" onClick={onNavigate} className="group col-span-2 flex items-center justify-between rounded-lg bg-[#0B417A] dark:bg-[#2F74D0] px-4 py-3 text-white transition-colors duration-200 hover:bg-[#082F59] dark:hover:bg-[#2563EB]">
                        <span className="flex items-center gap-2.5">
                            <Sparkles size={17} className="text-amber-300" />
                            <span>
                                <span className="block text-sm font-bold">{t('nav.topUniversities2026')}</span>
                                <span className="block text-[11px] text-white/80">{t('nav.topUniversitiesTagline')}</span>
                            </span>
                        </span>
                        <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                    <Link href="/universities" onClick={onNavigate} className="col-span-2 flex items-center justify-between rounded-lg px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-ink-700/70">
                        {t('nav.browseFullCatalogue')}
                        <ArrowUpRight size={15} className="text-muted" />
                    </Link>
                    <div className="col-span-2 my-1 h-px bg-ink-600" />
                    {streams.map((stream) => {
                        const Icon = STREAM_ICONS[stream.slug] || GraduationCap;
                        return (
                            <Link
                                key={stream.id}
                                href={`/universities?stream=${stream.slug}`}
                                onClick={onNavigate}
                                className="group flex items-center gap-3 rounded-lg px-3.5 py-2.5 transition-colors hover:bg-ink-700/70"
                            >
                                <span className="flex h-8 w-8 items-center justify-center rounded-md border border-ink-600 bg-ink-700/70 text-brand-600 dark:text-brand-300 transition-colors group-hover:border-brand-600/40 group-hover:bg-brand-600 group-hover:text-white dark:group-hover:bg-brand-500">
                                    <Icon size={15} />
                                </span>
                                <span className="text-sm font-medium text-text-secondary transition-colors group-hover:text-text">
                                    {translateLabel('stream', stream.name)}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );
}

function Underline({ active }) {
    return (
        <span
            className={`pointer-events-none absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-[#0B417A] dark:bg-[#4F8CE6] transition-opacity duration-300 ${
                active ? 'opacity-100' : 'opacity-0'
            }`}
        />
    );
}

export default function Header() {
    const { isAuthenticated, user, logout, profileCompletion } = useAuth();
    const { t, translateLabel, language } = useLanguage();
    const path = usePathname();
    const pathname = path.replace(/^\/(bn|hi)(?=\/|$)/, '') || '/';
    const localized = href => href.startsWith('/#') ? localPath('/', language) + href.slice(1) : localPath(href, language);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobileUniMenuOpen, setIsMobileUniMenuOpen] = useState(false);
    const [uniMenuOpen, setUniMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [streams, setStreams] = useState([]);
    const closeTimer = useRef(null);

    useEffect(() => {
        api.get('/streams').then((res) => setStreams(res.data)).catch(() => {});
    }, []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const id = requestAnimationFrame(() => {
            setIsMenuOpen(false);
            setUniMenuOpen(false);
        });
        return () => cancelAnimationFrame(id);
    }, [pathname]);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [isMenuOpen]);

    useEffect(() => {
        if (pathname !== '/') {
            const id = requestAnimationFrame(() => setActiveSection(''));
            return () => cancelAnimationFrame(id);
        }
        const ids = ['universities', 'exams', 'careers', 'partners', 'faq'];
        const attach = () => {
            const observer = new IntersectionObserver(
                (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(`#${e.target.id}`); }),
                { rootMargin: '-40% 0px -55% 0px' }
            );
            ids.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
            return observer;
        };
        let observer = attach();
        const retry = setTimeout(() => { observer.disconnect(); observer = attach(); }, 900);
        return () => { clearTimeout(retry); observer.disconnect(); };
    }, [pathname]);

    const openMenu = () => { clearTimeout(closeTimer.current); setUniMenuOpen(true); };
    const scheduleClose = () => { closeTimer.current = setTimeout(() => setUniMenuOpen(false), 140); };
    const closeMobileMenu = () => { setIsMenuOpen(false); setIsMobileUniMenuOpen(false); };

    const isActive = (href) => {
        if (href.startsWith('/#')) return pathname === '/' && activeSection === href.slice(1);
        if (href === '/') return pathname === '/' && !activeSection;
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    const navClass = (href) =>
        `relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-300 ${
            isActive(href) ? 'text-text' : 'text-text-secondary hover:text-text'
        }`;

    const desktopLinks = (
        <>
            <Link href={localized("/")} className={navClass('/')}>{t('nav.home')}<Underline active={isActive('/')} /></Link>
            <div className="relative" onMouseEnter={openMenu} onMouseLeave={scheduleClose}>
                <button
                    type="button"
                    onClick={() => setUniMenuOpen((v) => !v)}
                    aria-expanded={uniMenuOpen}
                    className={`${navClass('/universities')} flex items-center gap-1`}
                >
                    {t('nav.universities')}
                    <ChevronDown size={15} className={`transition-transform duration-300 ${uniMenuOpen ? 'rotate-180' : ''}`} />
                    <Underline active={isActive('/universities')} />
                </button>
                <AnimatePresence>
                    {uniMenuOpen && <UniversitiesMenu streams={streams} onNavigate={() => setUniMenuOpen(false)} t={t} translateLabel={translateLabel} />}
                </AnimatePresence>
            </div>
            <Link href={localized("/#exams")} className={navClass('/#exams')}>{t('nav.exams')}<Underline active={isActive('/#exams')} /></Link>
            <Link href={localized("/#careers")} className={navClass('/#careers')}>{t('nav.careers')}<Underline active={isActive('/#careers')} /></Link>
            <Link href={localized("/guides")} className={navClass('/guides')}>{t('nav.guides')}<Underline active={isActive('/guides')} /></Link>
            <Link href={localized("/contact")} className={navClass('/contact')}>{t('nav.contact')}<Underline active={isActive('/contact')} /></Link>
            {isAuthenticated && user?.role === 'admin' && (
                <Link href="/admin" className={`${navClass('/admin')} flex items-center gap-1.5`}>
                    <LayoutDashboard size={15} /> {t('nav.admin')}
                </Link>
            )}
            {isAuthenticated && user?.role === 'agent' && (
                <Link href="/agent" className={`${navClass('/agent')} flex items-center gap-1.5`}>
                    <Briefcase size={15} /> {t('nav.agent')}
                </Link>
            )}
        </>
    );

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-premium ${
                    scrolled
                        ? 'border-b border-ink-600 bg-ink-800/95 shadow-card backdrop-blur-md'
                        : 'border-b border-transparent bg-ink-900/75 dark:bg-ink-950/75 backdrop-blur-sm'
                }`}
            >
                <div className={`container mx-auto flex items-center justify-between gap-4 px-5 transition-all duration-300 sm:px-6 ${scrolled ? 'py-2.5' : 'py-3.5'}`}>
                    <Logo compact={scrolled} />

                    <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">{desktopLinks}</nav>

                    <div className="flex items-center gap-2">
                        <LanguageToggle className="hidden sm:block" />
                        <ThemeToggle className="hidden sm:inline-flex" />
                        <Link
                            href="/book-appointment"
                            className="btn btn-sm hidden md:inline-flex border border-amber-700/25 bg-amber-50/90 text-[#9A3412] hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300 dark:hover:bg-amber-500/20"
                        >
                            <CalendarCheck size={15} /> {t('nav.bookSession')}
                        </Link>
                        {isAuthenticated ? (
                            <div className="flex items-center gap-2">
                                <Link href="/profile" aria-label={`Profile ${profileCompletion}% complete`} className="relative flex items-center justify-center rounded-full transition-transform duration-300 hover:scale-105">
                                    <ProfileProgressCircle percentage={profileCompletion} />
                                    <User className="absolute text-text" size={16} />
                                </Link>
                                <button onClick={logout} aria-label={t('nav.signOut')} className="hidden rounded-lg p-2 text-text-secondary transition-colors hover:bg-rose/10 hover:text-rose-soft md:flex">
                                    <LogOut size={17} />
                                </button>
                            </div>
                        ) : (
                            <div className="hidden items-center gap-1.5 md:flex">
                                <Link href="/login" className="btn-ghost btn-sm">{t('nav.login')}</Link>
                                <Link href="/register" className="btn-primary btn-sm">{t('nav.signUp')}</Link>
                            </div>
                        )}
                        <button
                            onClick={() => setIsMenuOpen(true)}
                            aria-label={t('nav.openMenu')}
                            className="rounded-lg border border-ink-600 bg-ink-800 p-2 text-text transition-colors hover:border-brand-600/50 lg:hidden"
                        >
                            <Menu size={19} />
                        </button>
                    </div>
                </div>
            </header>

            <AnimatePresence>
                {isMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={closeMobileMenu}
                            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
                        />
                        <motion.aside
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className="fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm flex-col border-l border-ink-600 bg-ink-800 lg:hidden shadow-2xl"
                            role="dialog"
                            aria-label="Menu"
                        >
                            <div className="flex items-center justify-between border-b border-ink-600 px-5 py-4">
                                <Logo compact />
                                <div className="flex items-center gap-2">
                                    <LanguageToggle align="right" />
                                    <ThemeToggle />
                                    <button onClick={closeMobileMenu} aria-label={t('nav.closeMenu')} className="rounded-lg border border-ink-600 p-2 text-text-secondary transition-colors hover:text-text">
                                        <X size={18} />
                                    </button>
                                </div>
                            </div>

                            <nav className="flex-1 overflow-y-auto px-5 py-5" aria-label="Mobile">
                                <motion.div
                                    initial="hidden"
                                    animate="show"
                                    variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } } }}
                                    className="flex flex-col gap-1"
                                >
                                    {[
                                        { href: '/', label: t('nav.home') },
                                        { href: '/#exams', label: t('nav.exams') },
                                        { href: '/#careers', label: t('nav.careerOptions') },
                                        { href: '/guides', label: t('nav.guides') },
                                        { href: '/#partners', label: t('nav.partnerCampuses') },
                                        { href: '/#faq', label: t('nav.faq') },
                                        { href: '/contact', label: t('nav.contact') },
                                    ].map((item) => (
                                        <motion.div key={item.href} variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }}>
                                            <Link href={localized(item.href)} onClick={closeMobileMenu} className="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-text-secondary transition-colors hover:bg-ink-700 hover:text-text">
                                                {item.label}
                                                <ArrowUpRight size={15} className="text-muted" />
                                            </Link>
                                        </motion.div>
                                    ))}

                                    <motion.div variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }}>
                                        <button
                                            onClick={() => setIsMobileUniMenuOpen((v) => !v)}
                                            aria-expanded={isMobileUniMenuOpen}
                                            className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-text-secondary transition-colors hover:bg-ink-700 hover:text-text"
                                        >
                                            {t('nav.universities')}
                                            <ChevronDown size={17} className={`transition-transform duration-300 ${isMobileUniMenuOpen ? 'rotate-180' : ''}`} />
                                        </button>
                                        <AnimatePresence>
                                            {isMobileUniMenuOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3, ease: EASE }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="ml-3 flex flex-col gap-0.5 border-l border-ink-600 pl-4 py-1">
                                                        <Link href="/top-universities" onClick={closeMobileMenu} className="rounded-lg px-2 py-2 text-sm font-semibold text-brand-600 dark:text-brand-300 transition-colors hover:bg-ink-700">{t('nav.topUniversities')}</Link>
                                                        <Link href="/universities" onClick={closeMobileMenu} className="rounded-lg px-2 py-2 text-sm text-text-secondary transition-colors hover:bg-ink-700 hover:text-text">{t('nav.allUniversities')}</Link>
                                                        {streams.map((s) => (
                                                            <Link key={s.id} href={`/universities?stream=${s.slug}`} onClick={closeMobileMenu} className="rounded-lg px-2 py-2 text-sm text-text-secondary transition-colors hover:bg-ink-700 hover:text-text">
                                                                {translateLabel('stream', s.name)}
                                                            </Link>
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>

                                    {isAuthenticated && user?.role === 'admin' && (
                                        <motion.div variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }}>
                                            <Link href="/admin" onClick={closeMobileMenu} className="flex items-center gap-2 rounded-lg px-3 py-3 text-base font-medium text-text-secondary hover:bg-ink-700 hover:text-text">
                                                <LayoutDashboard size={17} /> {t('nav.adminDashboard')}
                                            </Link>
                                        </motion.div>
                                    )}
                                    {isAuthenticated && user?.role === 'agent' && (
                                        <motion.div variants={{ hidden: { opacity: 0, x: 24 }, show: { opacity: 1, x: 0 } }}>
                                            <Link href="/agent" onClick={closeMobileMenu} className="flex items-center gap-2 rounded-lg px-3 py-3 text-base font-medium text-text-secondary hover:bg-ink-700 hover:text-text">
                                                <Briefcase size={17} /> {t('nav.agentDashboard')}
                                            </Link>
                                        </motion.div>
                                    )}
                                </motion.div>
                            </nav>

                            <div className="border-t border-ink-600 px-5 py-4">
                                <Link href="/book-appointment" onClick={closeMobileMenu} className="btn-gold btn-md w-full">
                                    <CalendarCheck size={16} /> {t('nav.bookSession')}
                                </Link>
                                {isAuthenticated ? (
                                    <button onClick={() => { closeMobileMenu(); logout(); }} className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-lg border border-ink-600 py-2.5 text-sm text-text-secondary transition-colors hover:border-rose/40 hover:text-rose">
                                        <LogOut size={15} /> {t('nav.signOut')}
                                    </button>
                                ) : (
                                    <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                                        <Link href="/login" onClick={closeMobileMenu} className="btn-ghost btn-md">{t('nav.login')}</Link>
                                        <Link href="/register" onClick={closeMobileMenu} className="btn-primary btn-md">{t('nav.signUp')}</Link>
                                    </div>
                                )}
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}