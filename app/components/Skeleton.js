"use client";
import React from 'react';

export function Skeleton({ className = '', style, ...props }) {
    return (
        <div
            className={`animate-pulse rounded-md bg-secondary/60 ${className}`}
            style={style}
            {...props}
        />
    );
}

export function TableSkeleton({ rows = 5, cols = 4, colWidths = [] }) {
    return (
        <>
            {Array.from({ length: rows }).map((_, rIdx) => (
                <tr key={rIdx} className="border-b border-secondary/40">
                    {Array.from({ length: cols }).map((_, cIdx) => {
                        const width = colWidths[cIdx] || `${50 + ((rIdx * 19 + cIdx * 29) % 40)}%`;
                        return (
                            <td key={cIdx} className="p-4">
                                <div
                                    className="h-4 rounded bg-secondary/60 animate-pulse"
                                    style={{ width }}
                                />
                            </td>
                        );
                    })}
                </tr>
            ))}
        </>
    );
}

export function StatCardsSkeleton({ count = 4 }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: count }).map((_, idx) => (
                <div key={idx} className="bg-primary p-5 sm:p-6 rounded-xl flex items-center gap-4 sm:gap-6 border border-secondary shadow-sm">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-secondary/60 animate-pulse flex-shrink-0" />
                    <div className="space-y-2 flex-1 min-w-0">
                        <div className="h-3.5 w-1/2 rounded bg-secondary/60 animate-pulse" />
                        <div className="h-7 w-2/5 rounded bg-secondary/70 animate-pulse" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function FormSkeleton({ fields = 4 }) {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {Array.from({ length: fields }).map((_, idx) => (
                    <div key={idx} className="space-y-2">
                        <div className="h-4 w-28 rounded bg-secondary/60 animate-pulse" />
                        <div className="h-11 w-full rounded-lg bg-secondary/40 animate-pulse" />
                    </div>
                ))}
            </div>
            <div className="space-y-2">
                <div className="h-4 w-24 rounded bg-secondary/60 animate-pulse" />
                <div className="h-28 w-full rounded-lg bg-secondary/40 animate-pulse" />
            </div>
            <div className="h-11 w-36 rounded-lg bg-secondary/60 animate-pulse" />
        </div>
    );
}

export function StreamListSkeleton({ count = 4 }) {
    return (
        <div className="space-y-3">
            {Array.from({ length: count }).map((_, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-secondary/40 p-3.5 sm:p-4 rounded-lg gap-3">
                    <div className="h-5 w-40 rounded bg-secondary/60 animate-pulse" />
                    <div className="flex items-center gap-4">
                        <div className="h-4 w-24 rounded bg-secondary/50 animate-pulse" />
                        <div className="h-7 w-16 rounded bg-secondary/50 animate-pulse" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function DetailPageSkeleton() {
    return (
        <div className="container mx-auto px-4 py-8 space-y-8 animate-pulse">
            <div className="h-56 sm:h-72 w-full rounded-xl bg-secondary/40" />
            <div className="space-y-3">
                <div className="h-8 sm:h-10 w-2/3 max-w-lg rounded bg-secondary/60" />
                <div className="h-4 w-1/3 max-w-xs rounded bg-secondary/40" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="h-36 rounded-xl bg-secondary/30 border border-secondary/40 p-6 space-y-3">
                        <div className="h-6 w-1/3 rounded bg-secondary/60" />
                        <div className="h-4 w-full rounded bg-secondary/40" />
                        <div className="h-4 w-5/6 rounded bg-secondary/40" />
                    </div>
                    <div className="rounded-xl bg-secondary/30 border border-secondary/40 p-6 space-y-4">
                        <div className="h-6 w-40 rounded bg-secondary/60" />
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            {[0, 1, 2, 3].map(i => (
                                <div key={i} className="aspect-[16/10] rounded-lg bg-secondary/50" />
                            ))}
                        </div>
                    </div>
                </div>
                <div className="space-y-6">
                    <div className="h-48 rounded-xl bg-secondary/30 border border-secondary/40 p-5 space-y-3">
                        <div className="h-5 w-1/2 rounded bg-secondary/60" />
                        <div className="h-4 w-3/4 rounded bg-secondary/40" />
                        <div className="h-4 w-2/3 rounded bg-secondary/40" />
                    </div>
                    <div className="h-44 rounded-xl bg-secondary/30 border border-secondary/40 p-5 space-y-3">
                        <div className="h-5 w-1/2 rounded bg-secondary/60" />
                        <div className="h-4 w-3/4 rounded bg-secondary/40" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export function GridCardsSkeleton({ count = 9, className = 'grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3' }) {
    return (
        <div className={`grid ${className}`}>
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="surface h-[19.5rem] animate-pulse overflow-hidden">
                    <div className="h-36 w-full bg-ink-700" />
                    <div className="space-y-2.5 p-4">
                        <div className="h-4 w-3/4 rounded bg-ink-700" />
                        <div className="h-3 w-1/2 rounded bg-ink-700/70" />
                        <div className="flex gap-2 pt-1">
                            <div className="h-5 w-16 rounded bg-ink-700/70" />
                            <div className="h-5 w-16 rounded bg-ink-700/70" />
                        </div>
                        <div className="flex gap-2 pt-2">
                            <div className="h-8 flex-1 rounded-lg bg-ink-700/70" />
                            <div className="h-8 flex-1 rounded-lg bg-ink-700/70" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export function ProfilePageSkeleton() {
    return (
        <main className="min-h-screen pt-24 bg-background">
            <div className="container mx-auto px-6 py-12">
                <div className="max-w-4xl mx-auto surface p-8 animate-pulse space-y-8">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="w-32 h-32 rounded-full bg-ink-700 shrink-0" />
                        <div className="space-y-3 flex-1 w-full text-center md:text-left">
                            <div className="h-8 w-56 mx-auto md:mx-0 rounded bg-ink-700" />
                            <div className="h-4 w-44 mx-auto md:mx-0 rounded bg-ink-700/70" />
                            <div className="h-9 w-40 mx-auto md:mx-0 rounded-lg bg-ink-700/70" />
                        </div>
                    </div>
                    <div className="h-6 w-40 rounded bg-ink-700" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="h-20 rounded-lg bg-ink-700/60" />
                        ))}
                    </div>
                    <div className="h-6 w-56 rounded bg-ink-700" />
                    <div className="space-y-3">
                        {[0, 1].map((i) => (
                            <div key={i} className="h-16 rounded-lg bg-ink-700/60" />
                        ))}
                    </div>
                </div>
            </div>
        </main>
    );
}

export function AppointmentsListSkeleton({ count = 3 }) {
    return (
        <div className="space-y-4">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="surface p-6 animate-pulse space-y-4">
                    <div className="flex items-center justify-between border-b border-ink-600 pb-4">
                        <div className="space-y-2">
                            <div className="h-3 w-20 rounded bg-ink-700/70" />
                            <div className="h-5 w-48 rounded bg-ink-700" />
                        </div>
                        <div className="h-6 w-24 rounded-full bg-ink-700" />
                    </div>
                    <div className="h-10 w-full rounded-lg bg-ink-700/60" />
                    <div className="flex justify-between">
                        <div className="h-3 w-32 rounded bg-ink-700/70" />
                        <div className="h-3 w-20 rounded bg-ink-700/70" />
                    </div>
                </div>
            ))}
        </div>
    );
}

export function BookAppointmentSkeleton() {
    return (
        <main className="pt-24 min-h-screen bg-background pb-16">
            <div className="container mx-auto px-4 max-w-4xl animate-pulse space-y-8">
                <div className="space-y-3 text-center">
                    <div className="h-9 w-80 max-w-full mx-auto rounded bg-ink-700" />
                    <div className="h-4 w-96 max-w-full mx-auto rounded bg-ink-700/70" />
                </div>
                <div className="flex justify-center gap-6 border-b border-ink-600 pb-3">
                    <div className="h-5 w-32 rounded bg-ink-700" />
                    <div className="h-5 w-32 rounded bg-ink-700/70" />
                </div>
                <div className="max-w-xl mx-auto surface p-8 space-y-6">
                    <div className="h-6 w-48 rounded bg-ink-700" />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {[0, 1, 2].map((i) => (
                            <div key={i} className="h-10 rounded-lg bg-ink-700/70" />
                        ))}
                    </div>
                    <div className="h-12 w-full rounded-lg bg-ink-700/70" />
                    <div className="h-28 w-full rounded-lg bg-ink-700/70" />
                    <div className="h-12 w-full rounded-lg bg-ink-700" />
                </div>
            </div>
        </main>
    );
}

export function DashboardGuardSkeleton({ title = 'Loading workspace...' }) {
    return (
        <div className="min-h-screen bg-background flex flex-col lg:flex-row">
            <aside className="hidden lg:flex w-64 shrink-0 border-r border-ink-600 bg-ink-800 p-4 flex-col justify-between animate-pulse">
                <div className="space-y-6">
                    <div className="pb-5 border-b border-ink-600 space-y-2">
                        <div className="h-9 w-36 rounded bg-ink-700" />
                        <div className="h-3 w-24 rounded bg-ink-700/70" />
                    </div>
                    <div className="space-y-2">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="h-10 w-full rounded-lg bg-ink-700/70" />
                        ))}
                    </div>
                </div>
                <div className="pt-4 border-t border-ink-600">
                    <div className="h-12 w-full rounded-lg bg-ink-700/70" />
                </div>
            </aside>
            <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 animate-pulse">
                <div className="lg:hidden h-14 w-full rounded-lg bg-ink-700/60" />
                <div className="space-y-2">
                    <div className="h-8 w-56 rounded bg-ink-700" />
                    <p className="text-xs text-muted">{title}</p>
                </div>
                <StatCardsSkeleton count={4} />
                <div className="surface p-6 space-y-3">
                    {[0, 1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-10 w-full rounded bg-ink-700/60" />
                    ))}
                </div>
            </div>
        </div>
    );
}

export function AuthCallbackSkeleton() {
    return (
        <main id="main-content" className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="max-w-md w-full surface p-8 space-y-4 text-center animate-pulse">
                <div className="h-12 w-12 rounded-full bg-ink-700 mx-auto" />
                <div className="h-6 w-48 mx-auto rounded bg-ink-700" />
                <div className="h-4 w-64 mx-auto rounded bg-ink-700/70" />
            </div>
        </main>
    );
}

