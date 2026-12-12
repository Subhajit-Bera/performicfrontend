"use client";
import React from 'react';
import api from '../../utils/api';
import { toast } from 'sonner';
import { TableSkeleton } from '@/app/components/Skeleton';
import useSearchableList from '@/app/hooks/useSearchableList';
import AdminSearchBar from '../components/AdminSearchBar';
import AdminPagination from '../components/AdminPagination';
import AdminErrorBanner from '../components/AdminErrorBanner';

const APPOINTMENT_STATUSES = ['Booked', 'Called', 'Converted', 'Completed', 'Cancelled', 'No Show'];

export default function ManageAppointmentsPage() {
    const {
        items: appointments,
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
    } = useSearchableList('/admin/appointments', {
        limit: 25,
        errorMessage: 'Could not load appointments.',
    });

    const handleStatusChange = (id, status) => {
        toast.promise(api.put(`/admin/appointments/${id}/status`, { status }), {
            loading: 'Updating status...',
            success: () => {
                refresh();
                return 'Status updated successfully.';
            },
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
                    <h1 className="text-2xl sm:text-3xl font-bold">Manage Appointments</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        {meta.total} {meta.total === 1 ? 'session' : 'sessions'}
                    </p>
                </div>
                <AdminSearchBar
                    value={searchInput}
                    onChange={setSearchInput}
                    placeholder="Search student, email, phone or stream..."
                    searching={isFetching}
                    ariaLabel="Search appointments"
                />
            </div>

            <AdminErrorBanner error={error} onRetry={retry} />

            <div className={`bg-primary border border-secondary rounded-xl overflow-x-auto shadow-sm transition-opacity duration-150 ${isFetching ? 'opacity-65' : 'opacity-100'}`}>
                <table className="w-full text-left text-sm min-w-[700px]">
                    <thead className="bg-secondary/50">
                        <tr>
                            <th className="p-4">User</th>
                            <th className="p-4">Date &amp; Time</th>
                            <th className="p-4">Contact</th>
                            <th className="p-4">Details</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {initialLoading ? (
                            <TableSkeleton rows={5} cols={5} colWidths={['22%', '22%', '16%', '22%', '18%']} />
                        ) : appointments.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center p-6 text-text-secondary">
                                    {debouncedSearch ? 'No appointments match your search.' : 'No appointments found.'}
                                </td>
                            </tr>
                        ) : appointments.map((app) => (
                            <tr key={app.id} className="border-b border-secondary">
                                <td className="p-4">{app.full_name}<br /><span className="text-text-secondary">{app.email}</span></td>
                                <td className="p-4">{new Date(app.appointment_date).toLocaleString()}</td>
                                <td className="p-4">{app.phone_number || 'N/A'}</td>
                                <td className="p-4">{app.choice_of_stream || 'N/A'}<br /><span className="text-text-secondary">{app.state_hometown}</span></td>
                                <td className="p-4">
                                    <select
                                        value={app.status}
                                        aria-label={`Appointment status for ${app.full_name}`}
                                        onChange={(e) => handleStatusChange(app.id, e.target.value)}
                                        className="bg-secondary/50 border border-secondary rounded-md p-1 focus:outline-none focus:border-accent"
                                    >
                                        {APPOINTMENT_STATUSES.map((status) => (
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
