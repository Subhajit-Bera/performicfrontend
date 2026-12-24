import { useCallback, useEffect, useState } from 'react';

const MESSAGE_KEYS = {
    ACCOUNT_EXISTS: 'auth.accountExists',
    ACCOUNT_USES_GOOGLE: 'auth.accountUsesGoogle',
    OTP_INVALID: 'auth.codeInvalid',
    SIGNUP_EXPIRED: 'auth.signupExpired',
    EMAIL_SEND_FAILED: 'auth.emailFailed',
    OTP_COOLDOWN: 'auth.codeCooldown',
    OTP_HOURLY_LIMIT: 'auth.codeHourlyLimit',
    EMAIL_DAILY_LIMIT: 'auth.codeDailyLimit',
};

export const errorCode = (error) => error.response?.data?.details?.code;

/** The visitor's own language for errors we know, otherwise the server's text. */
export const authErrorMessage = (error, t, fallbackKey) => {
    const { response } = error;
    const key = MESSAGE_KEYS[errorCode(error)] ?? (response?.status === 429 ? 'auth.tooManyAttempts' : null);
    if (!key) return response?.data?.message || t(fallbackKey);
    const seconds = response.data?.details?.retryAfterSeconds ?? 0;
    return t(key, { seconds, minutes: Math.ceil(seconds / 60) });
};

/** Keeps the digits of a typed or pasted code. Bengali and Hindi digits become 0 to 9. */
export const cleanCode = (value) =>
    value
        .replace(/[০-৯]/g, (digit) => digit.charCodeAt(0) - 0x09e6)
        .replace(/[०-९]/g, (digit) => digit.charCodeAt(0) - 0x0966)
        .replace(/\D/g, '')
        .slice(0, 6);

/**
 * The code request that is waiting for its code. It survives a reload of this tab,
 * because phones often reload a page after the visitor returns from the mail app.
 */
export const usePendingCode = (storageKey) => {
    const [pending, setPending] = useState(null);

    useEffect(() => {
        const id = requestAnimationFrame(() => {
            try {
                const saved = JSON.parse(sessionStorage.getItem(storageKey));
                if (saved?.requestToken && saved.email) setPending(saved);
            } catch { /* Nothing usable was saved. */ }
        });
        return () => cancelAnimationFrame(id);
    }, [storageKey]);

    const start = useCallback((email, { requestToken, resendAfterSeconds }) => {
        // Two extra seconds, so that a resend never arrives just before the server allows it.
        const next = { email, requestToken, resendAt: Date.now() + (resendAfterSeconds + 2) * 1000 };
        setPending(next);
        try { sessionStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Kept in memory only. */ }
    }, [storageKey]);

    const clear = useCallback(() => {
        setPending(null);
        try { sessionStorage.removeItem(storageKey); } catch { /* Nothing was saved. */ }
    }, [storageKey]);

    return { pending, start, clear };
};
