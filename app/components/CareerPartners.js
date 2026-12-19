"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, ArrowUpRight } from 'lucide-react';
import api from '../utils/api';
import { SectionHeading, Reveal, Marquee } from './ui';
import { useLanguage } from '../context/LanguageContext';

function PartnerTile({ partner, exploreLabel }) {
    const city = partner.link_city_slug?.trim().toLowerCase();
    const stream = partner.link_stream_slug?.trim().toLowerCase();
    const destination = city && stream ? '/colleges/' + encodeURIComponent(city) + '/' + encodeURIComponent(stream)
        : stream ? '/universities?stream=' + encodeURIComponent(stream) : '/universities';
    return (
        <Link
            href={destination}
            className="group surface surface-hover flex w-[19rem] shrink-0 items-center gap-4 p-5"
        >
            <span className="flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-ink-600 bg-white p-2">
                <Image
                    src={partner.logo_url}
                    alt={partner.name}
                    width={96}
                    height={48}
                    unoptimized
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                />
            </span>
            <span className="min-w-0">
                <span className="flex items-center gap-1.5 font-display text-base font-bold text-text">
                    <MapPin size={14} className="shrink-0 text-[#C2590F] dark:text-amber-400" /> {partner.location}
                </span>
                <span className="mt-1 block truncate text-xs text-text-secondary">{partner.featured_text}</span>
                <span className="mt-2 flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
                    {exploreLabel} <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
            </span>
        </Link>
    );
}

function PartnerSkeletonTile() {
    return (
        <div className="surface flex w-[18.5rem] shrink-0 items-center gap-4 p-5 animate-pulse">
            <div className="h-16 w-24 shrink-0 rounded-lg bg-ink-700" />
            <div className="flex-1 space-y-2">
                <div className="h-4 w-2/3 rounded bg-ink-700" />
                <div className="h-3 w-full rounded bg-ink-700/70" />
                <div className="h-3 w-1/3 rounded bg-ink-700/70" />
            </div>
        </div>
    );
}

export default function CareerPartners({ initial }) {
    const { t } = useLanguage();
    const [partners, setPartners] = useState(initial ?? []);
    const [loading, setLoading] = useState(!initial);

    const CITIES = [
        { name: t('partners.cityChennaiName'), slug: 'chennai', note: t('partners.cityChennaiNote') },
        { name: t('partners.cityBangaloreName'), slug: 'bangalore', note: t('partners.cityBangaloreNote') },
        { name: t('partners.cityKolkataName'), slug: 'kolkata', note: t('partners.cityKolkataNote') },
    ];

    useEffect(() => {
        if (initial) return;
        let alive = true;
        api.get('/partners')
            .then((res) => alive && setPartners(res.data))
            .catch(() => { })
            .finally(() => alive && setLoading(false));
        return () => { alive = false; };
    }, [initial]);

    return (
        <section id="partners" className="relative overflow-hidden py-20 md:py-24">
            <div className="container relative mx-auto px-5 sm:px-6">
                <SectionHeading
                    eyebrow={t('partners.eyebrow')}
                    title={t('partners.title')}
                    highlight={t('partners.highlight')}
                />
            </div>

            <Reveal delay={0.1} className="mt-12">
                {loading ? (
                    <div className="flex gap-4 overflow-hidden px-5 sm:px-6">
                        {[0, 1, 2, 3].map((i) => <PartnerSkeletonTile key={i} />)}
                    </div>
                ) : partners.length > 0 ? (
                    <Marquee duration={80}>
                        {partners.map((p) => <PartnerTile key={p.id} partner={p} exploreLabel={t('partners.explore')} />)}
                    </Marquee>
                ) : (
                    <div className="container mx-auto px-6">
                        <div className="surface p-8 text-center text-sm text-text-secondary">
                            {t('partners.refreshingMessage')}
                        </div>
                    </div>
                )}
            </Reveal>

            <div className="container relative mx-auto mt-12 px-5 sm:px-6">
                <div className="grid gap-4 sm:grid-cols-3">
                    {CITIES.map((city, i) => (
                        <Reveal key={city.slug} delay={i * 0.1}>
                            <Link
                                href={`/universities?city=${city.slug}`}
                                className="group surface surface-hover flex items-center justify-between px-5 py-4"
                            >
                                <span>
                                    <span className="block font-display text-base font-bold text-text">{city.name}</span>
                                    <span className="block text-xs text-text-secondary">{city.note}</span>
                                </span>
                                <ArrowUpRight size={17} className="text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-600 dark:group-hover:text-brand-300" />
                            </Link>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}