"use client";
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Image from 'next/image';
import { Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { isR2AssetUrl } from '../utils/media';

export default function CampusGallery({ galleryImages = [], heroImage = null, universityName = 'Campus' }) {
    const { t } = useLanguage();
    const [activeIndex, setActiveIndex] = useState(null);
    const [failedUrls, setFailedUrls] = useState(() => new Set());

    const photos = useMemo(() => {
        const list = [];
        const seen = new Set();

        const pushItem = (raw) => {
            const url = typeof raw === 'string' ? raw.trim() : raw?.url?.trim();
            if (!url || seen.has(url) || failedUrls.has(url)) return;
            seen.add(url);
            list.push({
                url,
                caption: (typeof raw === 'object' && raw?.caption) ? raw.caption : `${universityName} Campus`,
            });
        };

        if (Array.isArray(galleryImages)) {
            galleryImages.forEach(pushItem);
        }
        if (list.length === 0 && heroImage) {
            pushItem({ url: heroImage, caption: `${universityName} Main Campus` });
        }
        return list;
    }, [galleryImages, heroImage, universityName, failedUrls]);

    const markFailed = (url) => {
        setFailedUrls((prev) => {
            const next = new Set(prev);
            next.add(url);
            return next;
        });
    };

    const closeModal = useCallback(() => setActiveIndex(null), []);

    const showPrev = useCallback(() => {
        setActiveIndex((prev) => (prev === null || photos.length === 0 ? null : (prev - 1 + photos.length) % photos.length));
    }, [photos.length]);

    const showNext = useCallback(() => {
        setActiveIndex((prev) => (prev === null || photos.length === 0 ? null : (prev + 1) % photos.length));
    }, [photos.length]);

    useEffect(() => {
        if (activeIndex === null) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') closeModal();
            else if (e.key === 'ArrowLeft') showPrev();
            else if (e.key === 'ArrowRight') showNext();
        };
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [activeIndex, closeModal, showPrev, showNext]);

    if (photos.length === 0) {
        return null;
    }

    const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

    return (
        <section className="surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-text flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-brand-600/15 bg-brand-600/[0.07] text-brand-600 dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-300">
                            <Camera size={18} />
                        </span>
                        {t('gallery.title')}
                    </h2>
                    <p className="mt-1 text-xs text-text-secondary">
                        {t('gallery.photoCount', {
                            count: photos.length,
                            unit: photos.length === 1 ? t('gallery.photoSingular') : t('gallery.photoPlural'),
                        })}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                {photos.map((photo, idx) => (
                    <button
                        key={photo.url}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`group relative overflow-hidden rounded-lg border border-ink-600 bg-ink-700 text-left focus:outline-none focus:ring-2 focus:ring-brand-600 ${
                            idx === 0 && photos.length >= 3 ? 'sm:col-span-2 aspect-[16/9] sm:aspect-[16/9]' : 'aspect-[16/10]'
                        }`}
                    >
                        <Image
                            src={photo.url}
                            alt={photo.caption}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            unoptimized={isR2AssetUrl(photo.url)}
                            style={{ objectFit: 'cover' }}
                            onError={() => markFailed(photo.url)}
                            className="transition-transform duration-500 ease-premium group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95" />
                        <span className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-md bg-black/55 text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 backdrop-blur-sm">
                            <Expand size={14} />
                        </span>
                        <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2">
                            <p className="truncate text-xs font-medium text-white drop-shadow-sm">{photo.caption}</p>
                            <span className="shrink-0 rounded bg-black/50 px-1.5 py-0.5 text-[10px] font-semibold text-white/90">
                                {idx + 1}/{photos.length}
                            </span>
                        </div>
                    </button>
                ))}
            </div>

            <AnimatePresence>
                {activePhoto && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeModal}
                        className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm"
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${universityName} gallery image viewer`}
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="relative flex w-full max-w-4xl flex-col gap-3"
                        >
                            <div className="flex items-center justify-between text-white">
                                <div className="min-w-0">
                                    <p className="truncate font-display text-sm sm:text-base font-semibold">{activePhoto.caption}</p>
                                    <p className="text-xs text-white/70">
                                        Photo {activeIndex + 1} of {photos.length}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    aria-label="Close gallery"
                                    className="rounded-lg border border-white/20 bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 bg-black">
                                <Image
                                    src={activePhoto.url}
                                    alt={activePhoto.caption}
                                    fill
                                    sizes="90vw"
                                    unoptimized={isR2AssetUrl(activePhoto.url)}
                                    style={{ objectFit: 'contain' }}
                                    priority
                                />
                                {photos.length > 1 && (
                                    <>
                                        <button
                                            type="button"
                                            onClick={showPrev}
                                            aria-label="Previous photo"
                                            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2.5 text-white transition-colors hover:bg-black/85"
                                        >
                                            <ChevronLeft size={20} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={showNext}
                                            aria-label="Next photo"
                                            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-black/60 p-2.5 text-white transition-colors hover:bg-black/85"
                                        >
                                            <ChevronRight size={20} />
                                        </button>
                                    </>
                                )}
                            </div>

                            {photos.length > 1 && (
                                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                                    {photos.map((thumb, idx) => (
                                        <button
                                            key={thumb.url}
                                            type="button"
                                            onClick={() => setActiveIndex(idx)}
                                            className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md border-2 transition-all ${
                                                idx === activeIndex ? 'border-white opacity-100' : 'border-transparent opacity-55 hover:opacity-90'
                                            }`}
                                        >
                                            <Image
                                                src={thumb.url}
                                                alt={thumb.caption}
                                                fill
                                                sizes="80px"
                                                unoptimized={isR2AssetUrl(thumb.url)}
                                                style={{ objectFit: 'cover' }}
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
