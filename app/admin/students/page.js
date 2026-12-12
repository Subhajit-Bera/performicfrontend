"use client";
import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import api from '../../utils/api';
import { Eye, Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { TableSkeleton } from '@/app/components/Skeleton';

export default function ManageStudentsPage() {
    const [students, setStudents] = useState([]);
    const [meta, setMeta] = useState({ page: 1, limit: 25, total: 0, totalPages: 1 });
    const [searchInput, setSearchInput] = useState('');
    const [search, setSearch] = useState('');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(searchInput.trim());
            setPage(1);
        }, 250);
        return () => clearTimeout(timer);
    }, [searchInput]);

    const fetchStudents = useCallback(() => {
        setLoading(true);
        setError(null);
        api.get('/admin/students', {
            params: {
                page,
                limit: 25,
                ...(search ? { search } : {}),
            },
        })
            .then((res) => {
                const payload = res.data;
                setStudents(Array.isArray(payload?.data) ? payload.data : (Array.isArray(payload) ? payload : []));
                if (payload?.meta) setMeta(payload.meta);
            })
            .catch((err) => setError(err.response?.data?.message || 'Could not load students.'))
            .finally(() => setLoading(false));
    }, [page, search]);

    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Manage Students</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        Registered students ({meta.total}) — view full profiles, counselling sessions, and applications.
                    </p>
                </div>
                <div className="relative w-full sm:w-72">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" />
                    <input
                        type="text"
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        placeholder="Search name, email, phone, state..."
                        aria-label="Search students"
                        className="w-full bg-primary border border-secondary rounded-lg pl-9 pr-8 py-2 text-sm text-text focus:outline-none focus:border-accent"
                    />
                    {searchInput && (
                        <button
                            type="button"
                            onClick={() => setSearchInput('')}
                            aria-label="Clear search"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text"
                        >
                            <X size={15} />
                        </button>
                    )}
                </div>
            </div>

            {error && (
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
                    <span role="alert">{error}</span>
                    <button
                        type="button"
                        onClick={fetchStudents}
                        className="rounded-md bg-red-500/20 px-3 py-1.5 font-semibold text-red-200 hover:bg-red-500/30"
                    >
                        Retry
                    </button>
                </div>
            )}

            <div className="bg-primary border border-secondary rounded-xl overflow-x-auto shadow-sm">
                <table className="w-full text-left text-sm min-w-[780px]">
                    <thead className="bg-secondary/50">
                        <tr>
                            <th className="p-4 font-semibold">Student</th>
                            <th className="p-4 font-semibold">Phone</th>
                            <th className="p-4 font-semibold">Stream</th>
                            <th className="p-4 font-semibold">Profile</th>
                            <th className="p-4 font-semibold text-center">Applications</th>
                            <th className="p-4 font-semibold text-center">Sessions</th>
                            <th className="p-4 font-semibold text-right">Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <TableSkeleton rows={6} cols={7} colWidths={['26%', '15%', '15%', '12%', '11%', '11%', '10%']} />
                        ) : students.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center p-8 text-text-secondary">
                                    {search ? 'No students match your search.' : 'No registered students found yet.'}
                                </td>
                            </tr>
                        ) : (
                            students.map((student) => {
                                const streamLabel =
                                    student.choice_of_stream === 'Other'
                                        ? student.choice_of_stream_other || 'Other'
                                        : student.choice_of_stream || 'N/A';
                                return (
                                    <tr key={student.id} className="border-b border-secondary last:border-b-0 hover:bg-secondary/20 transition-colors">
                                        <td className="p-4">
                                            <p className="font-semibold text-text">{student.full_name}</p>
                                            <p className="text-xs text-text-secondary">{student.email}</p>
                                        </td>
                                        <td className="p-4 text-text-secondary whitespace-nowrap">
                                            {student.phone_number || 'N/A'}
                                        </td>
                                        <td className="p-4 text-text-secondary">{streamLabel}</td>
                                        <td className="p-4">
                                            <span
                                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                    student.profile_completion === 100
                                                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:border-transparent dark:bg-emerald-500/20 dark:text-emerald-300'
                                                        : 'bg-amber-50 text-amber-700 border border-amber-200 dark:border-transparent dark:bg-amber-500/20 dark:text-amber-300'
                                                }`}
                                            >
                                                {student.profile_completion ?? 0}%
                                            </span>
                                        </td>
                                        <td className="p-4 text-center font-medium text-text">
                                            {student.application_count ?? 0}
                                        </td>
                                        <td className="p-4 text-center font-medium text-text">
                                            {student.appointment_count ?? 0}
                                        </td>
                                        <td className="p-4 text-right">
                                            <Link
                                                href={`/admin/students/${student.id}`}
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-secondary bg-secondary/40 px-3 py-1.5 text-xs font-semibold text-accent hover:border-accent hover:bg-accent hover:text-white transition-colors"
                                            >
                                                <Eye size={14} aria-hidden="true" /> View
                                            </Link>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            {meta.totalPages > 1 && (
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <p className="text-text-secondary">
                        Page {meta.page} of {meta.totalPages} ({meta.total} total)
                    </p>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setPage((p) => Math.max(1, p - 1))}
                            disabled={meta.page <= 1}
                            className="inline-flex items-center gap-1 rounded-lg border border-secondary bg-primary px-3 py-1.5 font-medium text-text disabled:opacity-40"
                        >
                            <ChevronLeft size={15} /> Prev
                        </button>
                        <button
                            type="button"
                            onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
                            disabled={meta.page >= meta.totalPages}
                            className="inline-flex items-center gap-1 rounded-lg border border-secondary bg-primary px-3 py-1.5 font-medium text-text disabled:opacity-40"
                        >
                            Next <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
