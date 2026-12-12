"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import api from '../utils/api';
import { toast } from 'sonner';
import { UserPlus } from 'lucide-react';
import { TableSkeleton } from '@/app/components/Skeleton';

export default function MyReferralsPage() {
    const [referrals, setReferrals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/agent/my-referrals', { params: { limit: 100 } })
            .then(res => setReferrals(res.data.data ?? res.data))
            .catch(() => toast.error("Failed to fetch your referrals."))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">My Referrals</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        Track both registered student accounts and unregistered referrals you submitted.
                    </p>
                </div>
                <Link
                    href="/agent/referral"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B417A] hover:bg-[#082F59] dark:bg-brand-500 px-4 py-2.5 text-sm font-bold text-white shrink-0 transition-colors"
                >
                    <UserPlus size={17} /> Refer a Student
                </Link>
            </div>

            <div className="bg-primary border border-secondary rounded-xl overflow-x-auto shadow-sm">
                <table className="w-full text-left text-sm min-w-[780px]">
                     <thead className="bg-secondary/50">
                        <tr>
                            <th className="p-4">Student</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Stream</th>
                            <th className="p-4">University &amp; Address</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <TableSkeleton rows={5} cols={6} colWidths={['22%', '14%', '14%', '28%', '10%', '12%']} />
                        ) : referrals.length === 0 ? (
                            <tr><td colSpan="6" className="text-center p-6 text-text-secondary">You have not referred any students yet.</td></tr>
                        ) : (
                            referrals.map(item => (
                                <tr key={`${item.referral_source || 'registered'}-${item.id}`} className="border-b border-secondary last:border-b-0">
                                    <td className="p-4">
                                        <p className="font-semibold text-text">{item.full_name}</p>
                                        <p className="text-xs text-text-secondary">{item.email}</p>
                                    </td>
                                    <td className="p-4 text-text-secondary whitespace-nowrap">{item.phone_number || 'N/A'}</td>
                                    <td className="p-4 text-text-secondary">{item.choice_of_stream || 'N/A'}</td>
                                    <td className="p-4 text-text-secondary max-w-xs">
                                        {item.university_name && <p className="font-medium text-text truncate">{item.university_name}</p>}
                                        <p className="text-xs text-text-secondary truncate">{item.address || 'N/A'}</p>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex px-2 py-0.5 text-[11px] font-semibold rounded-md ${
                                            item.referral_source === 'external'
                                                ? 'bg-amber-50 text-amber-700 border border-amber-200 dark:border-transparent dark:bg-amber-500/20 dark:text-amber-300'
                                                : 'bg-sky-50 text-sky-700 border border-sky-200 dark:border-transparent dark:bg-sky-500/20 dark:text-sky-300'
                                        }`}>
                                            {item.referral_source === 'external' ? 'New Lead' : 'Registered'}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
                                            item.referral_status === 'Converted'
                                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:border-transparent dark:bg-emerald-500/20 dark:text-emerald-300'
                                                : 'bg-amber-50 text-amber-700 border border-amber-200 dark:border-transparent dark:bg-amber-500/20 dark:text-amber-300'
                                        }`}>
                                            {item.referral_status}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
