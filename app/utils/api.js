import axios from 'axios';

export const resolveBaseUrl = () => {
    if (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        const env = process.env.NEXT_PUBLIC_API_URL;
        if (!env || env.includes('localhost')) {
            return 'https://performicserver.onrender.com/api';
        }
        return env;
    }
    return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
};

export const resolveServerUrl = () => {
    if (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        const env = process.env.NEXT_PUBLIC_SERVER_URL;
        if (!env || env.includes('localhost')) {
            return 'https://performicserver.onrender.com';
        }
        return env;
    }
    return process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3001';
};

const API_URL = resolveBaseUrl();
const TOKEN_KEY = 'accessToken';
const SIGNED_OUT_EVENT = 'performic:signed-out';

const isBrowser = () => typeof window !== 'undefined';

export const getAccessToken = () => (isBrowser() ? localStorage.getItem(TOKEN_KEY) : null);

export const setAccessToken = (token) => {
    if (!isBrowser()) return;
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
};

export const clearAccessToken = () => setAccessToken(null);

const api = axios.create({ baseURL: API_URL, withCredentials: true, timeout: 60000 });

// Refresh calls must not go through `api`, otherwise a failed refresh would
// re-enter the interceptor and loop.
const authClient = axios.create({ baseURL: API_URL, withCredentials: true, timeout: 45000 });

const AUTH_PATHS = [
    '/auth/login', '/auth/register', '/auth/send-otp', '/auth/verify-otp', '/auth/reset-password',
    '/auth/refresh', '/auth/logout', '/auth/oauth/exchange',
];
const isAuthPath = (url = '') => AUTH_PATHS.some((path) => url.startsWith(path));

const ensureRemoteBaseUrl = (config) => {
    if (isBrowser() && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        if (!config.baseURL || config.baseURL.includes('localhost')) {
            config.baseURL = 'https://performicserver.onrender.com/api';
        }
    }
};

api.interceptors.request.use((config) => {
    ensureRemoteBaseUrl(config);
    const token = getAccessToken();
    if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    // Let the browser set multipart/form-data boundary automatically for FormData uploads.
    if (typeof FormData !== 'undefined' && config.data instanceof FormData && config.headers) {
        if (typeof config.headers.delete === 'function') {
            config.headers.delete('Content-Type');
        } else {
            delete config.headers['Content-Type'];
        }
    }
    return config;
});

authClient.interceptors.request.use((config) => {
    ensureRemoteBaseUrl(config);
    return config;
});

let refreshInFlight = null;
const waiting = [];

const runQueue = (error, token) => {
    while (waiting.length > 0) {
        const { resolve, reject } = waiting.shift();
        if (error) reject(error);
        else resolve(token);
    }
};

const refreshAccessToken = () => {
    if (!refreshInFlight) {
        refreshInFlight = authClient
            .post('/auth/refresh')
            .then(({ data }) => {
                setAccessToken(data.accessToken);
                runQueue(null, data.accessToken);
                return data.accessToken;
            })
            .catch((error) => {
                clearAccessToken();
                runQueue(error, null);
                if (isBrowser()) window.dispatchEvent(new CustomEvent(SIGNED_OUT_EVENT));
                throw error;
            })
            .finally(() => {
                refreshInFlight = null;
            });
    }
    return refreshInFlight;
};

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config;
        const status = error.response?.status;

        // 401 means the access token is missing/expired; 403 means the caller is
        // authenticated but not allowed, which must never trigger a refresh.
        const canRetry =
            original &&
            !original._retry &&
            status === 401 &&
            !isAuthPath(original.url) &&
            isBrowser();

        if (!canRetry) return Promise.reject(error);

        original._retry = true;

        try {
            const token = refreshInFlight
                ? await new Promise((resolve, reject) => waiting.push({ resolve, reject }))
                : await refreshAccessToken();
            original.headers.Authorization = `Bearer ${token}`;
            return api(original);
        } catch (refreshError) {
            return Promise.reject(refreshError);
        }
    }
);

export { SIGNED_OUT_EVENT };
export default api;
