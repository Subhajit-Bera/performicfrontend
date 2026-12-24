"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Star, MapPin, ArrowUpRight, BadgeCheck, Loader2 } from 'lucide-react';
import { ApplyCourseModal, useUniversityApply } from './ApplyCourseModal';
import { useLanguage } from '../context/LanguageContext';
import { isR2AssetUrl } from '../utils/media';

const MONOGRAM_TONES = [
    'bg-[#0B417A]',
    'bg-[#1E293B]',
    'bg-[#14532D]',
    'bg-[#7F1D1D]',
];

export default function UniversityCard({ university }) {
    const { t, translateLabel } = useLanguage();
    const [imageFailed, setImageFailed] = useState(false);
    const { handleApplyClick, preparing, modalProps } = useUniversityApply(university);

    const tone = MONOGRAM_TONES[university.id % MONOGRAM_TONES.length];
    const initials = university.name
        .split(/\s+/)
        .filter((w) => /^[A-Za-z]/.test(w))
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('');
    const location = (university.location || '').replace(/^\s+/, '').replace(/,/g, ', ');
    const showImage = university.image_url && !imageFailed;

    return (
        <article className="group surface flex h-full flex-col overflow-hidden transition-colors duration-200 hover:border-brand-600/40 dark:hover:border-brand-400/50">
            <Link href={`/universities/${university.slug}`} className="flex h-full flex-col">
                <div className="relative h-36 overflow-hidden">
                    {showImage ? (
                        <Image
                            src={university.image_url}
                            alt={university.name}
                            fill
                            sizes="(max-width: 768px) 75vw, 330px"
                            unoptimized={isR2AssetUrl(university.image_url)}
                            style={{ objectFit: 'cover' }}
                            onError={() => setImageFailed(true)}
                        />
                    ) : (
                        <div className={`flex h-full w-full items-center justify-center ${tone}`}>
                            <span className="font-display text-4xl font-extrabold tracking-tight text-white/95">{initials || 'PU'}</span>
                        </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                    {university.admission_open && (
                        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-[#9F1239]/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                            {t('card.admissionOpen', { year: university.admission_year })}
                        </span>
                    )}
                    {Number(university.rating) > 0 && <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-black/10 bg-white/95 px-2 py-0.5 text-xs font-bold text-[#111827] shadow-sm">
                        <Star size={11} className="fill-[#D97706] text-[#D97706]" /> {university.rating}
                    </span>}
                </div>

                <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-2 font-display text-[15px] font-bold leading-snug text-text transition-colors duration-200 group-hover:text-brand-600 dark:group-hover:text-brand-300">
                        {university.name}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-xs text-text-secondary">
                        <MapPin size={13} className="shrink-0 text-brand-600 dark:text-brand-400" />
                        <span className="truncate">{location || t('card.locationFallback')}</span>
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {(university.streams || []).slice(0, 3).map((stream) => (
                            <span key={stream} className="rounded border border-ink-600 bg-ink-700/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-text-secondary">
                                {translateLabel('stream', stream)}
                            </span>
                        ))}
                    </div>

                    <div className="mt-auto flex items-center gap-2 pt-3.5">
                        <span className="btn-ghost btn-sm flex-1 !py-1.5 !px-2.5 text-xs whitespace-nowrap justify-center">
                            {t('card.details')} <ArrowUpRight size={13} className="shrink-0" />
                        </span>
                        {university.admission_open !== false && <button
                            onClick={handleApplyClick}
                            disabled={preparing}
                            className="btn-primary btn-sm flex-1 !py-1.5 !px-2.5 text-xs whitespace-nowrap justify-center disabled:opacity-60"
                        >
                            {preparing ? <Loader2 size={14} className="shrink-0 animate-spin" /> : <BadgeCheck size={14} className="shrink-0" />}
                            <span>{t('card.applyNow')}</span>
                        </button>}
                    </div>
                </div>
            </Link>
            <ApplyCourseModal {...modalProps} />
        </article>
    );
}