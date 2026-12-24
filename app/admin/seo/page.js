"use client";
import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import {
    CheckCircle2, AlertTriangle, EyeOff, ExternalLink, Edit3, X,
    Search, CalendarCheck, Globe, ShieldCheck,
} from 'lucide-react';
import { brandedTitle, detailCopy } from '../../search/detailCopy';
import { site } from '../../search/site';
import { todayInIndia } from '../../search/calendar';
import api from '../../utils/api';
import { StatCardsSkeleton, TableSkeleton } from '../../components/Skeleton';

const SECTION_TABS = [
    { key: 'all', label: 'All' },
    { key: 'universities', label: 'Universities' },
    { key: 'courses', label: 'Courses' },
    { key: 'exams', label: 'Exams' },
];

const STATUS_OPTIONS = [
    { key: 'all', label: 'All statuses' },
    { key: 'missing', label: 'Missing SEO' },
    { key: 'unverified', label: 'Unverified source' },
    { key: 'overdue', label: 'Review overdue' },
    { key: 'noindexed', label: 'Noindexed' },
    { key: 'ready', label: 'Ready' },
];

const addMonthsIso = (isoDate, months) => {
    const base = new Date(`${isoDate}T00:00:00Z`);
    const day = base.getUTCDate();
    base.setUTCMonth(base.getUTCMonth() + months + 1, 0);
    base.setUTCDate(Math.min(day, base.getUTCDate()));
    return base.toISOString().slice(0, 10);
};

function StatusBadges({ flags }) {
    if (flags.noindexed) {
        return <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2.5 py-0.5 text-xs font-semibold text-red-600 dark:text-red-400"><EyeOff size={12} /> Noindex</span>;
    }
    if (flags.ready) {
        return <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400"><CheckCircle2 size={12} /> Ready</span>;
    }
    return (
        <div className="flex flex-wrap gap-1.5">
            {flags.placeholder && <span className="text-xs font-semibold text-red-600">Replace test content</span>}
            {flags.missingSeo && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                    <AlertTriangle size={11} /> SEO missing
                </span>
            )}
            {flags.unverified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/15 px-2 py-0.5 text-[11px] font-semibold text-text-secondary">
                    Unverified
                </span>
            )}
            {flags.overdue && (
                <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2 py-0.5 text-[11px] font-semibold text-red-600 dark:text-red-400">
                    Overdue
                </span>
            )}
        </div>
    );
}

export default function AdminSeoPage() {
    const [section, setSection] = useState('all');
    const [status, setStatus] = useState('all');
    const [search, setSearch] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [rows, setRows] = useState([]);
    const [summary, setSummary] = useState({ total: 0, ready: 0, missingSeo: 0, unverified: 0, overdue: 0, noindexed: 0 });
    const [loading, setLoading] = useState(true);
    const [apiError, setApiError] = useState('');
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState({
        seo_title: '',
        seo_description: '',
        source_url: '',
        verified_by: '',
        verified_at: '',
        next_review_at: '',
        academic_year: '',
        noindex: false,
    });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(search.trim()), 250);
        return () => clearTimeout(timer);
    }, [search]);

    const loadRecords = useCallback(async (signal) => {
        try {
            const params = new URLSearchParams({ section, status });
            if (debouncedSearch) params.set('search', debouncedSearch);
            const res = await api.get(`/admin/seo?${params.toString()}`, { signal });
            if (signal?.aborted) return;
            setRows(Array.isArray(res.data?.data) ? res.data.data : []);
            setSummary(res.data?.summary || { total: 0, ready: 0, missingSeo: 0, unverified: 0, overdue: 0, noindexed: 0 });
            setApiError('');
        } catch (err) {
            if (err?.name === 'CanceledError' || err?.code === 'ERR_CANCELED') return;
            const statusCode = err?.response?.status;
            if (statusCode === 404) {
                setApiError('SEO endpoint is not available on the connected API yet. Deploy the updated backend and run migration 0007_seo_metadata.sql.');
            } else {
                setApiError(err?.response?.data?.message || 'Failed to load SEO records.');
            }
        } finally {
            if (!signal?.aborted) setLoading(false);
        }
    }, [section, status, debouncedSearch]);

    useEffect(() => {
        const controller = new AbortController();
        Promise.resolve().then(() => loadRecords(controller.signal));
        return () => controller.abort();
    }, [loadRecords]);

    const openEditor = (row) => {
        setEditing(row);
        setForm({
            seo_title: row.seo_title || '',
            seo_description: row.seo_description || '',
            source_url: row.source_url || '',
            verified_by: row.verified_by || '',
            verified_at: row.verified_at || '',
            next_review_at: row.next_review_at || '',
            academic_year: row.academic_year || '',
            noindex: Boolean(row.noindex),
        });
    };

    const handleMarkVerifiedToday = () => {
        const today = todayInIndia();
        setForm((prev) => ({
            ...prev,
            verified_at: today,
            next_review_at: prev.next_review_at >= today ? prev.next_review_at : addMonthsIso(today, 6),
        }));
    };

    const handleSave = async (e) => {
        e.preventDefault();
        if (!editing) return;
        setSaving(true);
        try {
            await api.put(`/admin/seo/${editing.section}/${editing.id}`, form);
            toast.success(`Saved SEO settings for ${editing.name}`);
            setEditing(null);
            await loadRecords();
        } catch (err) {
            toast.error(err?.response?.data?.message || 'Could not save SEO settings.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="space-y-6">
                <div className="space-y-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-text">SEO &amp; Content Reviews</h1>
                    <p className="text-sm text-text-secondary">Loading catalogue SEO settings...</p>
                </div>
                <StatCardsSkeleton count={6} />
                <div className="surface overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <tbody>
                                <TableSkeleton rows={6} cols={5} />
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    }

    const preview = editing && detailCopy(editing.section, { ...editing, ...form });
    const previewTitle = preview && brandedTitle(preview.title);
    const previewDesc = preview?.description;
    const previewUrl = editing && site + '/' + editing.section + '/' + editing.slug;

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-text">SEO &amp; Content Reviews</h1>
                    <p className="mt-1 text-sm text-text-secondary">
                        Manage custom search titles, meta descriptions, official source verification, and indexing eligibility without code changes.
                    </p>
                </div>
                <Link href="/guides" target="_blank" className="btn-ghost btn-sm self-start sm:self-auto">
                    <Globe size={15} /> View Guides
                </Link>
            </div>

            {apiError && (
                <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-300">
                    {apiError}
                </div>
            )}

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {[
                    { label: 'Total Pages', value: summary.total, tone: 'text-text' },
                    { label: 'Ready', value: summary.ready, tone: 'text-emerald-600 dark:text-emerald-400' },
                    { label: 'Missing SEO', value: summary.missingSeo, tone: 'text-amber-600 dark:text-amber-400' },
                    { label: 'Unverified', value: summary.unverified, tone: 'text-text-secondary' },
                    { label: 'Overdue', value: summary.overdue, tone: 'text-red-600 dark:text-red-400' },
                    { label: 'Noindexed', value: summary.noindexed, tone: 'text-red-600 dark:text-red-400' },
                ].map((card) => (
                    <div key={card.label} className="surface p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-text-secondary">{card.label}</p>
                        <p className={`mt-1 font-display text-2xl font-bold ${card.tone}`}>{card.value}</p>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="surface p-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Catalogue section">
                    {SECTION_TABS.map((tab) => (
                        <button
                            key={tab.key}
                            type="button"
                            role="tab"
                            aria-selected={section === tab.key}
                            onClick={() => setSection(tab.key)}
                            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                                section === tab.key
                                    ? 'bg-[#0B417A] dark:bg-brand-500 text-white'
                                    : 'bg-secondary/40 text-text-secondary hover:bg-secondary/70 hover:text-text'
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                    <div className="relative flex-1 sm:w-64">
                        <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search name or slug..."
                            aria-label="Search catalogue records"
                            className="w-full rounded-lg border border-secondary bg-background py-2 pl-9 pr-3 text-sm text-text focus:border-accent focus:outline-none"
                        />
                    </div>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        aria-label="Filter by SEO status"
                        className="rounded-lg border border-secondary bg-background px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
                    >
                        {STATUS_OPTIONS.map((opt) => (
                            <option key={opt.key} value={opt.key}>{opt.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Records Table */}
            <div className="surface overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-secondary bg-ink-700/50 text-xs uppercase tracking-wider text-text-secondary">
                                <th className="p-3.5 font-semibold">Record</th>
                                <th className="p-3.5 font-semibold">Section</th>
                                <th className="p-3.5 font-semibold">Status</th>
                                <th className="p-3.5 font-semibold">Verified</th>
                                <th className="p-3.5 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary/70 text-sm">
                            {rows.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-text-secondary">
                                        No records match your current filter.
                                    </td>
                                </tr>
                            ) : (
                                rows.map((row) => (
                                    <tr key={`${row.section}-${row.id}`} className="hover:bg-secondary/20 transition-colors">
                                        <td className="p-3.5">
                                            <p className="font-semibold text-text">{row.name}</p>
                                            <p className="text-xs text-text-secondary">/{row.section}/{row.slug}</p>
                                            {row.seo_title && (
                                                <p className="mt-1 max-w-md truncate text-xs text-brand-600 dark:text-brand-300">
                                                    Title: {row.seo_title}
                                                </p>
                                            )}
                                        </td>
                                        <td className="p-3.5 capitalize text-text-secondary">{row.section}</td>
                                        <td className="p-3.5"><StatusBadges flags={row.flags} /></td>
                                        <td className="p-3.5 text-xs text-text-secondary">
                                            {row.verified_at ? (
                                                <div>
                                                    <p className="font-medium text-text">{row.verified_at}</p>
                                                    <p>{row.verified_by || '—'}</p>
                                                </div>
                                            ) : 'Not verified'}
                                        </td>
                                        <td className="p-3.5 text-right whitespace-nowrap">
                                            <div className="inline-flex items-center gap-2">
                                                <Link
                                                    href={`/${row.section}/${row.slug}`}
                                                    target="_blank"
                                                    className="btn-ghost btn-sm !px-2.5"
                                                    title="Open public page"
                                                >
                                                    <ExternalLink size={14} />
                                                </Link>
                                                <button
                                                    type="button"
                                                    onClick={() => openEditor(row)}
                                                    className="btn-primary btn-sm"
                                                >
                                                    <Edit3 size={14} /> Edit SEO
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Editor Modal */}
            {editing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="seo-modal-title">
                    <div className="surface relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-5 sm:p-6 shadow-2xl">
                        <div className="flex items-start justify-between gap-3 border-b border-secondary pb-4">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">{editing.section}</p>
                                <h2 id="seo-modal-title" className="mt-1 font-display text-xl font-bold text-text">{editing.name}</h2>
                            </div>
                            <button type="button" onClick={() => setEditing(null)} className="rounded-lg p-1.5 text-text-secondary hover:bg-secondary/50 hover:text-text" aria-label="Close editor">
                                <X size={19} />
                            </button>
                        </div>

                        {/* Live SERP Preview */}
                        <div className="mt-4 rounded-xl border border-secondary bg-background p-4">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-text-secondary">Search Result Preview</p>
                            <p className="mt-1.5 truncate text-xs text-emerald-700 dark:text-emerald-400">{previewUrl}</p>
                            <p className="mt-0.5 line-clamp-1 text-base font-semibold text-blue-700 dark:text-blue-400">{previewTitle}</p>
                            <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-text-secondary">{previewDesc}</p>
                        </div>

                        <form onSubmit={handleSave} className="mt-5 space-y-4">
                            <div>
                                <div className="flex items-center justify-between text-xs font-semibold text-text">
                                    <label htmlFor="seo-title">Custom SEO Title (optional)</label>
                                    <span className={form.seo_title.length > 65 ? 'text-amber-600' : 'text-text-secondary'}>{form.seo_title.length}/160</span>
                                </div>
                                <input
                                    id="seo-title"
                                    type="text"
                                    maxLength={160}
                                    value={form.seo_title}
                                    onChange={(e) => setForm((p) => ({ ...p, seo_title: e.target.value }))}
                                    placeholder="Leave blank to use automatic page title"
                                    className="mt-1 w-full rounded-lg border border-secondary bg-background px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
                                />
                            </div>

                            <div>
                                <div className="flex items-center justify-between text-xs font-semibold text-text">
                                    <label htmlFor="seo-desc">Meta Description (optional)</label>
                                    <span className={form.seo_description.length > 160 ? 'text-amber-600' : 'text-text-secondary'}>{form.seo_description.length}/320</span>
                                </div>
                                <textarea
                                    id="seo-desc"
                                    rows={3}
                                    maxLength={320}
                                    value={form.seo_description}
                                    onChange={(e) => setForm((p) => ({ ...p, seo_description: e.target.value }))}
                                    placeholder="Clear factual summary (aim for 120–160 characters)"
                                    className="mt-1 w-full rounded-lg border border-secondary bg-background px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="sm:col-span-2">
                                    <label htmlFor="seo-source" className="text-xs font-semibold text-text">Official Source URL (https://)</label>
                                    <input
                                        id="seo-source"
                                        type="url"
                                        value={form.source_url}
                                        onChange={(e) => setForm((p) => ({ ...p, source_url: e.target.value }))}
                                        placeholder="https://official-university-or-exam-site.in/notice"
                                        className="mt-1 w-full rounded-lg border border-secondary bg-background px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="seo-reviewer" className="text-xs font-semibold text-text">Verified By</label>
                                    <input
                                        id="seo-reviewer"
                                        type="text"
                                        maxLength={120}
                                        value={form.verified_by}
                                        onChange={(e) => setForm((p) => ({ ...p, verified_by: e.target.value }))}
                                        placeholder="Counsellor or editor name"
                                        className="mt-1 w-full rounded-lg border border-secondary bg-background px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="seo-year" className="text-xs font-semibold text-text">Academic Year</label>
                                    <input
                                        id="seo-year"
                                        type="text"
                                        maxLength={32}
                                        value={form.academic_year}
                                        onChange={(e) => setForm((p) => ({ ...p, academic_year: e.target.value }))}
                                        placeholder="2026-27"
                                        className="mt-1 w-full rounded-lg border border-secondary bg-background px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="seo-verified-at" className="text-xs font-semibold text-text">Verified Date</label>
                                    <input
                                        id="seo-verified-at"
                                        type="date"
                                        max={todayInIndia()}
                                        value={form.verified_at}
                                        onChange={(e) => setForm((p) => ({ ...p, verified_at: e.target.value }))}
                                        className="mt-1 w-full rounded-lg border border-secondary bg-background px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="seo-next-review" className="text-xs font-semibold text-text">Next Review Date</label>
                                    <input
                                        id="seo-next-review"
                                        type="date"
                                        min={form.verified_at || undefined}
                                        value={form.next_review_at}
                                        onChange={(e) => setForm((p) => ({ ...p, next_review_at: e.target.value }))}
                                        className="mt-1 w-full rounded-lg border border-secondary bg-background px-3 py-2 text-sm text-text focus:border-accent focus:outline-none"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-secondary p-3.5">
                                <label className="flex items-center gap-2.5 text-sm font-medium text-text cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={form.noindex}
                                        onChange={(e) => setForm((p) => ({ ...p, noindex: e.target.checked }))}
                                        className="h-4 w-4 rounded border-secondary accent-[#0B417A]"
                                    />
                                    Exclude this page from search engines (noindex)
                                </label>
                                <button type="button" onClick={handleMarkVerifiedToday} className="btn-ghost btn-sm">
                                    <CalendarCheck size={14} /> Verify today (+6 mo)
                                </button>
                            </div>

                            <div className="flex items-center justify-end gap-2.5 pt-2">
                                <button type="button" onClick={() => setEditing(null)} className="btn-ghost btn-md">Cancel</button>
                                <button type="submit" disabled={saving} className="btn-primary btn-md disabled:opacity-60">
                                    <ShieldCheck size={16} /> {saving ? 'Saving...' : 'Save SEO settings'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
