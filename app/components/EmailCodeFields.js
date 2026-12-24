"use client";
import React, { useEffect, useState } from 'react';
import { KeyRound } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { cleanCode } from '../utils/emailCode';

const LINK = 'text-accent hover:underline font-medium disabled:text-text-secondary disabled:no-underline';

function ResendButton({ resendAt, disabled, onResend }) {
    const { t } = useLanguage();
    const [seconds, setSeconds] = useState(null);

    useEffect(() => {
        const update = () => setSeconds(Math.max(0, Math.ceil((resendAt - Date.now()) / 1000)));
        const first = setTimeout(update);
        const timer = setInterval(update, 1000);
        return () => {
            clearTimeout(first);
            clearInterval(timer);
        };
    }, [resendAt]);

    return (
        <button type="button" onClick={onResend} disabled={disabled || seconds !== 0} className={LINK}>
            {seconds ? t('auth.resendIn', { seconds }) : t('auth.resendCode')}
        </button>
    );
}

/** The six-digit code input, with "send again" and "use another email" below it. */
export default function EmailCodeFields({ code, onCodeChange, resendAt, busy, onResend, onChangeEmail, children }) {
    const { t } = useLanguage();
    return (
        <>
            <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                <input
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    autoFocus
                    required
                    aria-label={t('auth.codeLabel')}
                    placeholder={t('auth.codeLabel')}
                    value={code}
                    onChange={(e) => onCodeChange(cleanCode(e.target.value))}
                    className="w-full bg-secondary/50 border-2 border-secondary rounded-lg p-3 pl-10 focus:outline-none focus:border-accent"
                />
            </div>
            {children}
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <ResendButton resendAt={resendAt} disabled={busy} onResend={onResend} />
                <button type="button" onClick={onChangeEmail} disabled={busy} className={LINK}>
                    {t('auth.changeEmail')}
                </button>
            </div>
        </>
    );
}
