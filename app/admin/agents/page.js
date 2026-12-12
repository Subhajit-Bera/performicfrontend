"use client";
import React from 'react';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import { TableSkeleton } from '@/app/components/Skeleton';
import useSearchableList from '@/app/hooks/useSearchableList';
import AdminSearchBar from '../components/AdminSearchBar';
import AdminPagination from '../components/AdminPagination';
import AdminErrorBanner from '../components/AdminErrorBanner';

export default function ManageAgentsPage() {
    const {
        items: agents,
        meta,
        setPage,
        searchInput,
        setSearchInput,
        debouncedSearch,
        initialLoading,
        isFetching,
        error,
        retry,
    } = useSearchableList('/admin/agents', {
        limit: 25,
        errorMessage: 'Could not load agents.',
    });

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Manage Agents</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        {meta.total} {meta.total === 1 ? 'agent' : 'agents'}
                    </p>
                </div>
                <AdminSearchBar
                    value={searchInput}
                    onChange={setSearchInput}
                    placeholder="Search agent name, email or phone..."
                    searching={isFetching}
                    ariaLabel="Search agents"
                />
            </div>

            <AdminErrorBanner error={error} onRetry={retry} />

            <div className={`bg-primary border border-secondary rounded-xl overflow-x-auto shadow-sm transition-opacity duration-150 ${isFetching ? 'opacity-65' : 'opacity-100'}`}>
                <table className="w-full text-left text-sm min-w-[600px]">
                    <thead className="bg-secondary/50">
                        <tr>
                            <th className="p-4">Agent Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Students Referred</th>
                            <th className="p-4">View</th>
                        </tr>
                    </thead>
                    <tbody>
                        {initialLoading ? (
                            <TableSkeleton rows={5} cols={5} colWidths={['22%', '30%', '18%', '18%', '12%']} />
                        ) : agents.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center p-6 text-text-secondary">
                                    {debouncedSearch ? 'No agents match your search.' : 'No agents found.'}
                                </td>
                            </tr>
                        ) : agents.map((agent) => (
                            <tr key={agent.id} className="border-b border-secondary">
                                <td className="p-4">{agent.full_name}</td>
                                <td className="p-4">{agent.email}</td>
                                <td className="p-4">{agent.phone_number || 'N/A'}</td>
                                <td className="p-4 text-center">{agent.referral_count}</td>
                                <td className="p-4">
                                    <Link href={`/admin/agents/${agent.id}`} aria-label={`View referrals for ${agent.full_name}`} className="text-accent hover:underline">
                                        <Eye size={18} aria-hidden="true" />
                                    </Link>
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
