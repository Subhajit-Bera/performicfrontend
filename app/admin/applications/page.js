"use client";
import React from 'react';
import api from '../../utils/api';
import { toast } from 'sonner';
import { TableSkeleton } from '@/app/components/Skeleton';
import useSearchableList from '@/app/hooks/useSearchableList';
import AdminSearchBar from '../components/AdminSearchBar';
import AdminPagination from '../components/AdminPagination';
import AdminErrorBanner from '../components/AdminErrorBanner';

const APPLICATION_STATUSES = ['Applied', 'Called', 'Converted', 'Rejected'];

export default function ManageApplicationsPage() {
    const {
        items: applications,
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
    } = useSearchableList('/admin/applications', {
        limit: 25,
        errorMessage: 'Could not load applications.',
    });

    const handleStatusChange = (id, status) => {
        toast.promise(api.put(`/admin/applications/${id}`, { status }), {
            loading: 'Updating status...',
            success: () => {
                refresh();
                return 'Status updated successfully.';
            },
            // The API rejects impossible transitions with an explanation; refresh so the
            // select snaps back to the stored value.
            error: (err) => {
                refresh();
                return err.response?.data?.message || 'Failed to update status.';
            },
        });
    };

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Manage Applications</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        {meta.total} {meta.total === 1 ? 'application' : 'applications'}
                    </p>
                </div>
                <AdminSearchBar
                    value={searchInput}
                    onChange={setSearchInput}
                    placeholder="Search applicant, email, university or course..."
                    searching={isFetching}
                    ariaLabel="Search applications"
                />
            </div>

            <AdminErrorBanner error={error} onRetry={retry} />

            <div className={`bg-primary border border-secondary rounded-xl overflow-x-auto shadow-sm transition-opacity duration-150 ${isFetching ? 'opacity-65' : 'opacity-100'}`}>
                <table className="w-full text-left text-sm min-w-[640px]">
                    <thead className="bg-secondary/50">
                        <tr>
                            <th className="p-4">Applicant</th>
                            <th className="p-4">University</th>
                            <th className="p-4">Contact</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {initialLoading ? (
                            <TableSkeleton rows={5} cols={4} colWidths={['35%', '30%', '20%', '15%']} />
                        ) : applications.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center p-6 text-text-secondary">
                                    {debouncedSearch ? 'No applications match your search.' : 'No applications found.'}
                                </td>
                            </tr>
                        ) : applications.map((app) => (
                            <tr key={app.id} className="border-b border-secondary">
                                <td className="p-4">{app.full_name}<br /><span className="text-text-secondary">{app.email}</span></td>
                                <td className="p-4">
                                    <span className="font-medium text-text">{app.university_name}</span>
                                    {app.course_name && (
                                        <p className="text-xs text-text-secondary mt-0.5">{app.course_name}</p>
                                    )}
                                </td>
                                <td className="p-4">{app.phone_number || 'N/A'}</td>
                                <td className="p-4">
                                    <select
                                        value={app.status}
                                        aria-label={`Application status for ${app.full_name}`}
                                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                                        className="bg-secondary/50 border border-secondary rounded-md p-1 focus:outline-none focus:border-accent"
                                    >
                                        {APPLICATION_STATUSES.map((status) => (
                                            <option key={status} value={status}>{status}</option>
                                        ))}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <AdminPagination meta={meta} onPageChange={setPage} />
        </div>
    );
}
