"use client";
import React from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import { TableSkeleton } from '@/app/components/Skeleton';
import useSearchableList from '@/app/hooks/useSearchableList';
import AdminSearchBar from '../components/AdminSearchBar';
import AdminPagination from '../components/AdminPagination';
import AdminErrorBanner from '../components/AdminErrorBanner';

export default function ManageStudentsPage() {
    const {
        items: students,
        meta,
        setPage,
        searchInput,
        setSearchInput,
        debouncedSearch,
        initialLoading,
        isFetching,
        error,
        retry,
    } = useSearchableList('/admin/students', {
        limit: 25,
        errorMessage: 'Could not load students.',
    });

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Manage Students</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        Registered students ({meta.total}) — view full profiles, counselling sessions, and applications.
                    </p>
                </div>
                <AdminSearchBar
                    value={searchInput}
                    onChange={setSearchInput}
                    placeholder="Search name, email, phone, state..."
                    searching={isFetching}
                    ariaLabel="Search students"
                />
            </div>

            <AdminErrorBanner error={error} onRetry={retry} />

            <div className={`bg-primary border border-secondary rounded-xl overflow-x-auto shadow-sm transition-opacity duration-150 ${isFetching ? 'opacity-65' : 'opacity-100'}`}>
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
                        {initialLoading ? (
                            <TableSkeleton rows={6} cols={7} colWidths={['26%', '15%', '15%', '12%', '11%', '11%', '10%']} />
                        ) : students.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="text-center p-8 text-text-secondary">
                                    {debouncedSearch ? 'No students match your search.' : 'No registered students found yet.'}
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

            <AdminPagination meta={meta} onPageChange={setPage} />
        </div>
    );
}
