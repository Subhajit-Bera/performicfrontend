"use client";
import { measure } from '../search/events';
import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { Calendar, PenSquare, Loader2, Clock, CheckCircle2, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'sonner';
import { AppointmentsListSkeleton, BookAppointmentSkeleton } from '@/app/components/Skeleton';

export default function BookAppointmentPage() {
    const { isAuthenticated, loading, profileCompletion } = useAuth();
    const { t, translateLabel } = useLanguage();
    const [date, setDate] = useState('');
    const [notes, setNotes] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [myAppointments, setMyAppointments] = useState([]);
    const [fetchingAppts, setFetchingAppts] = useState(false);
    const [activeTab, setActiveTab] = useState('book'); // 'book' | 'my-sessions'

    const fetchUserAppointments = useCallback(async () => {
        if (!isAuthenticated) return;
        setFetchingAppts(true);
        try {
            const { data } = await api.get('/users/appointments');
            setMyAppointments(data);
        } catch (err) {
            console.error('Failed to fetch user appointments:', err);
        } finally {
            setFetchingAppts(false);
        }
    }, [isAuthenticated]);

    useEffect(() => {
        if (isAuthenticated) {
            Promise.resolve().then(() => fetchUserAppointments());
        }
    }, [isAuthenticated, fetchUserAppointments]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!date) {
            toast.error(t('booking.selectDateError'));
            return;
        }

        const selectedDate = new Date(date);
        if (selectedDate <= new Date()) {
            toast.error(t('booking.futureDateError'));
            return;
        }

        setIsSubmitting(true);
        try {
            await api.post('/users/book-appointment', { date, notes });
            measure('booking_confirmed');
            toast.success(t('booking.bookSuccessToast'));
            setDate('');
            setNotes('');
            fetchUserAppointments();
            setActiveTab('my-sessions');
        } catch (err) {
            toast.error(err.response?.data?.message || t('booking.bookErrorToast'));
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = async (appointmentId) => {
        if (!confirm(t('booking.cancelConfirm'))) return;
        try {
            await api.put(`/users/appointments/${appointmentId}/cancel`);
            toast.success(t('booking.cancelSuccess'));
            fetchUserAppointments();
        } catch (err) {
            toast.error(err.response?.data?.message || t('booking.cancelError'));
        }
    };

    const setQuickSlot = (daysAhead, hour, minute = 0) => {
        const target = new Date();
        target.setDate(target.getDate() + daysAhead);
        target.setHours(hour, minute, 0, 0);
        // Format to YYYY-MM-DDTHH:mm for datetime-local
        const pad = (n) => String(n).padStart(2, '0');
        const formatted = `${target.getFullYear()}-${pad(target.getMonth() + 1)}-${pad(target.getDate())}T${pad(target.getHours())}:${pad(target.getMinutes())}`;
        setDate(formatted);
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Booked':
                return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30"><Clock size={12} /> {t('booking.badgeBooked')}</span>;
            case 'Called':
                return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200 dark:bg-sky-500/20 dark:text-sky-400 dark:border-sky-500/30"><CheckCircle2 size={12} /> {t('booking.badgeCalled')}</span>;
            case 'Converted':
                return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/20 dark:text-indigo-300 dark:border-indigo-500/30"><CheckCircle2 size={12} /> {t('booking.badgeConverted')}</span>;
            case 'Cancelled':
                return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/20 dark:text-rose-400 dark:border-rose-500/30"><XCircle size={12} /> {t('booking.badgeCancelled')}</span>;
            default:
                return <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-ink-700 text-text-secondary border border-ink-600">{translateLabel('status', status)}</span>;
        }
    };

    if (loading) {
        return (
            <>
                <Header />
                <BookAppointmentSkeleton />
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="pt-24 min-h-screen bg-background pb-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl md:text-4xl font-bold mb-3 text-text">{t('booking.title')}</h1>
                        <p className="text-text-secondary max-w-xl mx-auto">
                            {t('booking.subtitle')}
                        </p>
                    </div>

                    {/* Navigation Tabs */}
                    {isAuthenticated && (
                        <div className="flex border-b border-secondary mb-8 justify-center gap-4">
                            <button
                                onClick={() => setActiveTab('book')}
                                className={`pb-3 px-6 font-semibold transition-colors flex items-center gap-2 ${
                                    activeTab === 'book'
                                        ? 'text-accent border-b-2 border-accent'
                                        : 'text-text-secondary hover:text-text'
                                }`}
                            >
                                <Calendar size={18} /> {t('booking.tabBook')}
                            </button>
                            <button
                                onClick={() => setActiveTab('my-sessions')}
                                className={`pb-3 px-6 font-semibold transition-colors flex items-center gap-2 ${
                                    activeTab === 'my-sessions'
                                        ? 'text-accent border-b-2 border-accent'
                                        : 'text-text-secondary hover:text-text'
                                }`}
                            >
                                <Clock size={18} /> {t('booking.tabMySessions')} ({myAppointments.length})
                            </button>
                        </div>
                    )}

                    {!isAuthenticated ? (
                        <div className="max-w-md mx-auto bg-primary rounded-xl p-8 border border-secondary text-center shadow-lg">
                            <AlertCircle size={48} className="mx-auto text-accent mb-4" />
                            <h2 className="text-2xl font-bold mb-2">{t('booking.signInTitle')}</h2>
                            <p className="text-text-secondary mb-6 text-sm">
                                {t('booking.signInBody')}
                            </p>
                            <Link href="/login" className="inline-block w-full bg-accent hover:bg-accent-hover text-white font-bold py-3 px-6 rounded-lg transition-colors">
                                {t('booking.signInBtn')}
                            </Link>
                        </div>
                    ) : profileCompletion < 100 ? (
                        <div className="max-w-lg mx-auto bg-primary rounded-xl p-8 border border-secondary text-center shadow-lg">
                            <div className="w-16 h-16 rounded-full bg-accent/20 text-accent flex items-center justify-center mx-auto mb-4 font-bold text-xl">
                                {profileCompletion}%
                            </div>
                            <h2 className="text-2xl font-bold mb-2">{t('booking.completeProfileTitle')}</h2>
                            <p className="text-text-secondary mb-6 text-sm">
                                {t('booking.completeProfileBody')}
                            </p>
                            <Link href="/profile?action=complete&redirect=/book-appointment" className="inline-block bg-accent hover:bg-accent-hover text-white font-bold py-3 px-8 rounded-lg transition-colors">
                                {t('booking.completeProfileBtn')}
                            </Link>
                        </div>
                    ) : activeTab === 'book' ? (
                        <div className="max-w-xl mx-auto bg-primary rounded-xl p-8 border border-secondary shadow-xl">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-text">
                                <Calendar className="text-accent" size={22} /> {t('booking.selectTimeTitle')}
                            </h2>

                            {/* Quick Slot Shortcuts */}
                            <div className="mb-6">
                                <label className="block text-xs font-medium text-text-secondary mb-2 uppercase tracking-wide">
                                    {t('booking.suggestedSlots')}
                                </label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setQuickSlot(1, 10, 0)}
                                        className="text-xs p-2.5 rounded-lg border border-secondary/70 bg-secondary/20 hover:bg-accent/20 hover:border-accent text-text transition-all"
                                    >
                                        {t('booking.tomorrow10')}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setQuickSlot(1, 14, 0)}
                                        className="text-xs p-2.5 rounded-lg border border-secondary/70 bg-secondary/20 hover:bg-accent/20 hover:border-accent text-text transition-all"
                                    >
                                        {t('booking.tomorrow2')}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setQuickSlot(2, 11, 0)}
                                        className="text-xs p-2.5 rounded-lg border border-secondary/70 bg-secondary/20 hover:bg-accent/20 hover:border-accent text-text transition-all"
                                    >
                                        {t('booking.in2Days11')}
                                    </button>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="date" className="block text-sm font-medium text-text mb-2">
                                        {t('booking.customDateLabel')}
                                    </label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                                        <input
                                            type="datetime-local"
                                            id="date"
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            required
                                            className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-3 pl-10 focus:outline-none focus:border-accent text-text"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="notes" className="block text-sm font-medium text-text mb-2">
                                        {t('booking.topicLabel')}
                                    </label>
                                    <div className="relative">
                                        <PenSquare className="absolute left-3 top-4 text-text-secondary" size={20} />
                                        <textarea
                                            id="notes"
                                            rows="4"
                                            value={notes}
                                            onChange={(e) => setNotes(e.target.value)}
                                            placeholder={t('booking.topicPlaceholder')}
                                            className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-3 pl-10 focus:outline-none focus:border-accent text-text"
                                        ></textarea>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-accent text-white font-bold py-3.5 rounded-lg hover:bg-accent-hover transition-all flex items-center justify-center gap-2 disabled:bg-accent/50 shadow-lg cursor-pointer"
                                >
                                    {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Calendar size={20} />}
                                    <span>{t('booking.submitBtn')}</span>
                                </button>
                            </form>
                        </div>
                    ) : (
                        /* My Sessions Dashboard Tab */
                        <div className="max-w-2xl mx-auto space-y-4">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-bold">{t('booking.yourSessionsTitle')}</h2>
                                <button
                                    onClick={fetchUserAppointments}
                                    disabled={fetchingAppts}
                                    className="text-xs flex items-center gap-1.5 text-accent hover:underline cursor-pointer"
                                >
                                    <RefreshCw size={14} className={fetchingAppts ? 'animate-spin' : ''} /> {t('booking.refresh')}
                                </button>
                            </div>

                            {fetchingAppts && myAppointments.length === 0 ? (
                                <AppointmentsListSkeleton count={3} />
                            ) : myAppointments.length === 0 ? (
                                <div className="text-center py-12 bg-primary rounded-xl border border-secondary p-8">
                                    <Calendar size={48} className="mx-auto text-secondary mb-3" />
                                    <p className="text-lg font-medium text-text mb-2">{t('booking.noSessionsTitle')}</p>
                                    <p className="text-sm text-text-secondary mb-6">{t('booking.noSessionsBody')}</p>
                                    <button
                                        onClick={() => setActiveTab('book')}
                                        className="bg-accent hover:bg-accent-hover text-white font-semibold py-2 px-6 rounded-lg transition-colors cursor-pointer"
                                    >
                                        {t('booking.scheduleFirst')}
                                    </button>
                                </div>
                            ) : (
                                myAppointments.map((appt) => (
                                    <div
                                        key={appt.id}
                                        className="bg-primary border border-secondary rounded-xl p-6 transition-all hover:border-accent/40 shadow-md"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-secondary/50">
                                            <div>
                                                <div className="text-xs text-text-secondary uppercase tracking-wider mb-1">
                                                    {t('booking.sessionTime')}
                                                </div>
                                                <div className="text-lg font-bold text-text flex items-center gap-2">
                                                    <Calendar size={18} className="text-accent" />
                                                    {new Date(appt.appointment_date).toLocaleString(undefined, {
                                                        weekday: 'short',
                                                        month: 'short',
                                                        day: 'numeric',
                                                        year: 'numeric',
                                                        hour: '2-digit',
                                                        minute: '2-digit'
                                                    })}
                                                </div>
                                            </div>
                                            <div>{getStatusBadge(appt.status)}</div>
                                        </div>

                                        {appt.notes && (
                                            <div className="text-sm text-text-secondary mb-4 bg-secondary/20 p-3 rounded-lg">
                                                <span className="font-semibold text-text">{t('booking.notesLabel')}</span> {appt.notes}
                                            </div>
                                        )}

                                        <div className="flex items-center justify-between text-xs text-text-secondary">
                                            <span>{t('booking.bookedOn', { date: new Date(appt.created_at).toLocaleDateString() })}</span>
                                            {appt.status === 'Booked' && (
                                                <button
                                                    onClick={() => handleCancel(appt.id)}
                                                    className="text-rose-400 hover:text-rose-300 font-semibold cursor-pointer"
                                                >
                                                    {t('booking.cancelSession')}
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}
