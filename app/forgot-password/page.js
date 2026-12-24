"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import EmailCodeFields from '../components/EmailCodeFields';
import { useLanguage } from '../context/LanguageContext';
import api from '../utils/api';
import { authErrorMessage, usePendingCode } from '../utils/emailCode';

export default function ForgotPasswordPage() {
    const { t } = useLanguage();
    const router = useRouter();
    const { pending, start, clear } = usePendingCode('performic_reset');
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const run = async (work) => {
        setLoading(true);
        try {
            await work();
        } catch (error) {
            toast.error(authErrorMessage(error, t, 'auth.resetFailed'));
        } finally {
            setLoading(false);
        }
    };

    const requestCode = (address, requestToken) => run(async () => {
        const { data } = await api.post('/auth/send-otp', { purpose: 'password_reset', email: address, requestToken });
        start(address, data);
        if (requestToken) toast.success(t('auth.codeSentAgain'));
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!pending) {
            requestCode(email.trim());
            return;
        }
        if (code.length !== 6) {
            toast.error(t('auth.codeLengthError'));
            return;
        }
        if (newPassword.length < 8) {
            toast.error(t('auth.passwordLengthError'));
            return;
        }
        run(async () => {
            await api.post('/auth/reset-password', { requestToken: pending.requestToken, code, newPassword });
            clear();
            toast.success(t('auth.resetSuccess'));
            router.push('/login');
        });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="bg-primary rounded-2xl p-8 max-w-md w-full shadow-2xl border border-secondary">
                <h2 className="text-3xl font-bold text-text text-center mb-2">{t('auth.resetTitle')}</h2>
                <p className="text-text-secondary text-center mb-6 break-words">
                    {pending ? t('auth.resetCodeSent', { email: pending.email }) : t('auth.resetSub')}
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {pending ? (
                        <EmailCodeFields
                            code={code}
                            onCodeChange={setCode}
                            resendAt={pending.resendAt}
                            busy={loading}
                            onResend={() => requestCode(pending.email, pending.requestToken)}
                            onChangeEmail={() => { clear(); setCode(''); }}
                        >
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                                <input type="password" aria-label={t('auth.newPassword')} placeholder={t('auth.newPassword')} value={newPassword} onChange={e => setNewPassword(e.target.value)} required minLength={8} autoComplete="new-password" className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-3 pl-10 focus:outline-none focus:border-accent" />
                            </div>
                        </EmailCodeFields>
                    ) : (
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                            <input type="email" aria-label={t('auth.email')} placeholder={t('auth.email')} value={email} onChange={e => setEmail(e.target.value)} required autoComplete="email" className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-3 pl-10 focus:outline-none focus:border-accent" />
                        </div>
                    )}
                    <button type="submit" disabled={loading} className="w-full bg-accent text-white font-bold py-3 rounded-lg hover:bg-accent-hover transition-all flex items-center justify-center disabled:bg-accent/50">
                        {loading ? <Loader2 className="animate-spin" /> : t(pending ? 'auth.setNewPassword' : 'auth.sendCode')}
                    </button>
                </form>
                <p className="text-center text-text-secondary mt-6 text-sm">
                    <Link href="/login" className="text-accent hover:underline font-medium">{t('auth.backToSignIn')}</Link>
                </p>
            </div>
        </div>
    );
}
