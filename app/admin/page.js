"use client";
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import api from '../utils/api';
import {
    Users, UserSquare, CalendarCheck, FileText, Building, BookOpen,
    TrendingUp, ArrowUpRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AdminDashboardSkeleton } from '../components/Skeleton';

const PERIODS = [
    { key: 'week', short: 'W', label: 'This Week' },
    { key: 'month', short: 'M', label: 'This Month' },
    { key: 'year', short: 'Y', label: 'This Year' },
];

const CHART_MODES = [
    {
        key: 'overview',
        label: 'All Activity',
        series: [
            { field: 'newStudents', label: 'New Students', color: '#0B417A' },
            { field: 'newAgents', label: 'New Agents', color: '#059669' },
            { field: 'sessionsBooked', label: 'Sessions Booked', color: '#D97706' },
            { field: 'applicationsBooked', label: 'Applications', color: '#4F46E5' },
        ],
    },
    {
        key: 'onboarding',
        label: 'Students & Agents',
        series: [
            { field: 'newStudents', label: 'New Students Joined', color: '#0B417A' },
            { field: 'newAgents', label: 'New Agents Joined', color: '#059669' },
        ],
    },
    {
        key: 'sessions',
        label: 'Sessions',
        series: [
            { field: 'sessionsBooked', label: 'Sessions Booked', color: '#0B417A' },
            { field: 'sessionsConverted', label: 'Sessions Converted', color: '#059669' },
        ],
    },
    {
        key: 'applications',
        label: 'Applications',
        series: [
            { field: 'applicationsBooked', label: 'Applications Booked', color: '#4F46E5' },
            { field: 'applicationsConverted', label: 'Applications Converted', color: '#C2590F' },
        ],
    },
];

function PeriodToggle({ value, onChange, compact = false }) {
    return (
        <div
            className="inline-flex rounded-lg border border-secondary bg-secondary/40 p-0.5"
            role="group"
            aria-label="Time period filter"
        >
            {PERIODS.map((p) => (
                <button
                    key={p.key}
                    type="button"
                    onClick={() => onChange(p.key)}
                    className={`rounded-md font-semibold transition-colors ${
                        compact ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs'
                    } ${
                        value === p.key
                            ? 'bg-[#0B417A] dark:bg-brand-500 text-white shadow-xs'
                            : 'text-text-secondary hover:text-text'
                    }`}
                >
                    {compact ? p.short : p.label}
                </button>
            ))}
        </div>
    );
}

function MetricCard({ title, icon, period, onPeriodChange, primaryValue, secondaryLabel, secondaryValue, footerText, href }) {
    const periodText = PERIODS.find((p) => p.key === period)?.label || 'This Month';
    const conversionPct =
        secondaryValue !== undefined && primaryValue > 0
            ? Math.round((secondaryValue / primaryValue) * 100)
            : null;

    return (
        <div className="bg-primary border border-secondary rounded-xl p-5 shadow-sm flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/70 text-accent">
                        {icon}
                    </span>
                    <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary truncate">{title}</p>
                        <p className="text-[11px] text-muted">{periodText}</p>
                    </div>
                </div>
                <PeriodToggle value={period} onChange={onPeriodChange} compact />
            </div>

            {secondaryValue !== undefined ? (
                <div className="grid grid-cols-2 gap-3 pt-1">
                    <div className="rounded-lg bg-secondary/35 px-3 py-2.5">
                        <p className="text-[11px] font-medium text-text-secondary">Booked</p>
                        <p className="text-2xl font-bold text-text">{primaryValue}</p>
                    </div>
                    <div className="rounded-lg bg-secondary/35 px-3 py-2.5">
                        <p className="text-[11px] font-medium text-text-secondary flex items-center justify-between gap-1">
                            <span>{secondaryLabel}</span>
                            {conversionPct !== null && (
                                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                    {conversionPct}%
                                </span>
                            )}
                        </p>
                        <p className="text-2xl font-bold text-text">{secondaryValue}</p>
                    </div>
                </div>
            ) : (
                <div className="pt-1">
                    <p className="text-3xl font-bold text-text">{primaryValue}</p>
                </div>
            )}

            <div className="flex items-center justify-between border-t border-secondary pt-3 text-xs">
                <span className="text-text-secondary">{footerText}</span>
                {href && (
                    <Link href={href} className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                        View <ArrowUpRight size={13} />
                    </Link>
                )}
            </div>
        </div>
    );
}

function AnalyticsBarChart({ data, modeConfig }) {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const series = modeConfig.series;
    const maxVal = useMemo(() => {
        let peak = 0;
        for (const row of data) {
            for (const s of series) {
                const v = Number(row[s.field] || 0);
                if (v > peak) peak = v;
            }
        }
        return Math.max(peak, 4);
    }, [data, series]);

    const tickStep = Math.ceil(maxVal / 4);
    const yMax = tickStep * 4;
    const yTicks = [0, tickStep, tickStep * 2, tickStep * 3, yMax];

    const width = Math.max(680, data.length * 26);
    const height = 250;
    const padLeft = 34;
    const padRight = 16;
    const padTop = 16;
    const padBottom = 30;
    const plotW = width - padLeft - padRight;
    const plotH = height - padTop - padBottom;
    const groupW = data.length > 0 ? plotW / data.length : plotW;
    const barGap = 2;
    const maxBarW = series.length > 2 ? 9 : 14;
    const barW = Math.min(maxBarW, Math.max(4, (groupW * 0.72 - barGap * (series.length - 1)) / series.length));

    const labelStep = data.length > 16 ? 2 : 1;
    const hoveredRow = hoveredIndex !== null ? data[hoveredIndex] : null;

    return (
        <div>
            <div className="mb-3 flex flex-wrap items-center gap-4 text-xs">
                {series.map((s) => (
                    <span key={s.field} className="inline-flex items-center gap-1.5 font-medium text-text-secondary">
                        <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: s.color }} />
                        {s.label}
                    </span>
                ))}
            </div>

            <div className="mb-3 h-9 rounded-lg border border-secondary bg-secondary/40 px-3 flex items-center gap-3 overflow-x-auto whitespace-nowrap text-xs">
                {hoveredRow ? (
                    <>
                        <span className="font-bold text-text">{hoveredRow.label}:</span>
                        {series.map((s) => (
                            <span key={s.field} className="inline-flex items-center gap-1 text-text-secondary shrink-0">
                                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                                {s.label}: <strong className="text-text">{hoveredRow[s.field] ?? 0}</strong>
                            </span>
                        ))}
                    </>
                ) : (
                    <span className="text-text-secondary">Hover or tap any column below to inspect counts for that period.</span>
                )}
            </div>

            <div className="overflow-x-auto pb-1">
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full min-w-[540px] h-auto select-none"
                    role="img"
                    aria-label="Admin activity and conversion chart"
                    onMouseLeave={() => setHoveredIndex(null)}
                >
                    {yTicks.map((tick) => {
                        const y = padTop + plotH - (tick / yMax) * plotH;
                        return (
                            <g key={tick} style={{ pointerEvents: 'none' }}>
                                <line
                                    x1={padLeft}
                                    x2={width - padRight}
                                    y1={y}
                                    y2={y}
                                    stroke="currentColor"
                                    className="text-secondary"
                                    strokeDasharray={tick === 0 ? undefined : '3 3'}
                                />
                                <text
                                    x={padLeft - 8}
                                    y={y + 4}
                                    textAnchor="end"
                                    className="fill-current text-[10px] text-text-secondary"
                                >
                                    {tick}
                                </text>
                            </g>
                        );
                    })}

                    {data.map((row, idx) => {
                        const groupX = padLeft + idx * groupW;
                        const totalBarsW = series.length * barW + (series.length - 1) * barGap;
                        const startX = groupX + (groupW - totalBarsW) / 2;
                        const isHovered = hoveredIndex === idx;

                        return (
                            <g
                                key={`${row.label}-${idx}`}
                                onMouseEnter={() => setHoveredIndex((prev) => (prev === idx ? prev : idx))}
                                onClick={() => setHoveredIndex((prev) => (prev === idx ? null : idx))}
                                className="cursor-pointer"
                            >
                                <rect
                                    x={groupX}
                                    y={0}
                                    width={groupW}
                                    height={height}
                                    fill="transparent"
                                    pointerEvents="all"
                                />
                                <rect
                                    x={groupX + 1}
                                    y={padTop}
                                    width={Math.max(groupW - 2, 1)}
                                    height={plotH}
                                    rx={4}
                                    fill="currentColor"
                                    style={{ pointerEvents: 'none' }}
                                    className={isHovered ? 'text-secondary/35 transition-colors duration-100' : 'text-transparent'}
                                />
                                {series.map((s, sIdx) => {
                                    const val = Number(row[s.field] || 0);
                                    const barH = val > 0 ? Math.max(3, (val / yMax) * plotH) : 2;
                                    const x = startX + sIdx * (barW + barGap);
                                    const y = padTop + plotH - barH;
                                    return (
                                        <rect
                                            key={s.field}
                                            x={x}
                                            y={y}
                                            width={barW}
                                            height={barH}
                                            rx={2}
                                            fill={s.color}
                                            opacity={val > 0 ? 0.92 : 0.2}
                                            style={{ pointerEvents: 'none' }}
                                        />
                                    );
                                })}
                                {idx % labelStep === 0 && (
                                    <text
                                        x={groupX + groupW / 2}
                                        y={height - 8}
                                        textAnchor="middle"
                                        style={{ pointerEvents: 'none' }}
                                        className="fill-current text-[10px] font-medium text-text-secondary"
                                    >
                                        {row.label}
                                    </text>
                                )}
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
}

export default function AdminDashboardPage() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [globalPeriod, setGlobalPeriod] = useState('month');
    const [studentPeriod, setStudentPeriod] = useState('month');
    const [agentPeriod, setAgentPeriod] = useState('month');
    const [sessionPeriod, setSessionPeriod] = useState('month');
    const [appPeriod, setAppPeriod] = useState('month');
    const [chartPeriod, setChartPeriod] = useState('month');
    const [chartMode, setChartMode] = useState('overview');
    const { user } = useAuth();

    const fetchStats = useCallback(() => {
        setLoading(true);
        setError(null);
        api.get('/admin/dashboard-stats')
            .then((res) => setStats(res.data))
            .catch((err) => {
                console.error('Failed to fetch admin stats', err);
                setError(err.response?.data?.message || 'Failed to load dashboard metrics.');
            })
            .finally(() => setLoading(false));
    }, []);

    useEffect(() => {
        Promise.resolve().then(() => fetchStats());
    }, [fetchStats]);

    const handleGlobalPeriodChange = (period) => {
        setGlobalPeriod(period);
        setStudentPeriod(period);
        setAgentPeriod(period);
        setSessionPeriod(period);
        setAppPeriod(period);
        setChartPeriod(period);
    };

    if (loading) {
        return <AdminDashboardSkeleton />;
    }

    const firstName = user?.full_name ? user.full_name.split(' ')[0] : 'Admin';
    const periods = stats?.periods || { week: {}, month: {}, year: {} };
    const chartSeries = stats?.charts?.[chartPeriod] || [];
    const activeChartConfig = CHART_MODES.find((m) => m.key === chartMode) || CHART_MODES[0];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold mb-1">Welcome back, {firstName}!</h1>
                    <p className="text-text-secondary text-sm sm:text-base">
                        Track student growth, agent onboarding, session bookings, and application conversions.
                    </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-medium text-text-secondary hidden sm:inline">Filter all:</span>
                    <PeriodToggle value={globalPeriod} onChange={handleGlobalPeriodChange} />
                </div>
            </div>

            {error && (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-400">
                    <span role="alert">{error}</span>
                    <button
                        type="button"
                        onClick={fetchStats}
                        className="rounded-md bg-red-500/20 px-3 py-1.5 font-semibold text-red-200 hover:bg-red-500/30"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Time-Filtered Growth & Conversion KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
                <MetricCard
                    title="New Students Joined"
                    icon={<Users size={20} />}
                    period={studentPeriod}
                    onPeriodChange={setStudentPeriod}
                    primaryValue={periods[studentPeriod]?.newStudents ?? 0}
                    footerText={`Total students: ${stats?.totalStudents ?? 0}`}
                    href="/admin/students"
                />
                <MetricCard
                    title="New Agents Joined"
                    icon={<UserSquare size={20} />}
                    period={agentPeriod}
                    onPeriodChange={setAgentPeriod}
                    primaryValue={periods[agentPeriod]?.newAgents ?? 0}
                    footerText={`Total agents: ${stats?.totalAgents ?? 0}`}
                    href="/admin/agents"
                />
                <MetricCard
                    title="Counselling Sessions"
                    icon={<CalendarCheck size={20} />}
                    period={sessionPeriod}
                    onPeriodChange={setSessionPeriod}
                    primaryValue={periods[sessionPeriod]?.sessionsBooked ?? 0}
                    secondaryLabel="Converted"
                    secondaryValue={periods[sessionPeriod]?.sessionsConverted ?? 0}
                    footerText={`All-time sessions: ${stats?.totalAppointments ?? 0}`}
                    href="/admin/appointments"
                />
                <MetricCard
                    title="Applications"
                    icon={<FileText size={20} />}
                    period={appPeriod}
                    onPeriodChange={setAppPeriod}
                    primaryValue={periods[appPeriod]?.applicationsBooked ?? 0}
                    secondaryLabel="Converted"
                    secondaryValue={periods[appPeriod]?.applicationsConverted ?? 0}
                    footerText={`All-time applications: ${stats?.totalApplications ?? 0}`}
                    href="/admin/applications"
                />
            </div>

            {/* Chart & Catalog Summary */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
                <div className="bg-primary border border-secondary rounded-xl p-5 sm:p-6 shadow-sm xl:col-span-8 min-w-0">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 mb-4 border-b border-secondary">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/70 text-accent">
                                <TrendingUp size={18} />
                            </span>
                            <div>
                                <h2 className="text-base sm:text-lg font-bold text-text">Activity &amp; Conversion Chart</h2>
                                <p className="text-xs text-text-secondary">Compare onboarding, booked volume, and conversions over time</p>
                            </div>
                        </div>
                        <PeriodToggle value={chartPeriod} onChange={setChartPeriod} />
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-5" role="group" aria-label="Chart metrics">
                        {CHART_MODES.map((m) => (
                            <button
                                key={m.key}
                                type="button"
                                onClick={() => setChartMode(m.key)}
                                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                                    chartMode === m.key
                                        ? 'bg-[#0B417A] dark:bg-brand-500 text-white'
                                        : 'border border-secondary bg-secondary/30 text-text-secondary hover:text-text'
                                }`}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>

                    <AnalyticsBarChart data={chartSeries} modeConfig={activeChartConfig} />
                </div>

                <div className="bg-primary border border-secondary rounded-xl p-5 sm:p-6 shadow-sm xl:col-span-4 flex flex-col justify-between gap-4">
                    <div>
                        <h2 className="text-base sm:text-lg font-bold text-text mb-1">Platform Totals</h2>
                        <p className="text-xs text-text-secondary mb-4">Cumulative records across catalog and pipeline</p>
                        <div className="space-y-3">
                            <Link href="/admin/students" className="flex items-center justify-between rounded-lg bg-secondary/35 px-3.5 py-2.5 hover:bg-secondary/60 transition-colors">
                                <span className="flex items-center gap-2.5 text-sm font-medium text-text">
                                    <Users size={16} className="text-accent" /> Total Students
                                </span>
                                <span className="font-bold text-text">{stats?.totalStudents ?? 0}</span>
                            </Link>
                            <Link href="/admin/agents" className="flex items-center justify-between rounded-lg bg-secondary/35 px-3.5 py-2.5 hover:bg-secondary/60 transition-colors">
                                <span className="flex items-center gap-2.5 text-sm font-medium text-text">
                                    <UserSquare size={16} className="text-accent" /> Active Agents
                                </span>
                                <span className="font-bold text-text">{stats?.totalAgents ?? 0}</span>
                            </Link>
                            <div className="flex items-center justify-between rounded-lg bg-secondary/35 px-3.5 py-2.5">
                                <span className="flex items-center gap-2.5 text-sm font-medium text-text">
                                    <Users size={16} className="text-accent" /> Offline Agent Leads
                                </span>
                                <span className="font-bold text-text">{stats?.totalExternalReferrals ?? 0}</span>
                            </div>
                            <Link href="/admin/universities" className="flex items-center justify-between rounded-lg bg-secondary/35 px-3.5 py-2.5 hover:bg-secondary/60 transition-colors">
                                <span className="flex items-center gap-2.5 text-sm font-medium text-text">
                                    <Building size={16} className="text-accent" /> Partner Universities
                                </span>
                                <span className="font-bold text-text">{stats?.totalUniversities ?? 0}</span>
                            </Link>
                            <Link href="/admin/exams" className="flex items-center justify-between rounded-lg bg-secondary/35 px-3.5 py-2.5 hover:bg-secondary/60 transition-colors">
                                <span className="flex items-center gap-2.5 text-sm font-medium text-text">
                                    <BookOpen size={16} className="text-accent" /> Entrance Exams
                                </span>
                                <span className="font-bold text-text">{stats?.totalExams ?? 0}</span>
                            </Link>
                            <Link href="/admin/applications" className="flex items-center justify-between rounded-lg bg-secondary/35 px-3.5 py-2.5 hover:bg-secondary/60 transition-colors">
                                <span className="flex items-center gap-2.5 text-sm font-medium text-text">
                                    <FileText size={16} className="text-accent" /> Pending Applications
                                </span>
                                <span className="font-bold text-text">{stats?.pendingApplications ?? 0}</span>
                            </Link>
                        </div>
                    </div>

                    <div className="border-t border-secondary pt-3 text-xs text-text-secondary">
                        Total Accounts (including admins &amp; agents): <strong className="text-text">{stats?.totalUsers ?? 0}</strong>
                    </div>
                </div>
            </div>
        </div>
    );
}
