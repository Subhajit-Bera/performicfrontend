"use client";
import React from 'react';
import api from '../../utils/api';
import { toast } from 'sonner';
import { useAuth } from '../../context/AuthContext';
import { TableSkeleton } from '@/app/components/Skeleton';
import useSearchableList from '@/app/hooks/useSearchableList';
import AdminSearchBar from '../components/AdminSearchBar';
import AdminPagination from '../components/AdminPagination';
import AdminErrorBanner from '../components/AdminErrorBanner';

const ROLES = [
    { value: 'user', label: 'User' },
    { value: 'agent', label: 'Agent' },
    { value: 'admin', label: 'Admin' },
];

export default function ManageUsersPage() {
    const { user: currentUser } = useAuth();
    const {
        items: users,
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
    } = useSearchableList('/admin/users', {
        limit: 25,
        errorMessage: 'Could not load users.',
    });

    const handleRoleChange = (userId, newRole) => {
        toast.promise(api.put(`/admin/users/${userId}/role`, { role: newRole }), {
            loading: 'Updating role...',
            success: () => {
                refresh();
                return 'User role updated. Their active sessions were signed out.';
            },
            error: (err) => {
                refresh();
                return err.response?.data?.message || 'Failed to update role.';
            },
        });
    };

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Manage Users</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        {meta.total} {meta.total === 1 ? 'account' : 'accounts'}
                    </p>
                </div>
                <AdminSearchBar
                    value={searchInput}
                    onChange={setSearchInput}
                    placeholder="Search name, email or phone..."
                    searching={isFetching}
                    ariaLabel="Search users"
                />
            </div>

            <AdminErrorBanner error={error} onRetry={retry} />

            <div className={`bg-primary border border-secondary rounded-xl overflow-x-auto shadow-sm transition-opacity duration-150 ${isFetching ? 'opacity-65' : 'opacity-100'}`}>
                <table className="w-full text-left text-sm min-w-[640px]">
                    <thead className="bg-secondary/50">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Hometown</th>
                        </tr>
                    </thead>
                    <tbody>
                        {initialLoading ? (
                            <TableSkeleton rows={6} cols={5} colWidths={['22%', '28%', '15%', '17%', '18%']} />
                        ) : users.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center p-6 text-text-secondary">
                                    {debouncedSearch ? 'No users match your search.' : 'No users found.'}
                                </td>
                            </tr>
                        ) : users.map((user) => (
                            <tr key={user.id} className="border-b border-secondary">
                                <td className="p-4">{user.full_name}</td>
                                <td className="p-4">{user.email}</td>
                                <td className="p-4">
                                    <select
                                        value={user.role}
                                        aria-label={`Role for ${user.full_name}`}
                                        disabled={user.id === currentUser?.id}
                                        onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                        className="bg-secondary/50 border border-secondary rounded-md p-1 focus:outline-none focus:border-accent disabled:opacity-50"
                                    >
                                        {ROLES.map((role) => (
                                            <option key={role.value} value={role.value}>{role.label}</option>
                                        ))}
                                    </select>
                                </td>
                                <td className="p-4">{user.phone_number || 'N/A'}</td>
                                <td className="p-4">{user.state_hometown || 'N/A'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <AdminPagination meta={meta} onPageChange={setPage} />
        </div>
    );
}
