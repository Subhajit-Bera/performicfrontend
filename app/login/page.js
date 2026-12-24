// "use client";
// import React, { useState } from 'react';
// import Link from 'next/link';
// import { useAuth } from '../context/AuthContext';
// import api from '../utils/api';
// import { Mail, Lock, Loader2 } from 'lucide-react';
// import { toast } from 'sonner';
// import { useRouter } from 'next/navigation';

// const GoogleButton = () => (
//     <a href={`${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`} className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
//         <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google icon" className="w-6 h-6" />
//         <span className="text-white font-medium">Sign In with Google</span>
//     </a>
// );

// export default function LoginPage() {
//     const [email, setEmail] = useState('');
//     const [password, setPassword] = useState('');
//     const [loading, setLoading] = useState(false);
//     const { login } = useAuth();
//     const router = useRouter();

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         try {
//             const { data } = await api.post('/auth/login', { email, password });
//             login(data);
//         } catch (error) {
//             toast.error(error.response?.data?.message || 'Login failed. Please check your credentials.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
//             <div className="bg-slate-800 rounded-2xl p-8 max-w-md w-full shadow-2xl shadow-cyan-500/10">
//                 <h2 className="text-3xl font-bold text-white text-center mb-2">Welcome Back</h2>
//                 <p className="text-slate-400 text-center mb-6">Sign in to continue your journey.</p>
//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     <div className="relative">
//                         <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
//                         <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-slate-700 border-2 border-slate-600 rounded-lg p-3 pl-10 focus:outline-none focus:border-cyan-500 transition-colors" />
//                     </div>
//                     <div className="relative">
//                         <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
//                         <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-slate-700 border-2 border-slate-600 rounded-lg p-3 pl-10 focus:outline-none focus:border-cyan-500 transition-colors" />
//                     </div>
//                     <button type="submit" disabled={loading} className="w-full bg-cyan-600 text-white font-bold py-3 rounded-lg hover:bg-cyan-500 transition-all duration-300 flex items-center justify-center disabled:bg-cyan-800 disabled:cursor-not-allowed">
//                         {loading ? <Loader2 className="animate-spin" /> : 'Sign In'}
//                     </button>
//                 </form>
//                 <div className="flex items-center my-6">
//                     <hr className="w-full border-slate-600" />
//                     <span className="px-4 text-slate-400 text-sm">OR</span>
//                     <hr className="w-full border-slate-600" />
//                 </div>
//                 <GoogleButton />
//                 <p className="text-center text-slate-400 mt-6 text-sm">
//                     Don't have an account? <Link href="/register" className="text-cyan-400 hover:underline font-medium">Sign Up</Link>
//                 </p>
//             </div>
//         </div>
//     );
// }

"use client";
import React, { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import api, { resolveBaseUrl } from '../utils/api';
import { Mail, Lock, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const OAUTH_ERROR_MESSAGES = {
    oauth_state: 'Your Google sign-in session expired or did not match. Please try again.',
    oauth_cancelled: 'Google sign-in was cancelled.',
    oauth_no_email: 'Your Google account did not share an email address.',
    oauth_unverified_email: 'Please verify your Google email address before signing in.',
    oauth_account_conflict: 'This email is already linked to a different Google account.',
    oauth_failed: 'Google sign-in failed. Please try again or use email and password.',
};

const OAuthErrorNotice = () => {
    const searchParams = useSearchParams();
    const errorCode = searchParams.get('error');
    const message = errorCode ? OAUTH_ERROR_MESSAGES[errorCode] : null;
    const toastedRef = useRef(null);

    useEffect(() => {
        if (message && toastedRef.current !== errorCode) {
            toastedRef.current = errorCode;
            toast.error(message);
        }
    }, [errorCode, message]);

    if (!message) return null;

    return (
        <div role="alert" className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300">
            {message}
        </div>
    );
};

const GoogleButton = ({ label }) => (
    <a href={`${resolveBaseUrl()}/auth/google`} className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-secondary hover:bg-secondary/70 rounded-lg transition-colors">
        <svg className="w-6 h-6" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24s8.955 20 20 20s20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"></path><path fill="#FF3D00" d="m6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691z"></path><path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"></path><path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l6.19 5.238C42.021 35.596 44 30.138 44 24c0-1.341-.138-2.65-.389-3.917z"></path></svg>
        <span className="text-text font-medium">{label}</span>
    </a>
);

export default function LoginPage() {
    const { t } = useLanguage();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true);
        try {
            const { data } = await api.post('/auth/login', { email, password });
            login(data);
        } catch (error) {
            toast.error(error.response?.data?.message || t('auth.loginFailed'));
        } finally { setLoading(false); }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
            <div className="bg-primary rounded-2xl p-8 max-w-md w-full shadow-2xl border border-secondary">
                <h2 className="text-3xl font-bold text-text text-center mb-2">{t('auth.welcomeBack')}</h2>
                <p className="text-text-secondary text-center mb-6">{t('auth.signInSub')}</p>
                <Suspense fallback={null}>
                    <OAuthErrorNotice />
                </Suspense>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                        <input type="email" placeholder={t('auth.email')} value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-3 pl-10 focus:outline-none focus:border-accent transition-colors" />
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                        <input type="password" placeholder={t('auth.password')} value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-3 pl-10 focus:outline-none focus:border-accent transition-colors" />
                    </div>
                    <div className="text-right text-sm">
                        <Link href="/forgot-password" className="text-accent hover:underline font-medium">{t('auth.forgotPassword')}</Link>
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-accent text-white font-bold py-3 rounded-lg hover:bg-accent-hover transition-all duration-300 flex items-center justify-center disabled:bg-accent/50">
                        {loading ? <Loader2 className="animate-spin" /> : t('auth.signIn')}
                    </button>
                </form>
                <div className="flex items-center my-6"><hr className="w-full border-secondary" /><span className="px-4 text-text-secondary text-sm">{t('auth.or')}</span><hr className="w-full border-secondary" /></div>
                <GoogleButton label={t('auth.googleSignIn')} />
                <p className="text-center text-text-secondary mt-6 text-sm">
                    {t('auth.noAccount')} <Link href="/register" className="text-accent hover:underline font-medium">{t('auth.signUp')}</Link>
                </p>
                <p className="text-center text-text-secondary mt-2 text-sm">{t('auth.unfinishedSignup')}</p>
            </div>
        </div>
    );
}