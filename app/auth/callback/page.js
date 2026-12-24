"use client";

import { useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import api, { setAccessToken } from '../../utils/api';
import { homePathForRole, useAuth } from '../../context/AuthContext';
import { AuthCallbackSkeleton } from '../../components/Skeleton';

function CallbackHandler() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { revalidateUser } = useAuth();
    const [error, setError] = useState(null);
    const started = useRef(false);

    useEffect(() => {
        if (started.current) return;
        started.current = true;

        const code = searchParams.get('code');
        if (!code) {
            Promise.resolve().then(() => setError('The sign-in link is incomplete. Please try again.'));
            return;
        }

        const finish = async () => {
            try {
                const { data } = await api.post('/auth/oauth/exchange', { code });
                setAccessToken(data.accessToken);
                const nextUser = await revalidateUser();
                if (!nextUser) {
                    setError('Google sign-in could not load your account. Please try again.');
                    return;
                }
                router.replace(homePathForRole(nextUser.role));
            } catch (exchangeError) {
                setError(
                    exchangeError?.response?.data?.message ||
                    'Google sign-in could not be completed. Please try again.'
                );
            }
        };

        finish();
    }, [revalidateUser, router, searchParams]);

    if (error) {
        return (
            <main id="main-content" className="min-h-screen flex items-center justify-center bg-background px-4">
                <div className="max-w-md w-full bg-surface border border-border rounded-xl p-8 text-center shadow-lg">
                    <h1 className="text-xl font-bold text-text mb-3">Sign-in failed</h1>
                    <p className="text-text-secondary mb-6">{error}</p>
                    <button
                        type="button"
                        onClick={() => router.push('/login')}
                        className="bg-accent hover:bg-accent-hover text-white font-semibold py-2 px-6 rounded-lg transition-colors"
                    >
                        Back to sign in
                    </button>
                </div>
            </main>
        );
    }

    return <AuthCallbackSkeleton />;
}

export default function AuthCallbackPage() {
    return (
        <Suspense fallback={<AuthCallbackSkeleton />}>
            <CallbackHandler />
        </Suspense>
    );
}
