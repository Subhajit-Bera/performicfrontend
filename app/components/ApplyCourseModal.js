"use client";
import { measure } from '../search/events';
import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { X, Check, BookOpen, Clock, IndianRupee, Loader2, BadgeCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';

export function extractUniversityCourses(university) {
    if (!university) return [];
    const byKey = new Map();

    const offerings = Array.isArray(university.offerings) ? university.offerings : [];
    for (const o of offerings) {
        const name = String(o?.course_name || '').trim();
        if (!name) continue;
        const key = name.toLowerCase();
        const fee = String(o?.fee_display || (o?.fee_amount ? `Rs ${o.fee_amount}` : '')).trim();
        byKey.set(key, {
            name,
            duration: String(o?.duration || '').trim(),
            fee,
            courseOfferingId: o?.id ?? null,
        });
    }

    const coursesAndFees = Array.isArray(university.courses_and_fees) ? university.courses_and_fees : [];
    for (const row of coursesAndFees) {
        const name = String(row?.course || row?.course_name || row?.name || '').trim();
        if (!name) continue;
        const key = name.toLowerCase();
        const existing = byKey.get(key);
        const duration = String(row?.duration || existing?.duration || '').trim();
        const fee = String(row?.fees_per_year || row?.fees || row?.fee_display || existing?.fee || '').trim();
        byKey.set(key, {
            name,
            duration,
            fee,
            courseOfferingId: existing?.courseOfferingId ?? null,
        });
    }

    return Array.from(byKey.values());
}

export function ApplyCourseModal({ isOpen, onClose, university, courses, onConfirm, submitting }) {
    const { t } = useLanguage();
    const [selected, setSelected] = useState([]);

    useEffect(() => {
        if (!isOpen) return undefined;
        const id = requestAnimationFrame(() => setSelected([]));
        return () => cancelAnimationFrame(id);
    }, [isOpen, university?.id]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape' && !submitting) onClose();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, onClose, submitting]);

    if (!isOpen || typeof document === 'undefined') return null;

    const toggleCourse = (courseName) => {
        setSelected((prev) =>
            prev.includes(courseName) ? prev.filter((item) => item !== courseName) : [...prev, courseName]
        );
    };

    const toggleAll = () => {
        if (selected.length === courses.length) {
            setSelected([]);
        } else {
            setSelected(courses.map((c) => c.name));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (selected.length === 0 || submitting) return;
        const chosenItems = courses.filter((c) => selected.includes(c.name));
        onConfirm(chosenItems);
    };

    return createPortal(
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
            onClick={(e) => {
                e.stopPropagation();
                if (!submitting) onClose();
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-course-modal-title"
        >
            <div
                className="surface relative w-full max-w-lg overflow-hidden p-5 sm:p-6 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-4 border-b border-ink-600 pb-4">
                    <div className="min-w-0">
                        <span className="eyebrow mb-2">{t('applyModal.eyebrow')}</span>
                        <h2 id="apply-course-modal-title" className="font-display text-lg sm:text-xl font-bold text-text break-words">
                            {t('applyModal.title', { university: university?.name || '' })}
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm text-text-secondary">
                            {t('applyModal.subtitle')}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label={t('applyModal.cancel')}
                        className="rounded-lg p-1.5 text-text-secondary hover:bg-ink-700 hover:text-text transition-colors shrink-0"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="mt-4">
                    <div className="mb-3 flex items-center justify-between text-xs text-text-secondary">
                        <span>{t('applyModal.selectedCount', { selected: selected.length, total: courses.length })}</span>
                        {courses.length > 1 && (
                            <button
                                type="button"
                                onClick={toggleAll}
                                className="font-semibold text-brand-600 dark:text-brand-300 hover:underline"
                            >
                                {selected.length === courses.length ? t('applyModal.clearAll') : t('applyModal.selectAll')}
                            </button>
                        )}
                    </div>

                    <div className="max-h-[50vh] space-y-2.5 overflow-y-auto pr-1">
                        {courses.map((course) => {
                            const checked = selected.includes(course.name);
                            return (
                                <label
                                    key={course.name}
                                    className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                                        checked
                                            ? 'border-brand-600 bg-brand-600/[0.06] dark:border-brand-400 dark:bg-brand-400/10'
                                            : 'border-ink-600 bg-ink-700/40 hover:border-ink-500'
                                    }`}
                                >
                                    <input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={() => toggleCourse(course.name)}
                                        className="sr-only"
                                    />
                                    <span
                                        aria-hidden="true"
                                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                                            checked
                                                ? 'border-[#0B417A] bg-[#0B417A] text-white dark:border-brand-400 dark:bg-brand-500'
                                                : 'border-ink-500 bg-ink-800'
                                        }`}
                                    >
                                        {checked && <Check size={13} strokeWidth={3} />}
                                    </span>
                                    <div className="min-w-0 flex-1">
                                        <p className="font-display text-sm font-bold text-text break-words flex items-center gap-1.5">
                                            <BookOpen size={14} className="shrink-0 text-brand-600 dark:text-brand-300" />
                                            <span>{course.name}</span>
                                        </p>
                                        {(course.duration || course.fee) && (
                                            <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-text-secondary">
                                                {course.duration && (
                                                    <span className="inline-flex items-center gap-1">
                                                        <Clock size={12} /> {course.duration}
                                                    </span>
                                                )}
                                                {course.fee && (
                                                    <span className="inline-flex items-center gap-1">
                                                        <IndianRupee size={12} /> {course.fee}
                                                    </span>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </label>
                            );
                        })}
                    </div>

                    <div className="mt-5 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 border-t border-ink-600 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={submitting}
                            className="btn-ghost btn-md"
                        >
                            {t('applyModal.cancel')}
                        </button>
                        <button
                            type="submit"
                            disabled={selected.length === 0 || submitting}
                            className="btn-primary btn-md disabled:opacity-50 disabled:pointer-events-none"
                        >
                            {submitting ? <Loader2 size={16} className="animate-spin" /> : <BadgeCheck size={16} />}
                            <span>
                                {submitting
                                    ? t('applyModal.submitting')
                                    : selected.length > 0
                                        ? t('applyModal.applyCount', { count: selected.length })
                                        : t('applyModal.selectPrompt')}
                            </span>
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
}

export function useUniversityApply(university) {
    const { isAuthenticated, profileCompletion } = useAuth();
    const { t } = useLanguage();
    const router = useRouter();
    const [modalOpen, setModalOpen] = useState(false);
    const [modalCourses, setModalCourses] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [preparing, setPreparing] = useState(false);

    const submitApplication = useCallback(async (chosenCourses = []) => {
        if (!university?.id) return;
        const payload = { universityId: university.id };

        if (chosenCourses.length === 1) {
            payload.courseNames = [chosenCourses[0].name];
            if (chosenCourses[0].courseOfferingId) {
                payload.courseOfferingId = chosenCourses[0].courseOfferingId;
            }
        } else if (chosenCourses.length > 1) {
            payload.courseNames = chosenCourses.map((c) => c.name);
            const offeringIds = chosenCourses.map((c) => c.courseOfferingId).filter(Boolean);
            if (offeringIds.length > 0) {
                payload.courseOfferingIds = offeringIds;
            }
        }

        setSubmitting(true);
        const applyPromise = api.post('/users/apply', payload);
        toast.promise(applyPromise, {
            loading: t('applyModal.submittingToast', { university: university.name }),
            success:
                chosenCourses.length > 0
                    ? t('applyModal.successCourseToast', { courses: chosenCourses.map((c) => c.name).join(', ') })
                    : t('applyModal.successToast'),
            error: (err) => err.response?.data?.message || t('applyModal.errorToast'),
        });

        try {
            await applyPromise;
            measure('application_submitted');
            setModalOpen(false);
        } catch {
            // handled by toast.promise
        } finally {
            setSubmitting(false);
        }
    }, [university, t]);

    const handleApplyClick = useCallback(async (e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }
        if (!university) return;

        if (!isAuthenticated) {
            toast.error(t('applyModal.loginRequired'));
            router.push('/login');
            return;
        }
        if (profileCompletion < 100) {
            toast.info(t('applyModal.profileIncomplete'));
            router.push(`/profile?action=complete&redirect=/universities/${university.slug}`);
            return;
        }

        let courses = extractUniversityCourses(university);
        const hasLoadedCourseData =
            Array.isArray(university.courses_and_fees) || Array.isArray(university.offerings);

        if (courses.length === 0 && !hasLoadedCourseData && university.slug) {
            setPreparing(true);
            try {
                const { data } = await api.get(`/universities/${university.slug}`);
                courses = extractUniversityCourses(data);
            } catch {
                // fallback to applying directly if detail lookup fails
            } finally {
                setPreparing(false);
            }
        }

        // Single course or no listed courses: default-select and apply immediately without a prompt.
        if (courses.length <= 1) {
            await submitApplication(courses.slice(0, 1));
            return;
        }

        setModalCourses(courses);
        setModalOpen(true);
    }, [university, isAuthenticated, profileCompletion, router, submitApplication, t]);

    return {
        handleApplyClick,
        preparing,
        modalProps: {
            isOpen: modalOpen,
            onClose: () => setModalOpen(false),
            university,
            courses: modalCourses,
            onConfirm: submitApplication,
            submitting,
        },
    };
}
