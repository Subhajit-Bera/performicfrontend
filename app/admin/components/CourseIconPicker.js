"use client";
import React, { useMemo, useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import {
    COURSE_ICON_OPTIONS,
    ICON_CATEGORIES,
    getCourseIconOption,
    suggestIconForCourseName,
} from '../../components/courseIcons';

export default function CourseIconPicker({ value, onChange, courseName = '', entityLabel = 'Course' }) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');

    const selectedOption = getCourseIconOption(value);
    const SelectedIcon = selectedOption.icon;
    const suggestedName = useMemo(() => suggestIconForCourseName(courseName), [courseName]);
    const suggestedOption = suggestedName ? getCourseIconOption(suggestedName) : null;
    const isUnknownLegacy = Boolean(value && !COURSE_ICON_OPTIONS.some((opt) => opt.name === value));

    const filteredOptions = useMemo(() => {
        const q = search.trim().toLowerCase();
        return COURSE_ICON_OPTIONS.filter((option) => {
            if (category !== 'All' && option.category !== category) return false;
            if (!q) return true;
            return (
                option.label.toLowerCase().includes(q) ||
                option.name.toLowerCase().includes(q) ||
                option.category.toLowerCase().includes(q) ||
                option.keywords.includes(q)
            );
        });
    }, [search, category]);

    return (
        <div className="space-y-3 rounded-xl border border-secondary bg-secondary/15 p-3.5">
            {/* Live Preview + Smart Suggestion */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-brand-600/20 bg-brand-600/10 text-brand-600 dark:border-brand-400/25 dark:bg-brand-400/10 dark:text-brand-300">
                        <SelectedIcon size={22} />
                    </span>
                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-text">
                            {courseName.trim() || `${entityLabel} card preview`}
                        </p>
                        <p className="text-xs text-text-secondary">
                            Selected: <span className="font-medium text-text">{selectedOption.label}</span>
                            {isUnknownLegacy && ` (legacy value "${value}" shown as default)`}
                        </p>
                    </div>
                </div>

                {suggestedOption && suggestedOption.name !== value && (
                    <button
                        type="button"
                        onClick={() => onChange(suggestedOption.name)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-accent/40 bg-accent/10 px-2.5 py-1.5 text-xs font-semibold text-accent hover:bg-accent/20 transition-colors"
                    >
                        <Sparkles size={13} /> Suggest: {suggestedOption.label}
                    </button>
                )}
            </div>

            {/* Plain-English Search */}
            <div className="relative">
                <Search size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by topic (e.g. doctor, pharmacy, coding, mba, law, design)..."
                    aria-label={`Search ${entityLabel.toLowerCase()} icons`}
                    className="w-full rounded-lg border border-secondary bg-background py-2 pl-8 pr-3 text-xs text-text focus:border-accent focus:outline-none"
                />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Icon categories">
                {ICON_CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                            category === cat
                                ? 'bg-accent text-white'
                                : 'bg-secondary/60 text-text-secondary hover:text-text'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Visual Icon Grid */}
            {filteredOptions.length === 0 ? (
                <p className="py-4 text-center text-xs text-text-secondary">
                    No icons matched &ldquo;{search}&rdquo;. Try another keyword like &ldquo;science&rdquo;, &ldquo;health&rdquo;, or &ldquo;business&rdquo;.
                </p>
            ) : (
                <div className="grid max-h-56 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4">
                    {filteredOptions.map((option) => {
                        const Icon = option.icon;
                        const active = value === option.name;
                        return (
                            <button
                                key={option.name}
                                type="button"
                                onClick={() => onChange(option.name)}
                                aria-pressed={active}
                                title={option.label}
                                className={`flex flex-col items-center gap-1.5 rounded-lg border p-2.5 text-center transition-colors ${
                                    active
                                        ? 'border-accent bg-accent/15 text-accent'
                                        : 'border-secondary bg-background text-text-secondary hover:border-accent/50 hover:text-text'
                                }`}
                            >
                                <Icon size={20} />
                                <span className="line-clamp-1 text-[11px] font-medium leading-tight">
                                    {option.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
