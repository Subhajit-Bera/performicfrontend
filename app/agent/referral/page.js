"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import api from '@/app/utils/api';
import { toast } from 'sonner';
import { Search, UserCheck, UserPlus, ArrowRight, Loader2 } from 'lucide-react';
import { StreamListSkeleton } from '@/app/components/Skeleton';

const INITIAL_EXTERNAL_FORM = {
    studentName: '',
    email: '',
    phoneNumber: '',
    stream: '',
    universityName: '',
    address: '',
};

export default function ReferStudentPage() {
    const [mode, setMode] = useState('external'); // 'external' | 'existing'
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [searching, setSearching] = useState(false);

    const [form, setForm] = useState(INITIAL_EXTERNAL_FORM);
    const [submittingExternal, setSubmittingExternal] = useState(false);
    const [streams, setStreams] = useState([]);
    const [universities, setUniversities] = useState([]);
    const searchControllerRef = useRef(null);

    useEffect(() => {
        Promise.all([api.get('/streams'), api.get('/universities')])
            .then(([sRes, uRes]) => {
                setStreams(Array.isArray(sRes.data) ? sRes.data : (sRes.data?.data || []));
                setUniversities(Array.isArray(uRes.data) ? uRes.data : (uRes.data?.data || []));
            })
            .catch(() => {});
        return () => searchControllerRef.current?.abort();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        searchControllerRef.current?.abort();
        const controller = new AbortController();
        searchControllerRef.current = controller;

        setSearching(true);
        try {
            const { data } = await api.get('/agent/search-user', {
                params: { name, contact },
                signal: controller.signal,
            });
            setSearchResults(Array.isArray(data) ? data : []);
            setHasSearched(true);
            if (!data || data.length === 0) {
                toast.info('No registered user found matching your search. You can add them using Refer New Student.');
            }
        } catch (error) {
            if (error?.code === 'ERR_CANCELED' || error?.name === 'CanceledError' || error?.name === 'AbortError') {
                return;
            }
            toast.error(error.response?.data?.message || 'Failed to search for user.');
        } finally {
            if (searchControllerRef.current === controller) {
                setSearching(false);
            }
        }
    };

    const handleReferExisting = async (userId) => {
        const promise = api.post('/agent/refer-user', { userId });
        toast.promise(promise, {
            loading: 'Referring student...',
            success: (res) => {
                setSearchResults((prev) =>
                    prev.map((user) =>
                        user.id === userId ? { ...user, referred_by: res.data.referred_by } : user
                    )
                );
                return `${res.data.full_name} has been marked as your referral.`;
            },
            error: (err) => err.response?.data?.message || 'Failed to refer student.',
        });
    };

    const prefillExternalFromSearch = () => {
        const looksLikeEmail = contact.includes('@');
        setForm({
            studentName: name.trim(),
            email: looksLikeEmail ? contact.trim() : '',
            phoneNumber: !looksLikeEmail ? contact.trim() : '',
            stream: '',
            universityName: '',
            address: '',
        });
        setMode('external');
    };

    const handleExternalSubmit = async (e) => {
        e.preventDefault();
        setSubmittingExternal(true);
        const promise = api.post('/agent/refer-external', form);
        toast.promise(promise, {
            loading: 'Submitting student referral...',
            success: (res) => {
                setForm(INITIAL_EXTERNAL_FORM);
                return `${res.data.full_name || form.studentName} has been added to your referrals!`;
            },
            error: (err) => err.response?.data?.message || 'Failed to submit referral.',
        });
        try {
            await promise;
        } catch {
            // toast handles error display
        } finally {
            setSubmittingExternal(false);
        }
    };

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold">Refer a Student</h1>
                    <p className="text-sm text-text-secondary mt-1">
                        Submit a referral for a student without an account or link an existing registered student.
                    </p>
                </div>
                <Link
                    href="/agent"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline shrink-0"
                >
                    View My Referrals <ArrowRight size={15} />
                </Link>
            </div>

            {/* Mode Switcher */}
            <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Referral methods">
                <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'external'}
                    onClick={() => setMode('external')}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                        mode === 'external'
                            ? 'bg-[#0B417A] dark:bg-brand-500 text-white shadow-xs'
                            : 'bg-primary border border-secondary text-text-secondary hover:text-text'
                    }`}
                >
                    <UserPlus size={17} /> Refer New Student (No Account)
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'existing'}
                    onClick={() => setMode('existing')}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                        mode === 'existing'
                            ? 'bg-[#0B417A] dark:bg-brand-500 text-white shadow-xs'
                            : 'bg-primary border border-secondary text-text-secondary hover:text-text'
                    }`}
                >
                    <Search size={17} /> Search Existing Account
                </button>
            </div>

            {mode === 'external' ? (
                <div className="bg-primary p-5 sm:p-6 lg:p-8 rounded-xl border border-secondary shadow-sm max-w-3xl">
                    <h2 className="text-lg font-bold text-text mb-1">New Student Referral Details</h2>
                    <p className="text-xs sm:text-sm text-text-secondary mb-6">
                        Refer students who do not yet have a PerFormic website account. Attribution carries over automatically if they register later with the same email.
                    </p>

                    <form onSubmit={handleExternalSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="ext-name" className="block text-sm font-medium text-text-secondary mb-1">
                                    Student Name *
                                </label>
                                <input
                                    id="ext-name"
                                    type="text"
                                    required
                                    minLength={2}
                                    value={form.studentName}
                                    onChange={(e) => setForm((p) => ({ ...p, studentName: e.target.value }))}
                                    placeholder="e.g. Riya Sharma"
                                    className="w-full bg-secondary/40 border border-secondary rounded-lg p-3 text-sm text-text focus:outline-none focus:border-accent"
                                />
                            </div>
                            <div>
                                <label htmlFor="ext-email" className="block text-sm font-medium text-text-secondary mb-1">
                                    Student Email *
                                </label>
                                <input
                                    id="ext-email"
                                    type="email"
                                    required
                                    value={form.email}
                                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                                    placeholder="riya@example.com"
                                    className="w-full bg-secondary/40 border border-secondary rounded-lg p-3 text-sm text-text focus:outline-none focus:border-accent"
                                />
                            </div>
                            <div>
                                <label htmlFor="ext-phone" className="block text-sm font-medium text-text-secondary mb-1">
                                    Phone Number *
                                </label>
                                <input
                                    id="ext-phone"
                                    type="tel"
                                    required
                                    value={form.phoneNumber}
                                    onChange={(e) => setForm((p) => ({ ...p, phoneNumber: e.target.value }))}
                                    placeholder="+91 9876543210"
                                    className="w-full bg-secondary/40 border border-secondary rounded-lg p-3 text-sm text-text focus:outline-none focus:border-accent"
                                />
                            </div>
                            <div>
                                <label htmlFor="ext-stream" className="block text-sm font-medium text-text-secondary mb-1">
                                    Preferred Stream *
                                </label>
                                <input
                                    id="ext-stream"
                                    type="text"
                                    required
                                    list="referral-streams-list"
                                    value={form.stream}
                                    onChange={(e) => setForm((p) => ({ ...p, stream: e.target.value }))}
                                    placeholder="e.g. Engineering, Medical, Management"
                                    className="w-full bg-secondary/40 border border-secondary rounded-lg p-3 text-sm text-text focus:outline-none focus:border-accent"
                                />
                                <datalist id="referral-streams-list">
                                    {streams.map((s) => (
                                        <option key={s.id} value={s.name} />
                                    ))}
                                </datalist>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="ext-university" className="block text-sm font-medium text-text-secondary mb-1">
                                Target University / College Name *
                            </label>
                            <input
                                id="ext-university"
                                type="text"
                                required
                                list="referral-universities-list"
                                value={form.universityName}
                                onChange={(e) => setForm((p) => ({ ...p, universityName: e.target.value }))}
                                placeholder="Select or type university name"
                                className="w-full bg-secondary/40 border border-secondary rounded-lg p-3 text-sm text-text focus:outline-none focus:border-accent"
                            />
                            <datalist id="referral-universities-list">
                                {universities.map((u) => (
                                    <option key={u.id} value={u.name} />
                                ))}
                            </datalist>
                        </div>

                        <div>
                            <label htmlFor="ext-address" className="block text-sm font-medium text-text-secondary mb-1">
                                Full Address *
                            </label>
                            <textarea
                                id="ext-address"
                                rows={3}
                                required
                                value={form.address}
                                onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
                                placeholder="Street / Area, City, State, PIN code"
                                className="w-full bg-secondary/40 border border-secondary rounded-lg p-3 text-sm text-text focus:outline-none focus:border-accent"
                            />
                        </div>

                        <div className="pt-2 flex flex-wrap items-center gap-3">
                            <button
                                type="submit"
                                disabled={submittingExternal}
                                className="bg-[#0B417A] hover:bg-[#082F59] dark:bg-brand-500 dark:hover:bg-brand-600 text-white font-bold py-3 px-6 rounded-lg inline-flex items-center gap-2 transition-colors disabled:opacity-60"
                            >
                                {submittingExternal ? <Loader2 size={18} className="animate-spin" /> : <UserPlus size={18} />}
                                <span>{submittingExternal ? 'Submitting Referral...' : 'Submit Referral'}</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setForm(INITIAL_EXTERNAL_FORM)}
                                className="px-4 py-3 text-sm font-semibold text-text-secondary hover:text-text"
                            >
                                Reset
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="bg-primary p-4 sm:p-6 rounded-xl border border-secondary shadow-sm">
                    <h2 className="text-lg font-bold text-text mb-1">Link an Existing Registered Student</h2>
                    <p className="text-xs sm:text-sm text-text-secondary mb-5">
                        Search by exact student email or phone number along with their name to attach your referral.
                    </p>
                    <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 mb-6">
                        <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Student's Full Name"
                            required
                            className="w-full bg-secondary/40 border border-secondary rounded-lg p-3 text-sm focus:outline-none focus:border-accent"
                        />
                        <input
                            value={contact}
                            onChange={(e) => setContact(e.target.value)}
                            placeholder="Student's Email or Phone"
                            required
                            className="w-full bg-secondary/40 border border-secondary rounded-lg p-3 text-sm focus:outline-none focus:border-accent"
                        />
                        <button
                            type="submit"
                            disabled={searching}
                            className="bg-[#0B417A] hover:bg-[#082F59] dark:bg-brand-500 text-white font-bold py-3 px-6 rounded-lg flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
                        >
                            {searching ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />} Search
                        </button>
                    </form>

                    <div className={`space-y-3 transition-opacity duration-150 ${searching && hasSearched ? 'opacity-60' : 'opacity-100'}`}>
                        {searching && !hasSearched ? (
                            <StreamListSkeleton count={3} />
                        ) : searchResults.length > 0 ? (
                            searchResults.map((user) => (
                                <div key={user.id} className="bg-secondary/40 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                    <div>
                                        <p className="font-semibold text-text">{user.full_name}</p>
                                        <p className="text-sm text-text-secondary">{user.email} | {user.phone_number || 'No Phone'}</p>
                                    </div>
                                    {user.referred_by ? (
                                        <span className="text-sm font-semibold text-amber-500">Already Referred</span>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={() => handleReferExisting(user.id)}
                                            className="bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold py-2 px-4 rounded-lg inline-flex items-center gap-2 shrink-0"
                                        >
                                            <UserCheck size={16} /> Mark as My Referral
                                        </button>
                                    )}
                                </div>
                            ))
                        ) : hasSearched ? (
                            <div className="rounded-lg border border-dashed border-secondary bg-secondary/20 p-5 text-center space-y-3">
                                <p className="text-sm text-text-secondary">
                                    No registered account matched <strong>{name}</strong> ({contact}).
                                </p>
                                <button
                                    type="button"
                                    onClick={prefillExternalFromSearch}
                                    className="inline-flex items-center gap-2 rounded-lg bg-[#0B417A] dark:bg-brand-500 px-4 py-2 text-xs font-bold text-white"
                                >
                                    <UserPlus size={15} /> Refer as New Unregistered Student
                                </button>
                            </div>
                        ) : null}
                    </div>
                </div>
            )}
        </div>
    );
}
