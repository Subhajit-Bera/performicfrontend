"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import api from '../../../utils/api';
import { toast } from 'sonner';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { TableSkeleton } from '@/app/components/Skeleton';

export default function AgentDetailPage() {
    const [agentData, setAgentData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams();

    const fetchAgentDetails = useCallback(() => {
        setLoading(true);
        setError(null);
        api.get(`/admin/agents/${id}`)
            .then(res => setAgentData(res.data))
            .catch(err => {
                const msg = err.response?.data?.message || 'Could not load this agent.';
                setError(msg);
                toast.error(msg);
            })
            .finally(() => setLoading(false));
    }, [id]);

    useEffect(() => {
        if (!id) return undefined;
        let cancelled = false;
        Promise.resolve().then(() => {
            if (!cancelled) fetchAgentDetails();
        });
        return () => { cancelled = true; };
    }, [id, fetchAgentDetails]);

    const handleStatusChange = (referralId, status, source) => {
        toast.promise(api.put(`/admin/referrals/${referralId}/status`, { status, source }), {
            loading: 'Updating status...',
            success: () => {
                fetchAgentDetails();
                return 'Status updated successfully.';
            },
            error: (err) => {
                fetchAgentDetails();
                return err.response?.data?.message || 'Failed to update status.';
            }
        });
    };

    if (loading) {
        return (
            <div>
                <div className="h-4 w-32 rounded bg-ink-700 animate-pulse mb-4" />
                <div className="h-8 w-64 rounded bg-ink-700 animate-pulse mb-2" />
                <div className="h-4 w-44 rounded bg-ink-700/70 animate-pulse mb-8" />
                <div className="h-6 w-48 rounded bg-ink-700 animate-pulse mb-4" />
                <div className="bg-primary border border-secondary rounded-xl overflow-x-auto shadow-sm">
                    <table className="w-full text-left text-sm min-w-[760px]">
                        <thead className="bg-secondary/50">
                            <tr>
                                <th className="p-4">Student</th>
                                <th className="p-4">Phone</th>
                                <th className="p-4">Stream &amp; University</th>
                                <th className="p-4">Address</th>
                                <th className="p-4">Type</th>
                                <th className="p-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <TableSkeleton rows={4} cols={6} colWidths={['22%', '14%', '20%', '22%', '10%', '12%']} />
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }
    if (error || !agentData) {
        return (
            <div>
                <Link href="/admin/agents" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-4">
                    <ChevronLeft size={18} /> Back to Agents List
                </Link>
                <div className="bg-primary border border-secondary rounded-xl p-8 text-center space-y-4">
                    <p className="text-base font-semibold text-text">{error || 'Agent not found.'}</p>
                    {error && (
                        <button type="button" onClick={fetchAgentDetails} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white">
                            Retry
                        </button>
                    )}
                </div>
            </div>
        );
    }

    return (
         <div>
            <Link href="/admin/agents" className="flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-4">
                <ChevronLeft size={18} /> Back to Agents List
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">Agent: {agentData.agent.full_name}</h1>
            <p className="text-text-secondary text-sm sm:text-base mb-6 sm:mb-8">{agentData.agent.email}</p>

            <h2 className="text-xl sm:text-2xl font-bold mb-4">Referred Students</h2>
            <div className="bg-primary border border-secondary rounded-xl overflow-x-auto shadow-sm">
                <table className="w-full text-left text-sm min-w-[760px]">
                     <thead className="bg-secondary/50">
                        <tr>
                            <th className="p-4">Student</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Stream &amp; University</th>
                            <th className="p-4">Address</th>
                            <th className="p-4">Type</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                     <tbody>
                        {agentData.referrals.length === 0 ? (
                            <tr><td colSpan="6" className="text-center p-4 text-text-secondary">This agent has no referrals.</td></tr>
                        ) : agentData.referrals.map(ref => (
                            <tr key={`${ref.referral_source || 'registered'}-${ref.id}`} className="border-b border-secondary last:border-b-0">
                                <td className="p-4">
                                    <p className="font-semibold text-text">{ref.full_name}</p>
                                    <p className="text-xs text-text-secondary">{ref.email}</p>
                                </td>
                                <td className="p-4 text-text-secondary whitespace-nowrap">{ref.phone_number || 'N/A'}</td>
                                <td className="p-4 text-text-secondary">
                                    <p>{ref.choice_of_stream || 'N/A'}</p>
                                    {ref.university_name && <p className="text-xs text-text-secondary">{ref.university_name}</p>}
                                </td>
                                <td className="p-4 text-text-secondary max-w-xs break-words">{ref.address || 'N/A'}</td>
                                <td className="p-4">
                                    <span className="inline-flex px-2 py-0.5 text-[11px] font-semibold rounded-md bg-secondary/50 text-text-secondary">
                                        {ref.referral_source === 'external' ? 'New Lead' : 'Registered'}
                                    </span>
                                </td>
                                <td className="p-4">
                                     <select 
                                        value={ref.referral_status} 
                                        onChange={(e) => handleStatusChange(ref.id, e.target.value, ref.referral_source || 'registered')}
                                        className="bg-secondary/50 border border-secondary rounded-md p-1 focus:outline-none focus:border-accent"
                                    >
                                        <option value="Referred">Referred</option>
                                        <option value="Converted">Converted</option>
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}