"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import api from '../../../utils/api';
import { toast } from 'sonner';
import {
    ChevronLeft, User, Phone, Mail, MapPin, GraduationCap, Building2,
    HelpCircle, CalendarDays, FileText, UserCheck, ShieldCheck, ExternalLink,
} from 'lucide-react';
import { TableSkeleton } from '@/app/components/Skeleton';

const APPLICATION_STATUSES = ['Applied', 'Called', 'Converted', 'Rejected'];
const APPOINTMENT_STATUSES = ['Booked', 'Called', 'Converted', 'Completed', 'Cancelled', 'No Show'];

const ProfileField = ({ icon, label, value }) => (
    <div className="flex items-start gap-3 rounded-lg border border-secondary bg-secondary/20 p-3.5 min-w-0">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary border border-secondary text-accent">
            {icon}
        </span>
        <div className="min-w-0">
            <p className="text-xs font-medium text-text-secondary">{label}</p>
            <p className="mt-0.5 text-sm font-semibold text-text break-words">
                {value || <span className="font-normal italic text-muted">Not provided</span>}
            </p>
        </div>
    </div>
);

export default function StudentDetailPage() {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchStudent = useCallback(() => {
        if (!id) return;
        setLoading(true);
        setError(null);
        api.get(`/admin/students/${id}`)
            .then((res) => setData(res.data))
            .catch((err) => {
                const msg = err.response?.data?.message || 'Could not load student details.';
                setError(msg);
                toast.error(msg);
            })
            .finally(() => setLoading(false));
    }, [id]);

    useEffect(() => {
        Promise.resolve().then(() => fetchStudent());
    }, [fetchStudent]);

    const handleApplicationStatus = (applicationId, status) => {
        toast.promise(api.put(`/admin/applications/${applicationId}`, { status }), {
            loading: 'Updating application status...',
            success: () => {
                fetchStudent();
                return 'Application status updated.';
            },
            error: (err) => {
                fetchStudent();
                return err.response?.data?.message || 'Failed to update application status.';
            },
        });
    };

    const handleAppointmentStatus = (appointmentId, status) => {
        toast.promise(api.put(`/admin/appointments/${appointmentId}/status`, { status }), {
            loading: 'Updating appointment status...',
            success: () => {
                fetchStudent();
                return 'Appointment status updated.';
            },
            error: (err) => {
                fetchStudent();
                return err.response?.data?.message || 'Failed to update appointment status.';
            },
        });
    };

    if (loading) {
        return (
            <div className="space-y-6 animate-pulse">
                <div className="h-4 w-36 rounded bg-ink-700" />
                <div className="bg-primary border border-secondary rounded-xl p-5 sm:p-6 shadow-sm space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-secondary">
                        <div className="flex items-center gap-4">
                            <div className="h-14 w-14 rounded-full bg-ink-700 shrink-0" />
                            <div className="space-y-2">
                                <div className="h-7 w-56 rounded bg-ink-700" />
                                <div className="h-4 w-44 rounded bg-ink-700/70" />
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <div className="h-6 w-24 rounded-full bg-ink-700/70" />
                            <div className="h-6 w-28 rounded-full bg-ink-700/70" />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                            <div key={i} className="h-16 rounded-lg bg-ink-700/60" />
                        ))}
                    </div>
                </div>
                <div className="bg-primary border border-secondary rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
                    <div className="h-6 w-52 rounded bg-ink-700" />
                    <table className="w-full text-left text-sm">
                        <tbody><TableSkeleton rows={3} cols={4} colWidths={['32%', '28%', '20%', '20%']} /></tbody>
                    </table>
                </div>
                <div className="bg-primary border border-secondary rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
                    <div className="h-6 w-56 rounded bg-ink-700" />
                    <table className="w-full text-left text-sm">
                        <tbody><TableSkeleton rows={3} cols={4} colWidths={['28%', '32%', '20%', '20%']} /></tbody>
                    </table>
                </div>
            </div>
        );
    }

    if (error || !data?.student) {
        return (
            <div>
                <Link href="/admin/students" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-6">
                    <ChevronLeft size={18} /> Back to Students
                </Link>
                <div className="bg-primary border border-secondary rounded-xl p-8 text-center space-y-4">
                    <p className="text-lg font-semibold text-text">{error || 'Student not found.'}</p>
                    {error && (
                        <button type="button" onClick={fetchStudent} className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white">
                            Retry
                        </button>
                    )}
                </div>
            </div>
        );
    }

    const { student, applications = [], appointments = [] } = data;
    const streamValue = student.choice_of_stream === 'Other' ? student.choice_of_stream_other : student.choice_of_stream;
    const entryLevelValue = student.entry_level === 'Other' ? student.entry_level_other : student.entry_level;
    const howHeardValue = student.how_heard === 'Other' ? student.how_heard_other : student.how_heard;

    return (
        <div className="space-y-6">
            <div>
                <Link href="/admin/students" className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text mb-4">
                    <ChevronLeft size={18} /> Back to Students List
                </Link>

                {/* Header & Summary Card */}
                <div className="bg-primary border border-secondary rounded-xl p-5 sm:p-6 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-secondary">
                        <div className="flex items-center gap-4 min-w-0">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-secondary text-accent">
                                <User size={28} />
                            </div>
                            <div className="min-w-0">
                                <h1 className="text-2xl sm:text-3xl font-bold text-text break-words">{student.full_name}</h1>
                                <p className="text-sm text-text-secondary flex items-center gap-1.5 mt-0.5 break-all">
                                    <Mail size={14} className="shrink-0" /> {student.email}
                                </p>
                                <p className="text-xs text-text-secondary mt-1">
                                    Joined {new Date(student.created_at).toLocaleDateString()}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                                    student.profile_completion === 100
                                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 dark:border-transparent dark:bg-emerald-500/20 dark:text-emerald-300'
                                        : 'bg-amber-50 text-amber-700 border border-amber-200 dark:border-transparent dark:bg-amber-500/20 dark:text-amber-300'
                                }`}
                            >
                                Profile {student.profile_completion ?? 0}%
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary bg-secondary/40 px-3 py-1 text-xs font-semibold text-text">
                                {applications.length} {applications.length === 1 ? 'Application' : 'Applications'}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-secondary bg-secondary/40 px-3 py-1 text-xs font-semibold text-text">
                                {appointments.length} {appointments.length === 1 ? 'Session' : 'Sessions'}
                            </span>
                        </div>
                    </div>

                    {/* Full Profile Details */}
                    <div className="mt-6">
                        <h2 className="text-base font-bold text-text mb-4">Complete Profile Details</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <ProfileField icon={<Phone size={18} />} label="Phone Number" value={student.phone_number} />
                            <ProfileField icon={<Phone size={18} />} label="WhatsApp Number" value={student.whatsapp_number} />
                            <ProfileField icon={<MapPin size={18} />} label="State / Hometown" value={student.state_hometown} />
                            <ProfileField icon={<GraduationCap size={18} />} label="Choice of Stream" value={streamValue} />
                            <ProfileField icon={<Building2 size={18} />} label="Entry Level" value={entryLevelValue} />
                            <ProfileField icon={<HelpCircle size={18} />} label="Source / Where They Heard" value={howHeardValue} />
                            <ProfileField
                                icon={<ShieldCheck size={18} />}
                                label="Sign-up Method"
                                value={student.google_id ? 'Google OAuth' : 'Email & Password'}
                            />
                            <ProfileField
                                icon={<UserCheck size={18} />}
                                label="Referral Status"
                                value={student.referral_status || 'Not Referred'}
                            />
                            <div className="flex items-start gap-3 rounded-lg border border-secondary bg-secondary/20 p-3.5 min-w-0">
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary border border-secondary text-accent">
                                    <UserCheck size={18} />
                                </span>
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-text-secondary">Referred By Agent</p>
                                    {student.referrer ? (
                                        <Link
                                            href={`/admin/agents/${student.referrer.id}`}
                                            className="mt-0.5 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline break-words"
                                        >
                                            <span>{student.referrer.full_name}</span>
                                            <ExternalLink size={12} />
                                        </Link>
                                    ) : (
                                        <p className="mt-0.5 text-sm italic text-muted">Direct registration</p>
                                    )}
                                    {student.external_referral?.university_name && (
                                        <p className="text-xs text-text-secondary mt-1">
                                            Initial interest: {student.external_referral.university_name}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* University Applications */}
            <div className="bg-primary border border-secondary rounded-xl p-5 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                        <FileText size={20} className="text-accent" />
                        University Applications ({applications.length})
                    </h2>
                </div>
                {applications.length === 0 ? (
                    <p className="text-sm text-text-secondary py-6 text-center bg-secondary/20 rounded-lg">
                        This student has not applied to any universities yet.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm min-w-[600px]">
                            <thead className="bg-secondary/50">
                                <tr>
                                    <th className="p-3.5 font-semibold">University</th>
                                    <th className="p-3.5 font-semibold">Course(s)</th>
                                    <th className="p-3.5 font-semibold">Applied On</th>
                                    <th className="p-3.5 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.map((app) => (
                                    <tr key={app.id} className="border-b border-secondary last:border-b-0">
                                        <td className="p-3.5">
                                            {app.university_slug ? (
                                                <Link
                                                    href={`/universities/${app.university_slug}`}
                                                    className="font-semibold text-text hover:text-accent transition-colors"
                                                >
                                                    {app.university_name}
                                                </Link>
                                            ) : (
                                                <span className="font-semibold text-text">{app.university_name}</span>
                                            )}
                                            {app.university_location && (
                                                <p className="text-xs text-text-secondary">{app.university_location}</p>
                                            )}
                                        </td>
                                        <td className="p-3.5 text-text-secondary">{app.course_name || 'General Application'}</td>
                                        <td className="p-3.5 text-text-secondary whitespace-nowrap">
                                            {new Date(app.applied_at).toLocaleDateString()}
                                        </td>
                                        <td className="p-3.5">
                                            <select
                                                value={app.status}
                                                aria-label={`Status for application ${app.id}`}
                                                onChange={(e) => handleApplicationStatus(app.id, e.target.value)}
                                                className="bg-secondary/50 border border-secondary rounded-md px-2 py-1 text-sm focus:outline-none focus:border-accent"
                                            >
                                                {APPLICATION_STATUSES.map((s) => (
                                                    <option key={s} value={s}>{s}</option>
                                                ))}
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Counselling Appointments */}
            <div className="bg-primary border border-secondary rounded-xl p-5 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
                        <CalendarDays size={20} className="text-accent" />
                        Counselling Appointments ({appointments.length})
                    </h2>
                </div>
                {appointments.length === 0 ? (
                    <p className="text-sm text-text-secondary py-6 text-center bg-secondary/20 rounded-lg">
                        No counselling sessions booked by this student yet.
                    </p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm min-w-[600px]">
                            <thead className="bg-secondary/50">
                                <tr>
                                    <th className="p-3.5 font-semibold">Scheduled Date &amp; Time</th>
                                    <th className="p-3.5 font-semibold">Notes</th>
                                    <th className="p-3.5 font-semibold">Booked On</th>
                                    <th className="p-3.5 font-semibold">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {appointments.map((appt) => (
                                    <tr key={appt.id} className="border-b border-secondary last:border-b-0">
                                        <td className="p-3.5 font-medium text-text whitespace-nowrap">
                                            {new Date(appt.appointment_date).toLocaleString()}
                                        </td>
                                        <td className="p-3.5 text-text-secondary max-w-md break-words">
                                            {appt.notes || <span className="italic text-muted">No notes</span>}
                                        </td>
                                        <td className="p-3.5 text-text-secondary whitespace-nowrap">
                                            {new Date(appt.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="p-3.5">
                                            <select
                                                value={appt.status}
                                                aria-label={`Status for appointment ${appt.id}`}
                                                onChange={(e) => handleAppointmentStatus(appt.id, e.target.value)}
                                                className="bg-secondary/50 border border-secondary rounded-md px-2 py-1 text-sm focus:outline-none focus:border-accent"
                                            >
                                                {APPOINTMENT_STATUSES.map((s) => (
                                                    <option key={s} value={s}>{s}</option>
                                                ))}
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
