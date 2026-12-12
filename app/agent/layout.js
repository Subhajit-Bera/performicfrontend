"use client";
import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../admin/components/AdminSidebar';
import { DashboardGuardSkeleton } from '../components/Skeleton';
import { Users, UserPlus } from 'lucide-react';

export default function AgentLayout({ children }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    if (loading) {
        return <DashboardGuardSkeleton title="Authenticating agent workspace..." sidebarCount={2} variant="table" />;
    }

    if (!user || user.role !== 'agent') {
        if (typeof window !== 'undefined') router.push('/login');
        return <DashboardGuardSkeleton title="Redirecting..." sidebarCount={2} variant="table" />;
    }
    
    const agentNavItems = [
        { href: '/agent', label: 'My Referrals', icon: <Users size={20} /> },
        { href: '/agent/referral', label: 'Refer a Student', icon: <UserPlus size={20} /> },
    ];
    
    return (
        <div className="min-h-screen bg-background flex flex-col lg:flex-row">
            <AdminSidebar navItems={agentNavItems} title="Agent Panel" />
            <main className="flex-1 w-full lg:ml-64 lg:w-[calc(100%-16rem)] p-4 sm:p-6 lg:p-8 min-w-0 overflow-x-hidden">
                {children}
            </main>
        </div>
    );
}
