"use client";
import React from 'react';
import api from '../../utils/api';
import Link from 'next/link';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { TableSkeleton } from '@/app/components/Skeleton';
import useSearchableList from '@/app/hooks/useSearchableList';
import AdminSearchBar from '../components/AdminSearchBar';
import AdminPagination from '../components/AdminPagination';
import AdminErrorBanner from '../components/AdminErrorBanner';

export default function ManageExamsPage() {
    const {
        items: exams,
        meta,
        setPage,
        searchInput,
        setSearchInput,
        debouncedSearch,
        initialLoading,
        isFetching,
        error,
        refresh,
        retry,
    } = useSearchableList('/admin/exams', {
        limit: 25,
        errorMessage: 'Failed to fetch exams.',
    });

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this exam? This action cannot be undone.')) {
            const deletePromise = api.delete(`/admin/exams/${id}`);
            toast.promise(deletePromise, {
                loading: 'Deleting exam...',
                success: () => {
                    refresh();
                    return 'Exam deleted successfully.';
                },
                error: 'Failed to delete exam.',
            });
        }
    };

    return (
        <div>
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Manage Exams</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        {meta.total} {meta.total === 1 ? 'exam' : 'exams'}
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full lg:w-auto">
                    <AdminSearchBar
                        value={searchInput}
                        onChange={setSearchInput}
                        placeholder="Search exam name or level..."
                        searching={isFetching}
                        ariaLabel="Search exams"
                    />
                    <Link href="/admin/exams/add" className="bg-accent hover:bg-accent-hover text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm shrink-0">
                        <Plus size={18} /> Add Exam
                    </Link>
                </div>
            </div>

            <AdminErrorBanner error={error} onRetry={retry} />

            <div className={`bg-primary border border-secondary rounded-xl overflow-hidden shadow-sm transition-opacity duration-150 ${isFetching ? 'opacity-65' : 'opacity-100'}`}>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm min-w-[640px]">
                        <thead className="bg-secondary/50">
                            <tr>
                                <th className="p-4 font-semibold">Name</th>
                                <th className="p-4 font-semibold">Date</th>
                                <th className="p-4 font-semibold">Level</th>
                                <th className="p-4 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {initialLoading ? (
                                <TableSkeleton rows={5} cols={4} colWidths={['40%', '25%', '20%', '15%']} />
                            ) : exams.length === 0 ? (
                                <tr>
                                    <td colSpan="4" className="text-center p-8 text-text-secondary">
                                        {debouncedSearch ? 'No exams match your search.' : 'No exams found.'}
                                    </td>
                                </tr>
                            ) : (
                                exams.map((exam) => (
                                    <tr key={exam.id} className="border-b border-secondary hover:bg-secondary/20 transition-colors">
                                        <td className="p-4 font-medium text-text">{exam.name}</td>
                                        <td className="p-4 text-text-secondary">{exam.exam_date || 'TBD'}</td>
                                        <td className="p-4 text-text-secondary">{exam.exam_level || 'N/A'}</td>
                                        <td className="p-4">
                                            <div className="flex gap-2">
                                                <Link href={`/admin/exams/edit/${exam.id}`} aria-label={`Edit ${exam.name}`} className="text-text-secondary hover:text-accent p-1.5 rounded hover:bg-secondary/50 transition-colors">
                                                    <Edit size={16} aria-hidden="true" />
                                                </Link>
                                                <button onClick={() => handleDelete(exam.id)} aria-label={`Delete ${exam.name}`} className="text-text-secondary hover:text-red-500 p-1.5 rounded hover:bg-secondary/50 transition-colors">
                                                    <Trash2 size={16} aria-hidden="true" />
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

            <AdminPagination meta={meta} onPageChange={setPage} />
        </div>
    );
}
